// Generated from the ZohoSalesIQ API reference (https://www.zoho.com/salesiq/help/developer-section/rest-api-oas.html,
// fetched 2026-12-08); zohosalesiq-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type ZohoSalesIQJsonValue =
	| null
	| boolean
	| number
	| string
	| ZohoSalesIQJsonValue[]
	| { [key: string]: ZohoSalesIQJsonValue | undefined };

export const ZOHOSALESIQ_OPERATION_IDS = [
	'aiBots.getAnswerbot',
	'aiBots.previewAnswerbotMessagehandler',
	'articleCategories.createArticleCategory',
	'articleCategories.getArticleCategory',
	'articleCategories.updateArticleCategory',
	'articleLanguages.updateArticleLanguage',
	'articles.create',
	'articles.createTranslation',
	'articles.createTranslationTitles',
	'articles.delete',
	'articles.deleteMany',
	'articles.get',
	'articles.list',
	'articles.updateTranslation',
	'articles.updateTranslations',
	'blockedIps.addBlockedIpComment',
	'blockedIps.blockIp',
	'blockedIps.getBlockedIp',
	'blockedIps.getBlockedIpActivities',
	'blockedIps.getBlockedIpComment',
	'blockedIps.updateBlockedIpComment',
	'blockedIps.updateBlockedIpStatus',
	'bots.create',
	'bots.generateWebhookKey',
	'bots.get',
	'bots.getContextHandler',
	'bots.getExecutionLogConversation',
	'bots.getExecutionLogData',
	'bots.getFailureHandler',
	'bots.getMessageHandler',
	'bots.getPreviewExecutionLogData',
	'bots.getTriggerHandler',
	'bots.invokeMessageHandler',
	'bots.invokeTriggerHandler',
	'bots.list',
	'bots.update',
	'bots.updateHandlers',
	'bots.uploadPreviewFile',
	'calls.get',
	'calls.list',
	'chatMonitors.create',
	'chatMonitors.delete',
	'chatMonitors.get',
	'chatMonitors.list',
	'chatMonitors.update',
	'companies.createCompany',
	'companies.get',
	'companies.updateCompany',
	'contacts.createNew',
	'contacts.createView',
	'contacts.get',
	'contacts.update',
	'contacts.updateView',
	'conversationTags.associateConversationTags',
	'conversationTags.conversationTags.delete',
	'conversationTags.getConversationTags',
	'conversationTags.updateConversationTags',
	'conversations.assignMissed',
	'conversations.blockIpFrom',
	'conversations.bulkTagAssociate',
	'conversations.close',
	'conversations.closeMissed',
	'conversations.convertCallToChat',
	'conversations.deleteMany',
	'conversations.emailTranscript',
	'conversations.export',
	'conversations.exportList',
	'conversations.getTranslatedMessages',
	'conversations.initiateProactive',
	'conversations.inviteOperatorTo',
	'conversations.reassign',
	'conversations.reopen',
	'conversations.scheduleClose',
	'conversations.shareFile',
	'conversations.translateMessages',
	'conversations.updateCustomInfo',
	'conversations.updateVisitorIn',
	'departments.addOperatorsTo',
	'departments.create',
	'departments.delete',
	'departments.disable',
	'departments.enable',
	'departments.get',
	'departments.getPresence',
	'departments.list',
	'departments.operators.remove',
	'departments.update',
	'emailTemplates.createEmailTemplate',
	'emailTemplates.getEmailTemplate',
	'emailTemplates.updateEmailTemplate',
	'faq.addTranslationFollowup',
	'faq.create',
	'faq.createTranslationQuestion',
	'faq.deleteMany',
	'faq.downloadTranslationAttachment',
	'faq.getFaqdetails',
	'faq.updateTranslation',
	'faq.uploadTranslationAttachment',
	'faqCategories.createFaqCategory',
	'faqCategories.getFaqCategory',
	'faqCategories.updateFaqCategory',
	'faqLanguages.getFaqLanguages',
	'faqLanguages.updateFaqLanguage',
	'feedback.exportsFeedbacks',
	'feedback.get',
	'feedback.getFeedBackChat',
	'feedback.listFeedbacks',
	'integrations.addTicket',
	'integrations.associateTicket',
	'integrations.authenticate',
	'integrations.get',
	'integrations.getAccounts',
	'integrations.getAppFields',
	'integrations.getAppUsers',
	'integrations.getAppointment',
	'integrations.getConversation',
	'integrations.getConversationData',
	'integrations.getDepartments',
	'integrations.getTicket',
	'integrations.getWorkspaces',
	'integrations.updateApp',
	'integrations.updateBrandOrgMapping',
	'integrations.updateConfig',
	'integrations.updateConversationAction',
	'integrations.updateConversationSubAction',
	'integrations.updateDepartment',
	'integrations.updateMailingList',
	'integrations.updateOperator',
	'integrations.updateTicket',
	'leads.createCustomView',
	'leads.createNew',
	'leads.get',
	'leads.update',
	'leads.updateViews',
	'line.connectAccountToApp',
	'line.createChannelConfiguration',
	'line.getChannelConfiguration',
	'line.updateChannelConfiguration',
	'messages.downloadConversationAttachment',
	'messages.editInConversation',
	'messages.getConversation',
	'messages.getSpecific',
	'messages.inConversation.delete',
	'messages.markAsRead',
	'messages.markAsReadBulk',
	'messages.replyTo',
	'messages.resend',
	'messages.sendInConversation',
	'notes.addConversations',
	'notes.conversations.delete',
	'notes.getConversations',
	'notes.listConversations',
	'notes.updateConversations',
	'operators.addDepartmentsTo',
	'operators.create',
	'operators.delete',
	'operators.departments.remove',
	'operators.disable',
	'operators.enable',
	'operators.get',
	'operators.getStatus',
	'operators.list',
	'operators.me',
	'operators.update',
	'operators.updateStatus',
	'participants.acceptTransferRequestInconversation',
	'participants.activeWhishperModeInConversation',
	'participants.addOperatorInConversation',
	'participants.joinInConversation',
	'participants.operatorInConversation.delete',
	'participants.pickupConversation',
	'participants.rejectTrasferRequestInConversation',
	'participants.takeoverBotConversation',
	'participants.transferConversation',
	'plugs.create',
	'plugs.generateExecutionKey',
	'plugs.generateWebhookKey',
	'plugs.get',
	'plugs.getExecutors',
	'plugs.update',
	'plugs.updateExecutors',
	'portals.create',
	'portals.get',
	'portals.getProfile',
	'portals.join',
	'portals.list',
	'portals.toggle',
	'portals.update',
	'portals.updateOwner',
	'portals.updateProfile',
	'resourceCategories.createResourceCategory',
	'resourceCategories.getResourceCategory',
	'resourceCategories.updateResourceCategory',
	'resourceImports.toExportResourcesImportRow',
	'resourceImports.toGetImportHistory',
	'resourceImports.toGetOngoingStatusResou',
	'resourceImports.toGetRowImportResources',
	'resourceImports.toGetSheetMetaInformations',
	'resourceImports.toValidateAgainOrImportRe',
	'resourceImports.toValidateResources',
	'resourceImports.toValidateRowResources',
	'resourceLanguages.updateResourceLanguage',
	'routingRules.createVisitorRoutingRule',
	'routingRules.getVisitorRoutingCommonRule',
	'routingRules.getVisitorRoutingRule',
	'routingRules.getVisitorRoutingRules',
	'routingRules.updateVisitorRoutingCommonRule',
	'routingRules.updateVisitorRoutingRule',
	'routingRules.visitorRoutingRule.delete',
	'settings.getPortal',
	'settings.resendEmailConfirmation',
	'settings.updatePortal',
	'spammers.addComment',
	'spammers.block',
	'spammers.blockFromChat',
	'spammers.get',
	'spammers.getActivities',
	'spammers.getComment',
	'spammers.getHistory',
	'spammers.updateComment',
	'spammers.updateStatus',
	'tags.delete.delete',
	'tags.deleteSpecific.delete',
	'tags.disassociateWithC.delete',
	'tags.toArchiveSpecific',
	'tags.toAssociateWithComp',
	'tags.toAssociateWithCont',
	'tags.toAssociateWithConv',
	'tags.toAssociateWithVisi',
	'tags.toCreate',
	'tags.toGet',
	'tags.toGetForSpecif',
	'tags.toGetForSpecif1',
	'tags.toGetForSpecif2',
	'tags.toGetForSpecif3',
	'tags.toGetNamesFromOpen',
	'tags.toPerformBulkAssociati',
	'tags.toPerformBulkAssociati1',
	'tags.toUpdate',
	'tags.toUpdateAssociateDisasso',
	'tags.toUpdateAssociateDisasso1',
	'tags.toUpdateAssociateDisasso2',
	'tags.toUpdateAssociateDisasso3',
	'telegram.connectBotToApp',
	'telegram.createChannelConfiguration',
	'telegram.getChannelConfiguration',
	'telegram.updateChannelConfiguration',
	'tracking.addDoNotTrackComment',
	'tracking.addDoNotTrackIp',
	'tracking.getDoNotTrackActivities',
	'tracking.getDoNotTrackComment',
	'tracking.getDoNotTrackIp',
	'tracking.updateDoNotTrackComment',
	'tracking.updateDoNotTrackStatus',
	'trackingPresets.createTrackingPreset',
	'trackingPresets.getTrackingPreset',
	'trackingPresets.trackingPreset.delete',
	'trackingPresets.updateTrackingPreset',
	'triggers.createRules',
	'triggers.getRule',
	'triggers.getRules',
	'triggers.rule.delete',
	'triggers.updateRule',
	'users.createView',
	'users.get',
	'users.update',
	'users.updateViews',
	'weChat.connectAccountToApp',
	'weChat.createChannelConfiguration',
	'weChat.getChannelConfiguration',
	'weChat.getServerIpAddresses',
	'weChat.updateChannelConfiguration',
	'webpages.create',
	'webpages.generateTitle',
	'webpages.get',
	'webpages.getSyncStatus',
	'webpages.sync',
	'webpages.syncSelected',
	'webpages.update',
	'whatsApp.connectPhoneNumberToApp',
	'whatsApp.createChannelConfiguration',
	'whatsApp.createMessageTemplate',
	'whatsApp.createTemplateTranslation',
	'whatsApp.getChannelConfiguration',
	'whatsApp.getFacebookManagerStatus',
	'whatsApp.getMessageTemplate',
	'whatsApp.getTemplateTranslation',
	'whatsApp.getWalletCredits',
	'whatsApp.initiatePhoneOtp',
	'whatsApp.purchaseWalletCredits',
	'whatsApp.updateChannelConfiguration',
	'whatsApp.updateMessageTemplate',
	'whatsApp.updateTemplateTranslation',
	'whatsApp.verifyPhoneNumberOtp',
] as const;

export type ZohoSalesIQOperationId = (typeof ZOHOSALESIQ_OPERATION_IDS)[number];

export type ZohoSalesIQAibotAibotIdRegexInput = string;

export type ZohoSalesIQAibotScreennameRegexInput = string;

export type ZohoSalesIQArticlesArticleChannelsInput = Array<string>;

/** Unique identifier of an article. */
export type ZohoSalesIQArticlesArticleIdRegexInput = string;

export type ZohoSalesIQArticlesArticleTitleAddInput = {
	title: string;
	default?: boolean;
};

export type ZohoSalesIQArticlesArticleTitlesArrayAddInput =
	Array<ZohoSalesIQArticlesArticleTitleAddInput>;

export type ZohoSalesIQArticlesCleartextampersandRegexInput = string;

export type ZohoSalesIQArticlesDepartmentidlistInput = Array<number>;

export type ZohoSalesIQArticlesFaqDeleteArrayInput = Array<string>;

/** Language code for an article translation. */
export type ZohoSalesIQArticlesLanguageCodeRegexInput = string;

/** Comma-separated list of numeric identifiers. */
export type ZohoSalesIQArticlesMultiplelongRegexInput = string;

/** Additional response fields that can be included in list responses. */
export type ZohoSalesIQArticlesResourceincludefieldsRegexInput = string;

/** Unique SalesIQ portal screen name. */
export type ZohoSalesIQArticlesScreennameRegexInput = string;

export type ZohoSalesIQArticlesTagidlistInput = Array<number>;

export type ZohoSalesIQArticlescategoriesArticlecategoryIdRegexInput = string;

export type ZohoSalesIQArticlescategoriesCategorynamelistInput =
	Array<ZohoSalesIQArticlescategoriesCategorynametranslationInput>;

export type ZohoSalesIQArticlescategoriesCategorynametranslationInput = {
	/** article category name */
	name: string;
	/** language id of the category name */
	language_id: number;
};

export type ZohoSalesIQArticlescategoriesScreennameRegexInput = string;

export type ZohoSalesIQArticleslanguagesArticlelanguageIdRegexInput = string;

export type ZohoSalesIQArticleslanguagesScreennameRegexInput = string;

/** Allowed value: numeric call ID containing 1 to 19 digits. */
export type ZohoSalesIQCallsCallIdRegexInput = string;

/** Regex validation pattern for email. */
export type ZohoSalesIQCallsEmailRegexInput = string;

/** Regex validation pattern for media status v2. */
export type ZohoSalesIQCallsMediaStatusV2RegexInput = string;

/** Regex validation pattern for modulefields. */
export type ZohoSalesIQCallsModulefieldsRegexInput = string;

/** Regex validation pattern for multiplelong. */
export type ZohoSalesIQCallsMultiplelongRegexInput = string;

/** Regex validation pattern for screenname. */
export type ZohoSalesIQCallsScreennameRegexInput = string;

/** Array of conversation type values; each element must be chat or call */
export type ZohoSalesIQChatmonitorConversationtypesInput = Array<string>;

/** Pattern for one or more comma-separated valid email addresses */
export type ZohoSalesIQChatmonitorEmailsRegexInput = string;

/** Pattern for a valid numeric resource identifier (up to 19 digits) */
export type ZohoSalesIQChatmonitorIdRegexInput = string;

/** Pattern for a valid IPv4 or IPv6 address (2-45 hex characters with colons and dots) */
export type ZohoSalesIQChatmonitorIpaddressRegexInput = string;

/** Pattern for a numeric-only string value */
export type ZohoSalesIQChatmonitorNumonlyRegexInput = string;

/** Pattern for a valid Zoho SalesIQ portal identifier (lowercase alphanumeric with dots and underscores) */
export type ZohoSalesIQChatmonitorPortalidRegexInput = string;

/** Pattern matching the literal value summary for condensed response mode */
export type ZohoSalesIQChatmonitorSummaryRegexInput = string;

/** Allowed employee headcount range bucket values for a company. */
export type ZohoSalesIQCompaniesCompanyEmpcountRegexInput = string;

/** Company ID string (1 to 19 digits). */
export type ZohoSalesIQCompaniesCompanyIdRegexInput = string;

/** Structured industry classification object for a company. */
export type ZohoSalesIQCompaniesCompanyIndustryMapInput = {
	/** Numeric industry ID from the /industries resource. Takes precedence over type when both are provided. Use GET /api/v3/{screenname}/industries to retrieve valid IDs. */
	id?: string;
	/** Human-readable industry type name (e.g. 'Software & Services', 'Healthcare'). Can be a standard SalesIQ industry name or a custom industry added via POST /industries. */
	type?: string;
};

/** Allowed annual revenue bucket values for a company. */
export type ZohoSalesIQCompaniesCompanyRevenueRegexInput = string;

/** Allowed company lifecycle status values. */
export type ZohoSalesIQCompaniesCompanyStatusRegexInput = string;

/** Comma-separated list of up to 20 ISO 3166-1 country codes. Each code is either a 2-letter alpha (e.g. US, IN) or a 3-digit numeric (e.g. 840, 356). */
export type ZohoSalesIQCompaniesCountryRegexInput = string;

/** International dialing code (1 to 4 digits), without a leading '+'. */
export type ZohoSalesIQCompaniesDialingCodeRegexInput = string;

/** Structured phone number object containing dialing code, subscriber number, and optional area code. */
export type ZohoSalesIQCompaniesPeoplePhoneMapInput = {
	/** International dialing prefix without the leading '+'. Numeric, 1-4 digits. Examples: 1 (US/Canada), 44 (UK), 91 (India). */
	dialing_code?: ZohoSalesIQCompaniesDialingCodeRegexInput;
	/** Subscriber phone number, excluding dialing and area codes. Digits only; no spaces or hyphens. */
	number?: string;
	/** Regional area/city code, if applicable. Numeric, 1-4 digits. Optional for countries that do not use area codes. */
	area_code?: ZohoSalesIQCompaniesDialingCodeRegexInput;
};

/** Email address in standard username@domain format. */
export type ZohoSalesIQCompaniesRestapiEmailRegexInput = string;

/** SalesIQ portal (organization) screen name used to scope requests to a SalesIQ portal. */
export type ZohoSalesIQCompaniesScreennameRegexInput = string;

/** Array of numeric tag IDs (string, 1-19 digits each). Tags must exist before being referenced here; create them via the Tags API. */
export type ZohoSalesIQCompaniesTagidlistInput = Array<string>;

/** Numeric contact ID (1 to 19 digits). */
export type ZohoSalesIQContactsContactIdRegexInput = string;

/** Numeric contact view ID (1 to 19 digits). */
export type ZohoSalesIQContactsContactviewsIdRegexInput = string;

/** International dialing code (1 to 4 digits), without '+'. */
export type ZohoSalesIQContactsDialingCodeRegexInput = string;

/** Email address (basic validation). */
export type ZohoSalesIQContactsEmailRegexInput = string;

/** Structured phone number object. */
export type ZohoSalesIQContactsPeoplePhoneMapInput = {
	/** International dialing prefix without the leading '+'. Numeric, 1-4 digits. Examples: 1 (US/Canada), 44 (UK), 91 (India). */
	dialing_code?: ZohoSalesIQContactsDialingCodeRegexInput;
	/** Subscriber phone number, excluding dialing and area codes. Digits only; no spaces or hyphens. */
	number?: string;
	/** Regional area/city code, if applicable. Numeric, 1-4 digits. Optional for countries that do not use area codes. */
	area_code?: ZohoSalesIQContactsDialingCodeRegexInput;
};

/** A single filter condition for a view. */
export type ZohoSalesIQContactsRestConditionGroupInput = {
	/** Comparison operator for this condition (e.g. 'is', 'is_not', 'contains', 'greater_than', 'less_than', 'between', 'is_empty', 'is_not_empty'). */
	comparator?: string;
	/** AI-powered field name for AI-driven filter conditions. Allowed values: sentiment (chat sentiment score), topic (detected conversation topic), intent (visitor intent classification), text (free-text AI search). */
	ai_dynamic_field?: string;
	/** Meta-field qualifier for additional context on the condition (e.g. time range dimension for a frequency condition). */
	meta_field?: string;
	/** Array of string values to compare against. For 'between', provide exactly 2 values (lower and upper bounds). For 'is'/'is_not', provide one or more allowed values. */
	values?: ZohoSalesIQContactsStringarrayInput;
	/** Optional context qualifier that further scopes the filter condition (e.g. a specific department or brand context). */
	context?: string;
	/** Type hint for the field being filtered (e.g. 'String', 'long', 'boolean', 'date'). Used by the server to apply correct type coercion. */
	field_type?: string;
	/** Array of event names used when filtering on event-based fields (e.g. page visit events, chat events). Applies only to event-type field_name values. */
	events?: ZohoSalesIQContactsStringarrayInput;
	/** Sub-field qualifier used for nested or compound fields (e.g. URL path within a page visit event). */
	sub_field?: string;
	/** The People module field to filter on (e.g. 'city', 'lead_score', 'email', 'channel'). Must match a valid field identifier for the module. */
	field_name?: string;
	/** Integration name qualifier - used when filtering on data from a specific third-party integration (e.g. a CRM field name). */
	integ_name?: string;
};

/** A group of OR-ed filter conditions. */
export type ZohoSalesIQContactsRestFormatRuleInput = {
	/** Array of up to 25 filter conditions that are OR-ed together within this rule group. Each element is a rest_condition_group defining one field comparison. */
	or_criteria?: Array<ZohoSalesIQContactsRestConditionGroupInput>;
};

/** Honorific prefix for names. */
export type ZohoSalesIQContactsSalutationRegexInput = string;

/** SalesIQ portal (organization) screen name (lowercase letters, digits, underscores), starting and ending with alphanumeric characters. */
export type ZohoSalesIQContactsScreennameRegexInput = string;

/** Array of String values. */
export type ZohoSalesIQContactsStringarrayInput = Array<string>;

/** Validation pattern for numeric resource identifiers consisting of 1 to 19 digits */
export type ZohoSalesIQConverationtranslationIdRegexInput = string;

/** Validation pattern for language codes consisting of 2 to 6 alphabetic characters or underscores (e.g., en, pt_br, zh_TW) */
export type ZohoSalesIQConverationtranslationLanguagecodeRegexInput = string;

/** Validation pattern for Zoho SalesIQ portal identifiers consisting of lowercase alphanumeric characters, underscores, and dots */
export type ZohoSalesIQConverationtranslationPortalidRegexInput = string;

/** Array of message text strings used for batch translation requests with a maximum of 10 entries */
export type ZohoSalesIQConverationtranslationResourcesmessagelistInput =
	Array<string>;

/** Array of mail attachment objects. */
export type ZohoSalesIQConversationactionsAttachlistInput =
	Array<ZohoSalesIQConversationactionsMailattachmentInput>;

/** Regex pattern for validating phone dialing codes (1-4 digits). */
export type ZohoSalesIQConversationactionsDialingCodeRegexInput = string;

/** Regex pattern for validating a single email address. */
export type ZohoSalesIQConversationactionsEmailRegexInput = string;

/** Array of email address strings validated against the emails regex. */
export type ZohoSalesIQConversationactionsEmailarrayInput =
	Array<ZohoSalesIQConversationactionsEmailsRegexInput>;

/** Regex pattern for validating one or more comma-separated email addresses. */
export type ZohoSalesIQConversationactionsEmailsRegexInput = string;

/** Regex pattern for validating fax/phone numbers with international format. */
export type ZohoSalesIQConversationactionsFaxRegexInput = string;

/** Regex pattern for validating numeric IDs (1-19 digits). */
export type ZohoSalesIQConversationactionsIdRegexInput = string;

/** Schema for an email attachment with path, size, name, ID, and type. */
export type ZohoSalesIQConversationactionsMailattachmentInput = {
	/** path of attachment */
	path?: string;
	/** size of attachment */
	size?: ZohoSalesIQConversationactionsNumonlyRegexInput;
	/** Name of the attachment */
	name?: string;
	/** id of attachment */
	id?: string;
	/** type of attachment */
	type?: string;
};

/** Regex pattern for media types (audio, video, screen_share, etc.). */
export type ZohoSalesIQConversationactionsMediaRegexInput = string;

/** Regex pattern matching the literal string 'missedreply'. */
export type ZohoSalesIQConversationactionsMissedreplyRegexInput = string;

/** Regex pattern for validating numeric-only strings. */
export type ZohoSalesIQConversationactionsNumonlyRegexInput = string;

/** Regex pattern for validating portal IDs (lowercase alphanumeric, dots, underscores). */
export type ZohoSalesIQConversationactionsPortalidRegexInput = string;

/** Regex pattern for validating salutation values (Dr, Prof, Mr, Ms, Mrs, None). */
export type ZohoSalesIQConversationactionsSalutationRegexInput = string;

/** Schema for a canned message reference with ID and type. */
export type ZohoSalesIQConversationactionsSendCannedMessageInput = {
	/** Canned id. */
	canned_id?: string;
	/** Type identifier. */
	type?: string;
};

/** Schema for a resource message (canned message, article, FAQ, or text) to share in a conversation. */
export type ZohoSalesIQConversationactionsSendResourceMessageInput = {
	/** resource language code */
	language_code?: ZohoSalesIQConversationactionsSiqSupportedLanguagesRegexInput;
	/** Translation data. */
	translation_data?: ZohoSalesIQConversationactionsSendTranslationsDataInput;
	/** Unique identifier. */
	id?: string;
	/** Plain text content of the message. */
	text?: string;
	/** Type identifier. */
	type?: string;
};

/** Schema for translation data with language and translations mapping. */
export type ZohoSalesIQConversationactionsSendTranslationsDataInput = {
	/** Translations. */
	translations?: ZohoSalesIQConversationactionsTranslationsFormatInput;
	/** Language code of the conversation (e.g., en). */
	language?: string;
};

/** Regex pattern for Zoho SalesIQ supported language codes. */
export type ZohoSalesIQConversationactionsSiqSupportedLanguagesRegexInput =
	string;

/** Object mapping language codes to translation text. */
export type ZohoSalesIQConversationactionsTranslationsFormatInput = {
	/** [a za z\ ]{2,6}. */
	'[A-Za-z\\-_]{2,6}'?: string;
};

/** Regex pattern for validating UTS UUID values (alphanumeric, hyphens, underscores). */
export type ZohoSalesIQConversationactionsUtsuuidRegexInput = string;

/** Regex pattern for validating WMS session IDs. */
export type ZohoSalesIQConversationactionsWmssidRegexInput = string;

/** Array of conversation IDs (64-bit integers) used in bulk operations. */
export type ZohoSalesIQConversationbulkactionsConversationidlistInput =
	Array<string>;

/** Regex pattern for validating SalesIQ portal identifiers (lowercase alphanumeric with dots and underscores). */
export type ZohoSalesIQConversationbulkactionsPortalidRegexInput = string;

/** Regex pattern for validating email addresses */
export type ZohoSalesIQConversationexportEmailRegexInput = string;

/** Regex pattern for validating numeric resource identifiers */
export type ZohoSalesIQConversationexportIdRegexInput = string;

/** Regex pattern for validating comma-separated numeric IDs */
export type ZohoSalesIQConversationexportMultiplelongRegexInput = string;

/** Regex pattern for validating Zoho SalesIQ portal identifiers */
export type ZohoSalesIQConversationexportPortalidRegexInput = string;

/** Regex pattern for validating string and numeric values only */
export type ZohoSalesIQConversationexportStringandnumonlyRegexInput = string;

/** Regex pattern for matching untagged status */
export type ZohoSalesIQConversationexportUntaggedRegexInput = string;

/** The attachid regex value */
export type ZohoSalesIQConversationmessagesAttachidRegexInput = string;

/** The botmessagecommands regex value */
export type ZohoSalesIQConversationmessagesBotmessagecommandsRegexInput =
	string;

/** The id regex value */
export type ZohoSalesIQConversationmessagesIdRegexInput = string;

/** The msgid regex value */
export type ZohoSalesIQConversationmessagesMsgidRegexInput = string;

/** The portalid regex value */
export type ZohoSalesIQConversationmessagesPortalidRegexInput = string;

/** The salutation regex value */
export type ZohoSalesIQConversationmessagesSalutationRegexInput = string;

/** The send canned message value */
export type ZohoSalesIQConversationmessagesSendCannedMessageInput = {
	/** The canned id value */
	canned_id?: string;
	/** Type classification of the resource */
	type?: string;
};

/** The send resource message value */
export type ZohoSalesIQConversationmessagesSendResourceMessageInput = {
	/** resource language code */
	language_code?: ZohoSalesIQConversationmessagesSiqSupportedLanguagesRegexInput;
	/** The translation data value */
	translation_data?: ZohoSalesIQConversationmessagesSendTranslationsDataInput;
	/** Unique identifier of the resource */
	id?: string;
	/** Plain text content of the message */
	text?: string;
	/** Type classification of the resource */
	type?: string;
};

/** The send translations data value */
export type ZohoSalesIQConversationmessagesSendTranslationsDataInput = {
	/** The translations value */
	translations?: ZohoSalesIQConversationmessagesTranslationsFormatInput;
	/** Language code of the conversation (e.g., en, fr) */
	language?: string;
};

/** The share regex value */
export type ZohoSalesIQConversationmessagesShareRegexInput = string;

/** The siq supported languages regex value */
export type ZohoSalesIQConversationmessagesSiqSupportedLanguagesRegexInput =
	string;

/** The stringarray value */
export type ZohoSalesIQConversationmessagesStringarrayInput = Array<string>;

/** The template dynamic key regex value */
export type ZohoSalesIQConversationmessagesTemplateDynamicKeyRegexInput =
	string;

/** The template placeholder value */
export type ZohoSalesIQConversationmessagesTemplatePlaceholderInput = {
	/** Template default Placeholder Value */
	default?: string;
	/** Template Message Placeholder Value */
	value?: string;
	/** Template Message Placeholder Key */
	key?: ZohoSalesIQConversationmessagesTemplateDynamicKeyRegexInput;
};

/** The translations format value */
export type ZohoSalesIQConversationmessagesTranslationsFormatInput = {
	/** The [A-Za-z\- ]{2,6} value */
	'[A-Za-z\\-_]{2,6}'?: string;
};

/** The urllinks regex value */
export type ZohoSalesIQConversationmessagesUrllinksRegexInput = string;

/** The utsuuid regex value */
export type ZohoSalesIQConversationmessagesUtsuuidRegexInput = string;

/** The widgetresponse value */
export type ZohoSalesIQConversationmessagesWidgetresponseInput = {
	/** Unique identifier of the resource */
	id?: string;
	/** Salutation of the Visitor */
	salutation?: ZohoSalesIQConversationmessagesSalutationRegexInput;
	/** widget type */
	type?: ZohoSalesIQConversationmessagesWidgettypeRegexInput;
	/** Value of the response or field */
	value?: string;
};

/** The widgettype regex value */
export type ZohoSalesIQConversationmessagesWidgettypeRegexInput = string;

/** The wmssid regex value */
export type ZohoSalesIQConversationmessagesWmssidRegexInput = string;

/** Validation pattern for numeric resource identifiers */
export type ZohoSalesIQConversationnotesIdRegexInput = string;

/** Validation pattern for note identifiers */
export type ZohoSalesIQConversationnotesNoteidRegexInput = string;

/** Validation pattern for SalesIQ portal identifiers */
export type ZohoSalesIQConversationnotesPortalidRegexInput = string;

/** The blockip duration regex value */
export type ZohoSalesIQConversationoperationBlockipDurationRegexInput = string;

/** The cleartextampersand regex value */
export type ZohoSalesIQConversationoperationCleartextampersandRegexInput =
	string;

/** The id regex value */
export type ZohoSalesIQConversationoperationIdRegexInput = string;

/** The portalid regex value */
export type ZohoSalesIQConversationoperationPortalidRegexInput = string;

/** The send resource message value */
export type ZohoSalesIQConversationoperationSendResourceMessageInput = {
	/** resource language code */
	language_code?: ZohoSalesIQConversationoperationSiqSupportedLanguagesRegexInput;
	/** The translation data value */
	translation_data?: ZohoSalesIQConversationoperationSendTranslationsDataInput;
	/** Unique identifier of the resource */
	id?: string;
	/** The text value */
	text?: string;
	/** Type classification of the resource (e.g., chat, lead, operator) */
	type?: string;
};

/** The send translations data value */
export type ZohoSalesIQConversationoperationSendTranslationsDataInput = {
	/** The translations value */
	translations?: ZohoSalesIQConversationoperationTranslationsFormatInput;
	/** Language code of the conversation (e.g., en, fr, de) */
	language?: string;
};

/** The siq supported languages regex value */
export type ZohoSalesIQConversationoperationSiqSupportedLanguagesRegexInput =
	string;

/** The tagidlist value */
export type ZohoSalesIQConversationoperationTagidlistInput = Array<string>;

/** The template dynamic key regex value */
export type ZohoSalesIQConversationoperationTemplateDynamicKeyRegexInput =
	string;

/** The template placeholder value */
export type ZohoSalesIQConversationoperationTemplatePlaceholderInput = {
	/** Template default Placeholder Value */
	default?: string;
	/** Template Message Placeholder Value */
	value?: string;
	/** Template Message Placeholder Key */
	key?: ZohoSalesIQConversationoperationTemplateDynamicKeyRegexInput;
};

/** The translations format value */
export type ZohoSalesIQConversationoperationTranslationsFormatInput = {
	/** The [A-Za-z\- ]{2,6} value */
	'[A-Za-z\\-_]{2,6}'?: string;
};

/** The utsuuid regex value */
export type ZohoSalesIQConversationoperationUtsuuidRegexInput = string;

/** The wmssid regex value */
export type ZohoSalesIQConversationoperationWmssidRegexInput = string;

/** Validation pattern for assist_regex */
export type ZohoSalesIQConversationparticipantactionsAssistRegexInput = string;

/** Validation pattern for numeric resource identifiers */
export type ZohoSalesIQConversationparticipantactionsIdRegexInput = string;

/** Validation pattern for operator identifiers */
export type ZohoSalesIQConversationparticipantactionsOpidRegexInput = string;

/** Validation pattern for SalesIQ portal identifiers */
export type ZohoSalesIQConversationparticipantactionsPortalidRegexInput =
	string;

/** Validation pattern for wmssid_regex */
export type ZohoSalesIQConversationparticipantactionsWmssidRegexInput = string;

/** Validation pattern for numeric resource identifiers consisting of 1 to 19 digits */
export type ZohoSalesIQConversationtagsIdRegexInput = string;

/** Validation pattern for Zoho SalesIQ portal identifiers consisting of lowercase alphanumeric characters, underscores, and dots */
export type ZohoSalesIQConversationtagsPortalidRegexInput = string;

/** Array of string values used for tag names and similar text lists */
export type ZohoSalesIQConversationtagsStringarrayInput = Array<string>;

/** Array of 64-bit integer tag identifiers used for associating or disassociating tags with conversations */
export type ZohoSalesIQConversationtagsTagidlistInput = Array<string>;

/** Email notification settings for the department */
export type ZohoSalesIQDepartmentsEmailConfigurationsInput = {
	/** Comma-separated email addresses to receive missed chat notifications */
	missedchat_recipients?: string;
	/** Comma-separated email addresses for carbon copy notifications */
	cc_recipients?: string;
	/** Enable IP block notification emails */
	is_blockip_mail_enabled?: 'true' | 'false';
	/** Sender email address for department notifications */
	from_email?: string;
	/** Comma-separated email addresses to receive chat transcripts */
	transcript_recipients?: string;
	/** Enable feedback notification emails */
	is_feedback_mail_enabled?: 'true' | 'false';
	/** Comma-separated email addresses to receive IP block notifications */
	blockip_recipients?: string;
	/** Comma-separated email addresses to receive feedback notifications */
	feedback_recipients?: string;
	/** Enable missed chat notification emails */
	is_missedchat_mail_enabled?: 'true' | 'false';
	/** Enable chat transcript emails */
	is_transcript_mail_enabled?: 'true' | 'false';
	/** Enable carbon copy emails */
	is_cc_mail_enabled?: 'true' | 'false';
};

/** Unique numeric resource identifier */
export type ZohoSalesIQDepartmentsResourceIdInput = string;

/** Unique screen name identifier for the SalesIQ portal */
export type ZohoSalesIQDepartmentsScreennameInput = string;

/** Unique screen name (portal identifier) of the SalesIQ portal. */
export type ZohoSalesIQEmailtemplatesScreennameInput = string;

export type ZohoSalesIQFaqAttachmentIdRegexInput = string;

export type ZohoSalesIQFaqFaqIdRegexInput = string;

export type ZohoSalesIQFaqLanguageCodeRegexInput = string;

export type ZohoSalesIQFaqQuestionAddInput = {
	/** Question of the faq */
	question: string;
	/** If the question of the faq is default */
	default?: boolean;
};

export type ZohoSalesIQFaqScreennameRegexInput = string;

/** Unique identifier of the FAQ language. */
export type ZohoSalesIQFaqlanguagesFaqlanguageIdRegexInput = string;

/** Portal screenname used in the API path. */
export type ZohoSalesIQFaqlanguagesScreennameRegexInput = string;

/** Pattern for allowed feedback rating values including happy, neutral, sad, and numeric 1-5 */
export type ZohoSalesIQFeedbackAllRatingsRegexInput = string;

/** Pattern matching the literal value ctime for sorting by creation time */
export type ZohoSalesIQFeedbackCtimeRegexInput = string;

/** Pattern for a valid email address */
export type ZohoSalesIQFeedbackEmailRegexInput = string;

/** Pattern for a valid feedback entry identifier (numeric, up to 19 digits) */
export type ZohoSalesIQFeedbackFeedbackidRegexInput = string;

/** Pattern for a valid numeric resource identifier (up to 19 digits) */
export type ZohoSalesIQFeedbackIdRegexInput = string;

/** Pattern for a comma-separated list of numeric IDs */
export type ZohoSalesIQFeedbackMultiplelongRegexInput = string;

/** Pattern for a valid Zoho SalesIQ portal identifier (lowercase alphanumeric with dots and underscores) */
export type ZohoSalesIQFeedbackPortalidRegexInput = string;

/** Pattern for allowed feedback rating labels: happy, neutral, or sad */
export type ZohoSalesIQFeedbackRestRatingsRegexInput = string;

/** Pattern matching the literal value untagged for filtering entries without tags */
export type ZohoSalesIQFeedbackUntaggedRegexInput = string;

/** API-level permission settings for visitor data exposure. */
export type ZohoSalesIQGlobalsettingsApiPermissionsSettingsInput = {
	/** Visitor API data permissions. */
	visitor?: {
		/** Expose basic visitor information via API. */
		visitor_info?: boolean;
		/** Expose visitor actions performed on the website via API. */
		actions_performed?: boolean;
		/** Expose visit details via API. */
		visit_info?: boolean;
	};
};

/** Chat window behaviour and feature toggle settings. */
export type ZohoSalesIQGlobalsettingsChatWindowSettingsInput = {
	/** Share the operator's typing status with the visitor. */
	show_typing_status?: boolean;
	/** Allow operators to share their screens with visitors. */
	allow_remote_access?: boolean;
	/** AI response evaluation settings. */
	response_evaluation?: {
		/** Response tone. */
		tone?:
			| 'Default'
			| 'Simple'
			| 'Exciting'
			| 'Informative'
			| 'Funny'
			| 'Creative'
			| 'Positive'
			| 'Joyful';
		/** AI vendor. */
		vendor?: 'openai' | 'zia';
		/** AI model identifier. */
		ai_engine_model?: string;
		/** Enable AI response evaluation. */
		enabled?: boolean;
	};
	/** Visitor location widget map type settings. */
	maps?: {
		/** Google Maps API key (when type is google). */
		google_api_key?: string;
		/** Map provider type. */
		type?: 'default' | 'google';
	};
	/** Allow operators to use Zoho Assist for remote access. */
	allow_assist_remote_access?: boolean;
	/** Allow operators to make audio calls from the chat window. */
	allow_audio_call?: boolean;
	/** AI tag generation settings. */
	tag_generation?: {
		/** AI vendor. */
		vendor?: 'openai' | 'zia';
		/** AI model identifier. */
		ai_engine_model?: string;
		/** Tag generation mode. */
		status?: 'automatic' | 'manual' | 'off';
	};
	/** Allow operators to share files with visitors. */
	allow_file_transfer?: boolean;
	/** AI smart suggestions engine settings. */
	smart_suggestions?: {
		/** OpenAI engine settings. */
		openai?: {
			/** OpenAI engine type. */
			engine?: 'openai' | 'openai_assistant';
			/** OpenAI model identifier. */
			model?: string;
			/** Resource engine for smart suggestions. */
			resource_engine?: 'openai' | 'salesiq_zia' | 'desk_zia';
		};
		/** Zia engine settings. */
		zia?: {
			/** Response generation engine. */
			response_generation_engine?: 'openai';
			/** AI model identifier. */
			ai_model?: string;
			/** Zia AI engine. */
			engine?: 'salesiq_zia' | 'desk_zia';
			/** Response generation status. */
			response_generation_status?: 'enabled' | 'disabled';
		};
		/** AI vendor for smart suggestions. */
		vendor?: 'zia' | 'openai';
	};
	/** Chat transcript email delivery mode. */
	send_chat_as_mail_type?: 'none' | 'automated' | 'both' | 'manual';
	/** Allow operators to share voice notes. */
	allow_voice_notes?: boolean;
	/** Reveal visitor reply as they type (typing preview). */
	reveal_visitor_reply?: boolean;
	/** Enable AI-powered smart reply suggestions. */
	smart_suggestions_enabled?: boolean;
	/** Channel info message settings. */
	channel_info_messages?: {
		/** Whether operators can view channel info messages. */
		status?: 'enabled' | 'disabled';
	};
	/** Allow operators to view company profile information. */
	profile_enrichment_enabled?: boolean;
	/** Restrict associates to access only their own department chats. */
	only_my_chats?: boolean;
	/** AI conversation summary settings. */
	conversation_summary?: {
		/** Minimum messages required for summary generation. */
		minimum_messages?: number;
		/** Call summary generation mode. */
		call_status?: 'automatic' | 'manual' | 'off';
		/** Summary tone. */
		tone?:
			| 'Default'
			| 'Simple'
			| 'Exciting'
			| 'Informative'
			| 'Funny'
			| 'Creative'
			| 'Positive'
			| 'Joyful';
		/** AI vendor for summary generation. */
		vendor?: 'openai' | 'zia';
		/** AI model for call summary. */
		call_summary_model?: string;
		/** AI model identifier. */
		ai_engine_model?: string;
		/** AI vendor for call summary. */
		call_summary_vendor?: 'openai' | 'zia';
		/** Modules for conversation summary. */
		modules?: Array<string>;
		/** Conversation summary generation mode. */
		status?: 'automatic' | 'manual' | 'off';
		/** Target summary word count. */
		words_count?: number;
	};
	/** Allow operators to share URLs with visitors. */
	allow_url_share?: boolean;
	/** Allow emailing visitor information. */
	allow_email_visitor_details?: boolean;
	/** Translation service provider. */
	translator_type?: 'zoho' | 'google';
	/** Google translation mode. */
	google_translation_mode?: 'automatic' | 'manual' | 'off';
	/** Allow SalesIQ native screen sharing. */
	allow_siq_screen_sharing?: boolean;
	/** Chat bar type used by operators. */
	chat_bar?: 'Cliq' | 'SalesIQ';
};

/** Data privacy and GDPR compliance settings. */
export type ZohoSalesIQGlobalsettingsDataPrivacySettingsInput = {
	/** Chat consent settings. */
	chat_privacy?: {
		/** URL to cookie policy page. */
		cookie_policy_url?: string;
		/** Chat consent notification type. */
		type?: 'do_not_notify' | 'notify' | 'notify_and_allow_to_opt';
	};
	/** Enable password protection for data exports. */
	password_protected?: boolean;
	/** Track visitors who have Do-Not-Track enabled. */
	track_dnt_enabled_visitor?: boolean;
	/** Enable GDPR compliance features. */
	gdpr_enabled?: boolean;
	/** Visitor tracking consent settings. */
	tracking_privacy?: {
		/** URL to cookie policy page. */
		cookie_policy_url?: string;
		/** Custom consent banner content text. */
		consent_banner_content?: string;
		/** Tracking consent notification type. */
		type?: 'do_not_notify' | 'notify' | 'notify_and_allow_to_opt';
	};
	/** ZUID of the approver for Zoho translation consent (EU DC only). */
	translation_consent_approver?: number;
	/** Mask visitor IP addresses. */
	mask_ip?: boolean;
	/** ZUID of the approver for Google translation consent (EU DC only). */
	gtranslation_consent_approver?: number;
};

/** Email notification and template settings. */
export type ZohoSalesIQGlobalsettingsEmailSettingsInput = {
	/** Feedback email notification config. */
	feedback?: {
		/** Comma-separated list of recipient email addresses for feedback notifications. */
		email_ids?: string;
		/** Whether feedback email notifications are enabled. */
		enabled?: boolean;
	};
	/** Chat transcript email config. */
	chat_transcript?: {
		/** Comma-separated list of recipient email addresses for chat transcript notifications. */
		email_ids?: string;
		/** Whether chat transcript email notifications are enabled. */
		enabled?: boolean;
	};
	/** From-email configuration. */
	from_email?: {
		/** From email address. */
		email_id?: string;
		/** From-email address type. */
		type?: 'operator' | 'company' | 'both';
		/** Display name for sent emails. */
		display_name?: string;
		/** Whether the from email address has been confirmed. */
		confirmed?: boolean;
	};
	/** Carbon copy email config. */
	carbon_copy?: {
		/** Comma-separated list of recipient email addresses for carbon copy notifications. */
		email_ids?: string;
		/** Whether carbon copy email notifications are enabled. */
		enabled?: boolean;
	};
	/** Visibility scope for email templates. */
	email_template_visibility?: 'organization' | 'departments' | 'operator';
	/** Daily statistics email config. */
	daily_stats?: {
		/** Comma-separated list of recipient email addresses for daily stats notifications. */
		email_ids?: string;
		/** Whether daily stats email notifications are enabled. */
		enabled?: boolean;
	};
	/** Missed chat email notification config. */
	missed_chat?: {
		/** Comma-separated list of recipient email addresses for missed chat notifications. */
		email_ids?: string;
		/** Whether missed chat email notifications are enabled. */
		enabled?: boolean;
	};
	/** Weekly statistics email config. */
	weekly_stats?: {
		/** Comma-separated list of recipient email addresses for weekly stats notifications. */
		email_ids?: string;
		/** Whether weekly stats email notifications are enabled. */
		enabled?: boolean;
	};
	/** IP block notification email config. */
	ip_block?: {
		/** Comma-separated list of recipient email addresses for ip block notifications. */
		email_ids?: string;
		/** Whether ip block email notifications are enabled. */
		enabled?: boolean;
	};
};

/** Operator availability and concurrency settings. */
export type ZohoSalesIQGlobalsettingsOperatorAvailabilitySettingsInput = {
	/** Maximum concurrent chats per operator (1-25 or 'unlimited'). */
	maximum_concurrent_chat?: string;
	/** Treat idle operators as offline. */
	treat_idle_as_offline?: boolean;
	/** Minutes of inactivity before marking operator as idle. */
	time_to_mark_as_idle?: '5' | '10' | '15' | '30' | '60' | 'never';
};

/** The unique screen name identifier of the portal. */
export type ZohoSalesIQGlobalsettingsScreennameInput = string;

/** Visitor access control settings. */
export type ZohoSalesIQGlobalsettingsVisitorAccessControlsSettingsInput = {
	/** Whether approval is needed for visitor access. Can be null if not configured. */
	is_approval_needed?: boolean | null;
	/** Approval duration in hours. */
	approval_duration?: 12 | 24 | 48;
};

/** Visitor tracking behaviour settings. */
export type ZohoSalesIQGlobalsettingsVisitorTrackingSettingsInput = {
	/** Seconds of inactivity before removing visitor from the live ring. */
	visitor_inactive_time?: '30' | '60' | '120' | '180';
	/** Exclude known bot traffic from visitor tracking. */
	exclude_bot_traffic?: boolean;
	/** Cookie lifetime setting (1 = session, 2 = persistent). */
	cookies_lifetime?: '1' | '2';
};

/** The unique screen name identifier of the SalesIQ portal. */
export type ZohoSalesIQIntegrationsScreennameInput = string;

/** International dialing code (1 to 4 digits), without a leading '+'. */
export type ZohoSalesIQLeadsDialingCodeRegexInput = string;

/** Email address in standard username@domain format. */
export type ZohoSalesIQLeadsEmailRegexInput = string;

/** Lead ID string (1 to 19 digits). */
export type ZohoSalesIQLeadsLeadIdRegexInput = string;

/** Lead view ID string (1 to 19 digits). */
export type ZohoSalesIQLeadsLeadviewsIdRegexInput = string;

/** Structured phone number object containing dialing code, subscriber number, and optional area code. */
export type ZohoSalesIQLeadsPeoplePhoneMapInput = {
	/** International dialing prefix without the leading '+'. Numeric, 1-4 digits. Examples: 1 (US/Canada), 44 (UK), 91 (India). */
	dialing_code?: ZohoSalesIQLeadsDialingCodeRegexInput;
	/** Subscriber phone number, excluding dialing and area codes. Digits only; no spaces or hyphens. */
	number?: string;
	/** Regional area/city code, if applicable. Numeric, 1-4 digits. Optional for countries that do not use area codes. */
	area_code?: ZohoSalesIQLeadsDialingCodeRegexInput;
};

/** A single field comparison condition used in view criteria. */
export type ZohoSalesIQLeadsRestConditionGroupInput = {
	/** Comparison operator for this condition (e.g. 'is', 'is_not', 'contains', 'greater_than', 'less_than', 'between', 'is_empty', 'is_not_empty'). */
	comparator?: string;
	/** AI-powered field name for AI-driven filter conditions. Allowed values: sentiment (chat sentiment score), topic (detected conversation topic), intent (visitor intent classification), text (free-text AI search). */
	ai_dynamic_field?: string;
	/** Meta-field qualifier for additional context on the condition (e.g. time range dimension for a frequency condition). */
	meta_field?: string;
	/** Array of string values to compare against. For 'between', provide exactly 2 values (lower and upper bounds). For 'is'/'is_not', provide one or more allowed values. */
	values?: ZohoSalesIQLeadsStringarrayInput;
	/** Optional context qualifier that further scopes the filter condition (e.g. a specific department or brand context). */
	context?: string;
	/** Type hint for the field being filtered (e.g. 'String', 'long', 'boolean', 'date'). Used by the server to apply correct type coercion. */
	field_type?: string;
	/** Array of event names used when filtering on event-based fields (e.g. page visit events, chat events). Applies only to event-type field_name values. */
	events?: ZohoSalesIQLeadsStringarrayInput;
	/** Sub-field qualifier used for nested or compound fields (e.g. URL path within a page visit event). */
	sub_field?: string;
	/** The People module field to filter on (e.g. 'city', 'lead_score', 'email', 'channel'). Must match a valid field identifier for the module. */
	field_name?: string;
	/** Integration name qualifier - used when filtering on data from a specific third-party integration (e.g. a CRM field name). */
	integ_name?: string;
};

/** A group of OR-ed filter conditions within an AND criteria list. */
export type ZohoSalesIQLeadsRestFormatRuleInput = {
	/** Array of up to 25 filter conditions that are OR-ed together within this rule group. Each element is a rest_condition_group defining one field comparison. */
	or_criteria?: Array<ZohoSalesIQLeadsRestConditionGroupInput>;
};

/** Allowed salutation values. */
export type ZohoSalesIQLeadsSalutationRegexInput = string;

/** SalesIQ portal (organization) screen name used to scope requests to a SalesIQ portal. */
export type ZohoSalesIQLeadsScreennameRegexInput = string;

/** A single string value in the array. */
export type ZohoSalesIQLeadsStringarrayInput = Array<string>;

/** Configuration rules for handling chat inactivity */
export type ZohoSalesIQLinechannelChatInactivityRulesInput = {
	/** Indicates whether inactivity reminder is enabled */
	remainder_enabled?: boolean;
	/** List of inactivity rules */
	rules?: Array<{
		/** Number of minutes of inactivity before triggering the action */
		delay_mins?:
			| 1
			| 2
			| 3
			| 4
			| 5
			| 10
			| 15
			| 20
			| 25
			| 30
			| 45
			| 60
			| 120
			| 180
			| 240
			| 360
			| 720
			| 1440;
		/** Message to send when the inactivity rule is triggered */
		message?: {
			/** Default message content */
			default?: Array<{
				/** Text content of the message segment */
				text?: string;
			}>;
		};
		/** Action to perform when the inactivity rule is triggered */
		action?: 'reply' | 'end';
	}>;
};

/** Portal screen name */
export type ZohoSalesIQLinechannelScreenNameRegexInput = string;

/** Single operator object for bulk creation */
export type ZohoSalesIQOperatorsOperatorCreateSingleInput = {
	/** Email address of the operator */
	email_id: string;
	/** Role to assign */
	role: 'Administrator' | 'Supervisor' | 'Associate';
	/** Mobile phone number */
	mobile?: string;
	/** Last name */
	last_name?: string;
	/** About me / bio */
	description?: string;
	/** Preferred language code */
	language?: string;
	/** Timezone */
	time_zone?: string;
	/** Whether the operator's chats should be monitored */
	is_monitored?: 'true' | 'false';
	/** Work phone number */
	phone?: string;
	/** Display name / nickname */
	nick_name?: string;
	/** Array of department IDs to assign */
	departments: Array<string>;
	/** First name */
	first_name?: string;
	/** Whether chat is enabled */
	is_chat_enabled?: 'true' | 'false';
};

/** Unique numeric resource identifier. For operators, this can also be an email address. */
export type ZohoSalesIQOperatorsResourceIdInput = string;

/** Unique screen name identifier for the SalesIQ portal */
export type ZohoSalesIQOperatorsScreennameInput = string;

/** Declaration of one input / output field. */
export type ZohoSalesIQPlugsObjectFieldDefinitionInput = {
	/** Data type of the field. */
	type:
		| 'string'
		| 'email'
		| 'number'
		| 'phone'
		| 'date'
		| 'location'
		| 'decimal'
		| 'datetime'
		| 'daterange'
		| 'url'
		| 'ip'
		| 'stringlist'
		| 'numberlist'
		| 'files'
		| 'attachments'
		| 'optionlist'
		| 'product'
		| 'productlist'
		| 'linklist'
		| 'crm_user';
};

/** Handler configuration payload, used standalone by `POST /plugs/{plug_id}/executors` and nested as `executors` in the create / update bodies. The handler matching the plug's connector is applied - `execution` for Scripts plugs, `webhook` for Webhook plugs. */
export type ZohoSalesIQPlugsPlugExecutorsRequestInput = {
	/** Whether to publish the submitted handler configuration (and the plug) immediately; otherwise it is saved as a draft. */
	published?: boolean;
	/** Handler configurations keyed by handler name. */
	handlers?: {
		execution?: ZohoSalesIQPlugsPlugHandlerRequestInput;
		webhook?: ZohoSalesIQPlugsPlugHandlerRequestInput;
	};
};

/** Configuration of one handler. Scripts plugs use `script`; Webhook plugs use `url`, `headers`, `secured`, and `version`. */
export type ZohoSalesIQPlugsPlugHandlerRequestInput = {
	/** The Deluge source of the handler (Scripts plugs). Contract: the fields declared in `input_objects.session` are available to the script through the `session` map; the script must `return` a Map whose keys and value types match the declared `output_object` fields. `info` statements appear in the… */
	script?: string;
	/** Whether to publish this handler's configuration. */
	published?: boolean;
	/** The webhook endpoint URL (Webhook plugs). */
	url?: string;
	/** HTTP headers to send with webhook invocations (Webhook plugs). Known issue - saving headers on a plug currently fails with a server error; omit this field until that is fixed. */
	headers?: Array<ZohoSalesIQPlugsWebhookHeaderInput>;
	/** Whether webhook invocations are signed (Webhook plugs). */
	secured?: boolean;
	/** Webhook payload version (Webhook plugs). Defaults to `1`. */
	version?: string;
	/** Input field declarations, grouped by object name. */
	input_objects?: {
		/** Session inputs handed to the handler on execution, keyed by field name (letters only). */
		session?: Record<string, ZohoSalesIQPlugsObjectFieldDefinitionInput>;
	};
	/** Output field declarations, keyed by field name (letters only). */
	output_object?: Record<string, ZohoSalesIQPlugsObjectFieldDefinitionInput>;
};

/** The unique screen name identifier of the SalesIQ portal. */
export type ZohoSalesIQPlugsScreennameInput = string;

/** One HTTP header sent with webhook invocations. */
export type ZohoSalesIQPlugsWebhookHeaderInput = {
	/** Header name. */
	key: string;
	/** Header value. */
	value: string;
};

/** Unique screen name identifier for the SalesIQ portal */
export type ZohoSalesIQPortalsScreennameInput = string;

export type ZohoSalesIQResourcecategoriesResourcecategoryIdRegexInput = string;

export type ZohoSalesIQResourcecategoriesScreennameRegexInput = string;

export type ZohoSalesIQResourcelanguageResourcelanguageIdRegexInput = string;

export type ZohoSalesIQResourcelanguageScreennameRegexInput = string;

export type ZohoSalesIQResourcesimportArticleChannelsInput = Array<string>;

export type ZohoSalesIQResourcesimportCleartextampersandRegexInput = string;

export type ZohoSalesIQResourcesimportResourceimportIdRegexInput = string;

export type ZohoSalesIQResourcesimportResourceimportcolumnmapInput = {
	/** id of resource */
	id?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	/** group id of resource */
	group_id?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	/** language of resource */
	language?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	/** title of resource */
	title?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	/** content of resource */
	content?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	/** department of resource */
	department?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	/** category of resource */
	category?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	/** channels of resource */
	channels?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	/** is public resource */
	is_public?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	/** status of resource */
	status?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	/** question of resource */
	question?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	/** answer of resource */
	answer?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	/** related article id of resource */
	associated_article?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	/** Country code of contact */
	dialing_code?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	/** last name of contact */
	last_name?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	/** phone number of contact */
	phone_number?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	/** first name of contact */
	first_name?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	/** email of contact */
	email?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	/** salutation of contact */
	salutation?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
};

export type ZohoSalesIQResourcesimportResourcequestionInput = Array<string>;

export type ZohoSalesIQResourcesimportResourcetitleInput = Array<string>;

export type ZohoSalesIQResourcesimportRowIdRegexInput = string;

export type ZohoSalesIQResourcesimportScreennameRegexInput = string;

export type ZohoSalesIQResourcesimportSimpleIntegerArrayInput = Array<number>;

/** Hexadecimal color code assigned to the tag */
export type ZohoSalesIQTagsColorCodeRegexInput = string;

/** unique identifier that represents the resource */
export type ZohoSalesIQTagsResourceIdRegexInput = string;

/** Portal screen name */
export type ZohoSalesIQTagsScreenNameRegexInput = string;

export type ZohoSalesIQTagsStringarrayInput = Array<string>;

/** Container object holding the list of tag ids */
export type ZohoSalesIQTagsTagidlistInput = Array<number>;

/** Name of the module with which the tag is associated */
export type ZohoSalesIQTagsTagsModulesRegexInput = string;

/** Portal screen name */
export type ZohoSalesIQTelegramchannelScreenNameRegexInput = string;

/** Validation schema for resource id regex. Type: string. Pattern: `([0-9]{1,19})`. */
export type ZohoSalesIQTrackingpresetResourceIdRegexInput = string;

/** Single condition definition used within a rule group. */
export type ZohoSalesIQTrackingpresetRestConditionGroupInput = {
	/** Comparator used to evaluate the field against the provided values. */
	comparator?: string;
	/** AI-derived field used in the condition. */
	ai_dynamic_field?: string;
	/** Metadata field used in the condition. */
	meta_field?: string;
	/** Accepted values used when evaluating the condition. */
	values?: ZohoSalesIQTrackingpresetStringarrayInput;
	/** Context in which the condition should be evaluated. */
	context?: string;
	/** Field type associated with the condition. */
	field_type?: string;
	/** Events that trigger evaluation of this condition. */
	events?: ZohoSalesIQTrackingpresetStringarrayInput;
	/** Sub-field name used for nested or integration-backed data. */
	sub_field?: string;
	/** Field name used in the condition. */
	field_name?: string;
	/** Integration name associated with the condition. */
	integ_name?: string;
};

/** Rule group containing OR-based criteria. */
export type ZohoSalesIQTrackingpresetRestFormatRuleInput = {
	/** List of OR-based condition groups evaluated within this rule. */
	or_criteria?: Array<ZohoSalesIQTrackingpresetRestConditionGroupInput>;
};

/** Validation schema for screenname regex. Type: string. Pattern: `([a-z0-9_.]+)`. */
export type ZohoSalesIQTrackingpresetScreennameRegexInput = string;

/** List of string values. */
export type ZohoSalesIQTrackingpresetStringarrayInput = Array<string>;

/** Regex pattern for clear text with ampersand and special characters. */
export type ZohoSalesIQTriggersCleartextampersandRegexInput = string;

/** Unique trigger rule resource identifier. */
export type ZohoSalesIQTriggersResourceIdRegexInput = string;

/** Single trigger condition used inside OR criteria. */
export type ZohoSalesIQTriggersRestConditionGroupInput = {
	/** Comparison operator applied to the selected field. */
	comparator?: string;
	/** AI-powered dynamic field identifier (sentiment, topic, intent, or text). */
	ai_dynamic_field?: string;
	/** Metadata field name used for advanced criteria contexts. */
	meta_field?: string;
	/** Values used by the comparator for matching. */
	values?: ZohoSalesIQTriggersStringarrayInput;
	/** Evaluation context for the criteria condition. */
	context?: string;
	/** Type/category of the field used in this condition. */
	field_type?: string;
	/** Event identifiers associated with this condition. */
	events?: ZohoSalesIQTriggersStringarrayInput;
	/** Sub-field name for nested fields such as CRM attributes. */
	sub_field?: string;
	/** Field name to evaluate (for example current_page_url, country, leadscore). */
	field_name?: string;
	/** Integration name for integration-backed fields (for example zohocrm). */
	integ_name?: string;
};

/** Criteria container with OR conditions evaluated within one AND group. */
export type ZohoSalesIQTriggersRestFormatRuleInput = {
	/** List of OR conditions. At least one condition in this list must match. */
	or_criteria?: Array<ZohoSalesIQTriggersRestConditionGroupInput>;
};

/** Action configuration executed when a trigger rule matches. */
export type ZohoSalesIQTriggersRestTriggerActionInput = {
	/** delay in seconds */
	delay?: number;
	/** Action type to execute after criteria and event conditions are satisfied. */
	type?: ZohoSalesIQTriggersTriggerActionTypeRegexInput;
	/** Action-specific payload. Required fields depend on the selected action type. */
	params?: ZohoSalesIQTriggersRestTriggerActionParamsInput;
};

/** Additional parameters used by trigger actions such as invite/message actions. */
export type ZohoSalesIQTriggersRestTriggerActionParamsInput = {
	/** Display name shown as the sender in the chat invite/message. */
	sender_name?: string;
	/** Action content value, such as the invite/message text or action argument. */
	value?: string;
	/** Animation direction when the selected action supports directional transitions. */
	direction?: string;
	/** Integration name used when the trigger action updates external systems. */
	integ_name?: string;
};

/** Event configuration that determines when a trigger rule is evaluated. */
export type ZohoSalesIQTriggersRestTriggerEventsInput = {
	/** Additional event qualifiers. Meaning depends on the selected event type. */
	values?: ZohoSalesIQTriggersSimpleStringArrayInput;
	/** Trigger event type. */
	type?: string;
};

/** Portal screen name used in the API path to identify the portal context. */
export type ZohoSalesIQTriggersScreennameRegexInput = string;

/** Array of string values. */
export type ZohoSalesIQTriggersSimpleStringArrayInput = Array<string>;

/** Array of values used in trigger criteria. */
export type ZohoSalesIQTriggersStringarrayInput = Array<string>;

/** Allowed trigger action types. */
export type ZohoSalesIQTriggersTriggerActionTypeRegexInput = string;

/** International dialing code (1 to 4 digits), without '+'. */
export type ZohoSalesIQUsersDialingCodeRegexInput = string;

/** Email address (basic validation). */
export type ZohoSalesIQUsersEmailRegexInput = string;

/** Structured phone number object. */
export type ZohoSalesIQUsersPeoplePhoneMapInput = {
	/** International dialing prefix without the leading '+'. Numeric, 1-4 digits. Examples: 1 (US/Canada), 44 (UK), 91 (India). */
	dialing_code?: ZohoSalesIQUsersDialingCodeRegexInput;
	/** Subscriber phone number, excluding dialing and area codes. Digits only; no spaces or hyphens. */
	number?: string;
	/** Regional area/city code, if applicable. Numeric, 1-4 digits. Optional for countries that do not use area codes. */
	area_code?: ZohoSalesIQUsersDialingCodeRegexInput;
};

/** A single filter condition for a view. */
export type ZohoSalesIQUsersRestConditionGroupInput = {
	/** Comparison operator for this condition (e.g. 'is', 'is_not', 'contains', 'greater_than', 'less_than', 'between', 'is_empty', 'is_not_empty'). */
	comparator?: string;
	/** AI-powered field name for AI-driven filter conditions. Allowed values: sentiment (chat sentiment score), topic (detected conversation topic), intent (visitor intent classification), text (free-text AI search). */
	ai_dynamic_field?: string;
	/** Meta-field qualifier for additional context on the condition (e.g. time range dimension for a frequency condition). */
	meta_field?: string;
	/** Array of string values to compare against. For 'between', provide exactly 2 values (lower and upper bounds). For 'is'/'is_not', provide one or more allowed values. */
	values?: ZohoSalesIQUsersStringarrayInput;
	/** Optional context qualifier that further scopes the filter condition (e.g. a specific department or brand context). */
	context?: string;
	/** Type hint for the field being filtered (e.g. 'String', 'long', 'boolean', 'date'). Used by the server to apply correct type coercion. */
	field_type?: string;
	/** Array of event names used when filtering on event-based fields (e.g. page visit events, chat events). Applies only to event-type field_name values. */
	events?: ZohoSalesIQUsersStringarrayInput;
	/** Sub-field qualifier used for nested or compound fields (e.g. URL path within a page visit event). */
	sub_field?: string;
	/** The People module field to filter on (e.g. 'city', 'lead_score', 'email', 'channel'). Must match a valid field identifier for the module. */
	field_name?: string;
	/** Integration name qualifier - used when filtering on data from a specific third-party integration (e.g. a CRM field name). */
	integ_name?: string;
};

/** A group of OR-ed filter conditions. */
export type ZohoSalesIQUsersRestFormatRuleInput = {
	/** Array of up to 25 filter conditions that are OR-ed together within this rule group. Each element is a rest_condition_group defining one field comparison. */
	or_criteria?: Array<ZohoSalesIQUsersRestConditionGroupInput>;
};

/** Honorific prefix for names. */
export type ZohoSalesIQUsersSalutationRegexInput = string;

/** SalesIQ portal (organization) screen name (lowercase letters, digits, underscores), starting and ending with alphanumeric characters. */
export type ZohoSalesIQUsersScreennameRegexInput = string;

/** A single string value in the array. */
export type ZohoSalesIQUsersStringarrayInput = Array<string>;

/** Numeric user ID (1 to 19 digits). */
export type ZohoSalesIQUsersUserIdRegexInput = string;

/** Numeric user view ID (1 to 19 digits). */
export type ZohoSalesIQUsersUserviewsIdRegexInput = string;

/** Regex validation pattern for cleartextampersand. */
export type ZohoSalesIQVistorroutingCleartextampersandRegexInput = string;

/** Fallback assignee settings applied when selected users are unavailable. */
export type ZohoSalesIQVistorroutingFallbackAssigneesInput = {
	/** lsuid to whom the chat would be assigned, if it is not picked up by the routed operators, in the case of bo transfer chat */
	bot_transfer_assignee?: number;
	/** lsuid to whom the chat would be assigned, if it is not picked up by the routed operators, in the case of incoming chat */
	incoming_chat_assignee?: number;
	/** lsuid to whom the call would be assigned, if it is not picked up by the routed operators, in the case of call */
	call_assignee?: number;
	/** To denote that the fallback rule is enabled or disabled */
	enabled?: boolean;
};

/** Object containing fallback userset list details. */
export type ZohoSalesIQVistorroutingFallbackUsersetListInput = {
	/** List of userset list values. */
	userset_list?: Array<ZohoSalesIQVistorroutingRoutingUserSetInput>;
};

/** Validation pattern for a numeric resource identifier. */
export type ZohoSalesIQVistorroutingResourceIdRegexInput = string;

/** Schema representing a single OR condition group. */
export type ZohoSalesIQVistorroutingRestConditionGroupInput = {
	/** Comparison operator used to evaluate field values. */
	comparator?: string;
	/** String value for ai dynamic field. */
	ai_dynamic_field?: string;
	/** String value for meta field. */
	meta_field?: string;
	/** Accepted values used by the comparator for rule matching. */
	values?: ZohoSalesIQVistorroutingStringarrayInput;
	/** String value for context. */
	context?: string;
	/** String value for field type. */
	field_type?: string;
	/** Reference to `stringarray` used for events. */
	events?: ZohoSalesIQVistorroutingStringarrayInput;
	/** String value for sub field. */
	sub_field?: string;
	/** Visitor attribute field used for rule condition matching. */
	field_name?: string;
	/** String value for integ name. */
	integ_name?: string;
};

/** Schema representing one AND criteria block in a routing rule. */
export type ZohoSalesIQVistorroutingRestFormatRuleInput = {
	/** List of OR conditions within a criteria group. */
	or_criteria?: Array<ZohoSalesIQVistorroutingRestConditionGroupInput>;
};

/** Current user_set schema defining assignee groups for routing. */
export type ZohoSalesIQVistorroutingRestRoutingUserSetInput = {
	/** Reference to `fallback_userset_list` used for on engaged. */
	on_engaged?: ZohoSalesIQVistorroutingFallbackUsersetListInput;
	/** Reference to `fallback_userset_list` used for on offline. */
	on_offline?: ZohoSalesIQVistorroutingFallbackUsersetListInput;
	/** Fallback behavior when the primary user set is unavailable. */
	user_fallback?: string;
	/** Reference to `fallback_userset_list` used for on busy. */
	on_busy?: ZohoSalesIQVistorroutingFallbackUsersetListInput;
	/** List of assignee entities such as operators, departments, or dynamic groups. */
	list?: Array<ZohoSalesIQVistorroutingRoutingUserSetInput>;
};

/** Legacy userset schema defining dynamic users, operators, and departments. */
export type ZohoSalesIQVistorroutingRestRoutingUsersetInput = {
	/** Dynamic user groups eligible for visitor assignment. */
	dynamic_users?: ZohoSalesIQVistorroutingRoutingDynamicUsersInput;
	/** List of operator IDs selected for assignment. */
	operator_ids?: ZohoSalesIQVistorroutingRoutingusersRegexInput;
	/** List of department IDs selected for assignment. */
	department_ids?: ZohoSalesIQVistorroutingRoutingusersRegexInput;
};

/** Fields to be fetched from server for embed */
export type ZohoSalesIQVistorroutingRoutingDynamicUsersInput = Array<string>;

/** Object containing routing user set details. */
export type ZohoSalesIQVistorroutingRoutingUserSetInput = {
	/** Unique identifier of the object. */
	id?: string;
	/** Entity type or value category for this field. */
	type?: string;
};

/** Regex validation pattern for routingusers. */
export type ZohoSalesIQVistorroutingRoutingusersRegexInput = string;

/** Regex validation pattern for rulestatus. */
export type ZohoSalesIQVistorroutingRulestatusRegexInput = string;

/** Validation pattern for the SalesIQ brand screen name. */
export type ZohoSalesIQVistorroutingScreennameRegexInput = string;

/** List of stringarray values. */
export type ZohoSalesIQVistorroutingStringarrayInput = Array<string>;

/** Unique screen name of the SalesIQ portal. */
export type ZohoSalesIQWebpagesScreennameRegexInput = string;

/** Unique identifier of a webpage. */
export type ZohoSalesIQWebpagesWebpageIdRegexInput = string;

/** Portal screen name */
export type ZohoSalesIQWechatchannelScreenNameRegexInput = string;

/** Configuration rules for handling chat inactivity */
export type ZohoSalesIQWhatsappchannelChatInactivityRulesInput = {
	/** Indicates whether inactivity reminder is enabled */
	remainder_enabled?: boolean;
	/** List of inactivity rules */
	rules?: Array<{
		/** Action to perform */
		action?: string;
		/** Message to send */
		message?: {
			/** Default message content */
			default?: Array<{
				/** Message text */
				text?: string;
			}>;
		};
		/** Minutes of inactivity before triggering the action */
		delay_mins?: number;
	}>;
};

/** Portal screen name */
export type ZohoSalesIQWhatsappchannelScreenNameRegexInput = string;

/** WhatsApp template component structure */
export type ZohoSalesIQWhatsappchannelWhatsappTemplateComponentsInput = {
	/** Template buttons */
	buttons?: Array<{
		/** Button type */
		type?: 'quick_reply' | 'phone_number' | 'url';
		/** Button message text */
		message?: string;
		/** Button click action */
		action?: string;
	}>;
	/** Template footer component */
	footer?: {
		/** Footer type */
		type?: 'text';
		/** Footer message text */
		message?: string;
	};
	/** Template header component */
	header?: {
		/** Header type */
		type?: 'text' | 'image' | 'video' | 'document';
		/** Header message text */
		message?: string;
		/** Header attachment URL */
		url?: string;
	};
};

/** Context handler payload. */
export type ZohoSalesIQZobotContextHandlerInput = {
	/** DRE function script. */
	script?: string;
};

/** Parameters passed when invoking a handler from the preview UI. */
export type ZohoSalesIQZobotExecutionParametersInput = {
	/** Visitor message object. */
	message?: {
		/** Handoff prompt text shown to the visitor. */
		text?: string;
		/** Widget response metadata associated with the visitor message. Server-side size limit: 1000 bytes (per `messageobject` template). */
		meta?: Record<string, ZohoSalesIQJsonValue>;
	};
	/** Visitor object. */
	visitor?: {
		/** Bot display name shown in the SalesIQ console and on conversation handoff. */
		name?: string;
		/** Visitor's first name. */
		first_name?: string;
		/** Visitor's last name. */
		last_name?: string;
		/** Visitor salutation (e.g. `Mr`, `Ms`). */
		salutation?: 'Mr' | 'Ms' | 'Mrs' | 'Dr' | 'Prof' | 'None';
		/** Visitor email address. */
		email?: string;
		/** Visitor phone number. */
		phone?: string;
		/** Department ID the conversation is associated with. */
		department_id?: number;
		/** Initial question / message the visitor used to start the conversation. */
		question?: string;
	};
	/** Operation type. */
	operation?: 'chat' | 'message';
	/** Department ID the conversation is associated with. */
	department_id?: number;
	/** Embed (brand) ID the bot is attached to. */
	app_id?: number;
};

/** Failure handler payload. */
export type ZohoSalesIQZobotFailureHandlerInput = {
	/** DRE function script. */
	script?: string;
	/** Response when visitor message exceeds the max-length limit. */
	more_than_max_length?: Record<string, ZohoSalesIQJsonValue>;
	/** Response when forwarded during offline hours. */
	offline_hours?: Record<string, ZohoSalesIQJsonValue>;
	/** Response when no operators are available on forward. */
	operators_not_available?: Record<string, ZohoSalesIQJsonValue>;
	/** Response on forward to an invalid operator. */
	invalid_operators?: Record<string, ZohoSalesIQJsonValue>;
	/** Response on forward to an invalid department. */
	invalid_department?: Record<string, ZohoSalesIQJsonValue>;
};

/** Language-keyed handoff text configuration. */
export type ZohoSalesIQZobotHandoffConfigInput = Record<
	string,
	{
		/** Handoff prompt text shown to the visitor. */
		text?: string;
		/** Acknowledgement text shown after the visitor accepts the handoff. */
		ack?: string;
		/** Acknowledgement style code (`1`, `2`, or `3`). */
		ack_code?: '1' | '2' | '3';
	}
>;

/** DRE / vendor configuration for the message handler. */
export type ZohoSalesIQZobotMessageHandlerInput = {
	/** DRE function script. */
	script?: string;
	/** ID of the agent / skill (vendor handlers). */
	id?: string;
	/** Name of the agent / skill (vendor handlers). */
	name?: string;
	/** Description of the agent / skill. */
	description?: string;
	/** Language codes the vendor agent supports. */
	supportedLanguageCodes?: Array<string>;
	/** Connected account email (vendor handlers). */
	email_id?: string;
	/** Cloud account region ID. */
	region_id?: string;
	/** Indicates a create-side flow on the vendor when true (e.g. provision the agent at the vendor on save). */
	is_create?: boolean;
	/** Set when the authenticated user has changed since the previous save. */
	change_user_credentials?: boolean;
	/** User ID whose connected-account credentials are used to perform the bot actions (Zia / Dialogflow integrations). */
	authenticated_by?: number;
	/** Dialogflow product edition (`es` or `cx`). */
	dialogflow_edition?: 'es' | 'cx';
	/** Dialogflow CX agent ID. */
	agent_id?: string;
	/** Dialogflow CX environment ID. */
	environment_id?: string;
	/** Unique name of the Dialogflow CX project. */
	project_unique_name?: string;
	/** Dialogflow CX client ID (write-only, encrypted at rest). */
	client_id?: string;
	/** Dialogflow CX client secret (write-only, encrypted at rest). */
	client_secret?: string;
	/** Whether the vendor credentials have been verified. */
	is_authenticated?: boolean;
	/** Epoch milliseconds at which the GCP client credentials were last updated. */
	client_credentials_modified_time?: number;
};

/** The unique screen name identifier of the SalesIQ portal. */
export type ZohoSalesIQZobotScreennameInput = string;

/** Language-aware trigger-handler payload. */
export type ZohoSalesIQZobotTriggerHandlerInput = {
	/** DRE function script. */
	script?: string;
};

/** A bot triggering event. */
export type ZohoSalesIQZobotTriggeringEventInput = {
	/** Event type. */
	type: 'none' | 'visitor_landing' | 'widget_interaction' | 'custom_actions';
	/** Event-specific values (e.g. widget IDs, custom action names) the event applies to. */
	values?: Array<string>;
	/** Time in milliseconds after which the bot is invoked once the triggering event occurs. Accepts both integer (5000) and string ("5000") - the server coerces both to long. */
	time?: number | string;
};

/** Webhook configuration block accepted by `POST /bots` for `connector=webhook`. Mirrors the server-side `webhook_bot_create` JSON template, which only accepts `url`, `headers` and `secured` at creation time. The URL supplied here is stored as the bot's draft URL until the bot is published. */
export type ZohoSalesIQZobotWebhookBotCreateRequestInnerWebhookInput = {
	/** Webhook URL invoked by the bot. Stored as the draft URL until the bot is published. */
	url: string;
	/** Whether request-signing security is enabled. */
	secured?: boolean;
	/** Custom headers sent with every webhook invocation. */
	headers?: Array<ZohoSalesIQZobotWebhookHeaderInput>;
};

/** Webhook configuration block accepted by `PUT /bots/{bot_id}/handlers` for Webhook bots. Mirrors the server-side `operation_handler` JSON template. `url` is the draft URL; `production_url` is the published URL (supplying it implies publish). */
export type ZohoSalesIQZobotWebhookBotHandlersRequestInnerWebhookInput = {
	/** Draft webhook URL (the URL used during preview / before publish). Maps to `draft_url` in the GET handler response. */
	url: string;
	/** Production webhook URL (the URL used when the bot is published). If supplied, the handler payload is treated as a publish. */
	production_url?: string;
	/** Whether request-signing security is enabled. */
	secured?: boolean;
	/** Custom headers sent with every webhook invocation. */
	headers?: Array<ZohoSalesIQZobotWebhookHeaderInput>;
};

/** One webhook header entry. */
export type ZohoSalesIQZobotWebhookHeaderInput = {
	/** Header name. */
	key: string;
	/** Header value. */
	value: string;
};

/** Bot vendor metadata. */
export type ZohoSalesIQZobotZobotVendorInput = {
	/** Bot display name shown in the SalesIQ console and on conversation handoff. */
	name?: string;
	/** Vendor's developer / management console URL. */
	console_url?: string;
	/** Vendor contact email. */
	email_id?: string;
	/** Vendor's marketing website URL. */
	website?: string;
	/** Vendor bot version string (semver recommended). */
	version?: string;
	/** Base64-encoded vendor logo image. */
	logo?: string;
};

/** Zobot vendor update. */
export type ZohoSalesIQZobotZobotVendorUpdateInput =
	ZohoSalesIQZobotZobotVendorInput;

/** Response schema for the Get Company endpoint, returning a single company record. */
export type ZohoSalesIQCompaniesCompanyDetailResponse = {
	/** The company record. */
	data?: {
		/** Trading name of the company. */
		name?: string | null;
		/** Company website domain or URL (e.g. example.com). */
		domain?: string | null;
		/** Full name of the country where the company is headquartered. */
		country?: string | null;
		/** Annual revenue bucket (e.g. $0-10M, $10-50M). */
		size?: string | null;
		/** Lifecycle status of the company. Accepted values: active, inactive. */
		status?: string | null;
		/** Structured phone number object for the company's primary contact number. */
		phone?: {
			/** Indicates whether the phone number passed E.164 validation. */
			is_valid?: boolean | null;
			/** Phone number in E.164 international format (e.g. +14155552671). */
			e164_format?: string | null;
			/** International dialing prefix without the leading '+' (e.g. 1 for US, 44 for UK). */
			dialing_code?: number | null;
			/** Subscriber number excluding dialing and area codes. */
			number?: string | null;
			/** Regional area or city code portion of the phone number, if applicable. */
			area_code?: string | null;
		} | null;
		/** Street address of the company's primary office. */
		address?: string | null;
		/** City where the company's primary office is located. */
		city?: string | null;
		/** State or province where the company is located. */
		state?: string | null;
		/** Annual revenue bucket (e.g. $0-10M, $10-50M). */
		revenue?: string | null;
		/** Engagement score computed for the company based on activity and visits. */
		score?: number | null;
		/** Postal/ZIP code of the company's primary office. */
		zipcode?: string | null;
		/** System-assigned unique identifier for the company. */
		id?: string | null;
		/** Primary contact email address associated with the company. */
		email_id?: string | null;
		/** Employee headcount range bucket (e.g. 1-10, 11-50, 10001+). */
		employee_count?: string | null;
		/** Indicates whether the company is publicly listed. */
		is_public?: boolean | null;
		/** Epoch millisecond timestamp of the earliest recorded visit for this company. */
		first_visited_time?: string | null;
		/** Epoch millisecond timestamp of the most recent recorded visit for this company. */
		last_visited_time?: string | null;
		/** Source category for how visitors from this company arrived (implementation-defined). */
		visit_source?: string | null;
		/** Number of users/visitors associated with this company in the People module. */
		user_count?: number | null;
		/** Epoch millisecond timestamp when the company record was created. */
		created_time?: string | null;
		/** Epoch millisecond timestamp when the company record was last modified. */
		modified_time?: string | null;
		/** Total accumulated time-on-site duration across all visits for this company (in milliseconds). */
		total_duration?: number | null;
		/** Source category of the most recent visit for this company. */
		last_visit_source?: string | null;
		/** Source category of the earliest recorded visit for this company. */
		first_visit_source?: string | null;
		/** Lowercase ISO 3166-1 alpha-2 country code derived for the company (e.g. us, in). */
		country_code?: string | null;
		/** Total number of recorded visits for this company. */
		visit_count?: number | null;
		/** Total number of chat sessions associated with this company. */
		chat_count?: number | null;
		/** Number of contact records linked to this company. */
		no_of_contacts?: number | null;
	} | null;
	/** The request URL path that was called to produce this response. */
	url?: string | null;
	/** Resource type identifier for the response envelope. */
	object?: string | null;
};

/** Response schema for the Update Company endpoint, returning the updated company record. */
export type ZohoSalesIQCompaniesUpdateCompanyByIDResponse200 = {
	/** The updated company record. */
	data?: {
		/** Trading name of the company. */
		name?: string | null;
		/** Company website domain or URL (e.g. example.com). */
		domain?: string | null;
		/** Full name of the country where the company is headquartered. */
		country?: string | null;
		/** Annual revenue bucket (e.g. $0-10M, $10-50M). */
		size?: string | null;
		/** Lifecycle status of the company. Accepted values: active, inactive. */
		status?: string | null;
		/** Structured phone number object for the company's primary contact number. */
		phone?: {
			/** Indicates whether the phone number passed E.164 validation. */
			is_valid?: boolean | null;
			/** Phone number in E.164 international format (e.g. +14155552671). */
			e164_format?: string | null;
			/** International dialing prefix without the leading '+' (e.g. 1 for US, 44 for UK). */
			dialing_code?: number | null;
			/** Subscriber number excluding dialing and area codes. */
			number?: string | null;
			/** Regional area or city code portion of the phone number, if applicable. */
			area_code?: string | null;
		} | null;
		/** Street address of the company's primary office. */
		address?: string | null;
		/** City where the company's primary office is located. */
		city?: string | null;
		/** State or province where the company is located. */
		state?: string | null;
		/** Annual revenue bucket (e.g. $0-10M, $10-50M). */
		revenue?: string | null;
		/** Engagement score computed for the company based on activity and visits. */
		score?: number | null;
		/** Postal/ZIP code of the company's primary office. */
		zipcode?: string | null;
		/** System-assigned unique identifier for the company. */
		id?: string | null;
		/** Primary contact email address associated with the company. */
		email_id?: string | null;
		/** Employee headcount range bucket (e.g. 1-10, 11-50, 10001+). */
		employee_count?: string | null;
		/** Indicates whether the company is publicly listed. */
		is_public?: boolean | null;
		/** Epoch millisecond timestamp of the earliest recorded visit for this company. */
		first_visited_time?: string | null;
		/** Epoch millisecond timestamp of the most recent recorded visit for this company. */
		last_visited_time?: string | null;
		/** Source category for how visitors from this company arrived (implementation-defined). */
		visit_source?: string | null;
		/** Number of users/visitors associated with this company in the People module. */
		user_count?: number | null;
		/** Epoch millisecond timestamp when the company record was created. */
		created_time?: string | null;
		/** Epoch millisecond timestamp when the company record was last modified. */
		modified_time?: string | null;
		/** Total accumulated time-on-site duration across all visits for this company (in milliseconds). */
		total_duration?: number | null;
		/** Epoch millisecond timestamp when the company record was last modified by an operator. */
		last_modified_time?: string | null;
		/** Operator metadata for who last modified the record. */
		last_modified_by?: {
			/** Email address of the operator who last modified the company record. */
			email?: string | null;
			/** Display name of the operator who last modified the company record. */
			display_name?: string | null;
			/** Actor type for the modifier (e.g. operator). */
			type?: string | null;
			/** URL path to the operator's avatar image. */
			image_url?: string | null;
			/** System-assigned unique identifier for the operator. */
			id?: string | null;
		} | null;
		/** Source category of the most recent visit for this company. */
		last_visit_source?: string | null;
		/** Source category of the earliest recorded visit for this company. */
		first_visit_source?: string | null;
		/** Lowercase ISO 3166-1 alpha-2 country code derived for the company (e.g. us, in). */
		country_code?: string | null;
		/** Total number of recorded visits for this company. */
		visit_count?: number | null;
		/** Total number of chat sessions associated with this company. */
		chat_count?: number | null;
		/** Number of contact records linked to this company. */
		no_of_contacts?: number | null;
	} | null;
	/** The request URL path that was called to produce this response. */
	url?: string | null;
	/** Resource type identifier for the response envelope. */
	object?: string | null;
};

/** Response envelope for creating a new contact (visitor). */
export type ZohoSalesIQContactsCreateNewContactsResponse200 = {
	/** Canonical URL for this API resource. */
	url?: string | null;
	/** Type of object returned by the API (e.g. 'contact'). */
	object?: string | null;
	/** Created contact record. */
	data?: {
		/** Last modified time of the contact (as returned by the API). */
		modified_time?: string | null;
		/** Deletion flag for the contact record (as returned by the API). */
		is_deleted?: string | null;
		/** Display name of the contact. */
		name?: string | null;
		/** Unique identifier of the created contact. */
		id?: string | null;
		/** International dialing code (country calling code) for the primary phone number, without '+'. */
		phone_dialing_code?: number | null;
		/** Secondary/alternate phone number details. */
		secondary_phone?: {
			/** Whether the phone number is considered valid. */
			is_valid?: boolean | null;
			/** Phone number formatted in E.164. */
			e164_format?: string | null;
			/** International dialing code for the number, without '+'. */
			dialing_code?: string | null;
			/** Subscriber phone number (digits only). */
			number?: string | null;
			/** Area/STD code (digits only), if applicable. */
			area_code?: string | null;
		} | null;
		/** Secondary/alternate email address for the contact. */
		secondary_email_id?: string | null;
		/** Email address for the contact (may mirror primary_email_id depending on record). */
		email_id?: string | null;
		/** Customer flag for the contact (as returned by the API). */
		is_customer?: string | null;
		/** Primary email address of the contact. */
		primary_email_id?: string | null;
		/** Primary phone number details. */
		primary_phone?: {
			/** Whether the phone number is considered valid. */
			is_valid?: boolean | null;
			/** Phone number formatted in E.164. */
			e164_format?: string | null;
			/** International dialing code for the number, without '+'. */
			dialing_code?: string | null;
			/** Subscriber phone number (digits only). */
			number?: string | null;
			/** Area/STD code (digits only), if applicable. */
			area_code?: string | null;
		} | null;
		/** First name of the contact. */
		first_name?: string | null;
		/** Honorific prefix for the contact's name. */
		salutation?: string | null;
		/** Record type/classification for this contact. */
		type?: string | null;
		/** Created time of the contact (as returned by the API). */
		created_time?: string | null;
		/** Primary phone number in a single string representation. */
		phone_number?: string | null;
		/** Last name of the contact. */
		last_name?: string | null;
	} | null;
};

/** Response envelope containing a single contact (visitor) record. */
export type ZohoSalesIQContactsGetContactByIDResponse200 = {
	/** Canonical URL for this API resource. */
	url?: string | null;
	/** Type of object returned by the API (e.g. 'contact'). */
	object?: string | null;
	/** Contact record payload. */
	data?: {
		/** List of brands/apps associated with this contact. */
		apps?: Array<string> | null;
		/** First name of the contact. */
		first_name?: string | null;
		/** Secondary/alternate phone number details. */
		secondary_phone?: {
			/** Whether the phone number is considered valid. */
			is_valid?: boolean | null;
			/** Phone number formatted in E.164. */
			e164_format?: string | null;
			/** International dialing code for the number, without '+'. */
			dialing_code?: string | null;
			/** Subscriber phone number (digits only). */
			number?: string | null;
			/** Area/STD code (digits only), if applicable. */
			area_code?: string | null;
		} | null;
		/** Record type/classification for this contact. */
		type?: string | null;
		/** Secondary phone number in a single string representation. */
		secondary_phone_number?: string | null;
		/** Email address for the contact (may mirror primary_email_id depending on record). */
		email_id?: string | null;
		/** Last modified time of the contact (as returned by the API). */
		modified_time?: string | null;
		/** Primary phone number details. */
		primary_phone?: {
			/** Whether the phone number is considered valid. */
			is_valid?: boolean | null;
			/** Phone number formatted in E.164. */
			e164_format?: string | null;
			/** International dialing code for the number, without '+'. */
			dialing_code?: string | null;
			/** Subscriber phone number (digits only). */
			number?: string | null;
			/** Area/STD code (digits only), if applicable. */
			area_code?: string | null;
		} | null;
		/** Honorific prefix for the contact's name. */
		salutation?: string | null;
		/** Tags associated with the contact. */
		tags?: Array<string> | null;
		/** Unique identifier of the contact. */
		id?: string | null;
		/** International dialing code (country calling code) for the primary phone number, without '+'. */
		phone_dialing_code?: number | null;
		/** Secondary/alternate email address for the contact. */
		secondary_email_id?: string | null;
		/** Last name of the contact. */
		last_name?: string | null;
		/** Primary phone number in a single string representation. */
		phone_number?: string | null;
		/** Created time of the contact (as returned by the API). */
		created_time?: string | null;
		/** Primary email address of the contact. */
		primary_email_id?: string | null;
		/** Display name of the contact. */
		name?: string | null;
	} | null;
};

/** Response envelope for updating a contact (visitor) by ID. */
export type ZohoSalesIQContactsUpdateContactByIDResponse200 = {
	/** Canonical URL for this API resource. */
	url?: string | null;
	/** Type of object returned by the API (e.g. 'contact'). */
	object?: string | null;
	/** Updated contact record. */
	data?: {
		/** Last modified time of the contact (as returned by the API). */
		modified_time?: string | null;
		/** Display name of the contact. */
		name?: string | null;
		/** Unique identifier of the updated contact. */
		id?: string | null;
		/** International dialing code (country calling code) for the primary phone number, without '+'. */
		phone_dialing_code?: number | null;
		/** Secondary/alternate phone number details. */
		secondary_phone?: {
			/** Whether the phone number is considered valid. */
			is_valid?: boolean | null;
			/** Phone number formatted in E.164. */
			e164_format?: string | null;
			/** International dialing code for the number, without '+'. */
			dialing_code?: string | null;
			/** Subscriber phone number (digits only). */
			number?: string | null;
			/** Area/STD code (digits only), if applicable. */
			area_code?: string | null;
		} | null;
		/** Secondary/alternate email address for the contact. */
		secondary_email_id?: string | null;
		/** Email address for the contact (may mirror primary_email_id depending on record). */
		email_id?: string | null;
		/** Primary email address of the contact. */
		primary_email_id?: string | null;
		/** Secondary phone number in a single string representation. */
		secondary_phone_number?: string | null;
		/** Primary phone number details. */
		primary_phone?: {
			/** Whether the phone number is considered valid. */
			is_valid?: boolean | null;
			/** Phone number formatted in E.164. */
			e164_format?: string | null;
			/** International dialing code for the number, without '+'. */
			dialing_code?: string | null;
			/** Subscriber phone number (digits only). */
			number?: string | null;
			/** Area/STD code (digits only), if applicable. */
			area_code?: string | null;
		} | null;
		/** First name of the contact. */
		first_name?: string | null;
		/** Honorific prefix for the contact's name. */
		salutation?: string | null;
		/** Record type/classification for this contact. */
		type?: string | null;
		/** Created time of the contact (as returned by the API). */
		created_time?: string | null;
		/** Primary phone number in a single string representation. */
		phone_number?: string | null;
		/** Tags associated with the contact. */
		tags?: Array<string> | null;
		/** Last name of the contact. */
		last_name?: string | null;
	} | null;
};

/** Response envelope containing a single saved contact view definition. */
export type ZohoSalesIQContactsViewResponse200 = {
	/** Canonical URL for this API resource. */
	url?: string | null;
	/** Type of object returned by the API (e.g. 'view'). */
	object?: string | null;
	/** View definition payload. */
	data?: {
		/** AND-ed list of rule groups used to build this view filter. */
		and_criteria?: Array<{
			/** OR-ed list of filter conditions within this rule group. */
			or_criteria?: Array<{
				/** Comparison operator for this condition (e.g. 'is', 'contains', 'greater_than'). */
				comparator?: string | null;
				/** Values to compare against. */
				values?: Array<string> | null;
				/** Field identifier to filter on. */
				field_name?: string | null;
			}> | null;
		}> | null;
		/** Display name of the view. */
		name?: string | null;
		/** View type/category. */
		type?: string | null;
		/** Field used to sort view results. */
		sort_by?: string | null;
		/** Whether this view is the default view. */
		is_default?: boolean | null;
		/** App/brand scoping information for the view. */
		app?: {
			/** Whether this view aggregates results across all apps/brands. */
			all_apps?: boolean | null;
		} | null;
		/** Unique identifier of the view. */
		id?: string | null;
	} | null;
};

/** Department object */
export type ZohoSalesIQDepartmentsDepartment = {
	/** Timestamp (in milliseconds) when the department was created */
	created_time?: string | null;
	/** URL path for the department's image/avatar */
	image_url?: string | null;
	/** Description of the department */
	description?: string | null;
	/** Email notification configurations for the department. */
	email_configurations?: {
		/** Comma-separated email addresses for missed chat notifications. */
		missedchat_recipients?: string | null;
		/** Comma-separated email addresses for CC notifications. */
		cc_recipients?: string | null;
		/** Whether IP block email notifications are enabled. */
		is_blockip_mail_enabled?: string | null;
		/** From email address for outgoing department emails. */
		from_email?: string | null;
		/** Whether the from-email address has been confirmed. */
		is_from_email_confirmed?: string | null;
		/** Whether feedback email notifications are enabled. */
		is_feedback_mail_enabled?: string | null;
		/** Comma-separated email addresses for chat transcript notifications. */
		transcript_recipients?: string | null;
		/** Comma-separated email addresses for IP block notifications. */
		blockip_recipients?: string | null;
		/** Comma-separated email addresses for feedback notifications. */
		feedback_recipients?: string | null;
		/** Whether missed chat email notifications are enabled. */
		is_missedchat_mail_enabled?: string | null;
		/** Whether transcript email notifications are enabled. */
		is_transcript_mail_enabled?: string | null;
		/** Whether CC email notifications are enabled. */
		is_cc_mail_enabled?: string | null;
	} | null;
	/** User-friendly display name of the department */
	display_name?: string | null;
	/** Operator ID of the department creator */
	created_by?: string | null;
	/** Whether the department is currently active */
	is_enabled?: string | null;
	/** Timestamp (in milliseconds) when the department was last modified */
	modified_time?: string | null;
	/** List of operator IDs assigned to this department */
	operators?: Array<string> | null;
	/** Whether the department was auto-created by the system */
	is_system_generated?: string | null;
	/** Department name */
	name?: string | null;
	/** Whether the department is publicly visible */
	is_public?: string | null;
	/** Unique department identifier */
	id?: string | null;
};

/** Response containing a single department's details */
export type ZohoSalesIQDepartmentsDepartmentDetailResponse = {
	data?: ZohoSalesIQDepartmentsDepartment | null;
	/** API endpoint path */
	url?: string | null;
	/** Response object type */
	object?: string | null;
};

/** Response containing a list of departments */
export type ZohoSalesIQDepartmentsDepartmentListResponse = {
	/** Array of department objects */
	data?: Array<ZohoSalesIQDepartmentsDepartment> | null;
	/** Cyclic Redundancy Check value for data integrity verification */
	CRC?: string | null;
	/** Server timestamp for incremental sync */
	sync_time?: string | null;
	/** API endpoint path */
	url?: string | null;
	/** Response object type */
	object?: string | null;
};

/** Response containing the presence status of a department */
export type ZohoSalesIQDepartmentsDepartmentPresenceResponse = {
	/** Department presence status data */
	data?: {
		/** List of operators and their current availability status */
		operators?: Array<{
			/** Operator's email address */
			email_id?: string | null;
			/** URL to the operator's profile image */
			image_url?: string | null;
			/** Operator's display name */
			nick_name?: string | null;
			/** Operator's unique identifier */
			id?: string | null;
			/** Operator's current status */
			status?: string | null;
		}> | null;
		/** Department's unique identifier */
		id?: string | null;
		/** Department's overall online presence status */
		status?: string | null;
	} | null;
	/** API endpoint path */
	url?: string | null;
	/** Response object type */
	object?: string | null;
};

/** Generic success response */
export type ZohoSalesIQDepartmentsSuccessResponse = {
	/** Response data */
	data?: {
		/** Operation status */
		status?: string | null;
	} | null;
	/** API endpoint path */
	url?: string | null;
	/** Response object type */
	object?: string | null;
};

/** An email template object */
export type ZohoSalesIQEmailtemplatesEmailTemplate = {
	/** Timestamp of creation */
	created_time?: string | null;
	/** The operator who created this template */
	creator?: {
		/** The image_url field */
		image_url?: string | null;
		/** Name of the resource */
		name?: string | null;
		/** Unique identifier */
		id?: string | null;
		/** The display_name field */
		display_name?: string | null;
		/** The type field */
		type?: string | null;
		/** Email address */
		email?: string | null;
	} | null;
	/** Timestamp of last modification */
	modified_time?: string | null;
	/** Visibility scope */
	visibility?: string | null;
	/** Usage statistics for the template */
	stats?: {
		/** Timestamp of when the template was last used */
		last_used_time?: string | null;
		/** Number of times the template has been sent */
		sent?: string | null;
	} | null;
	/** Subject line of the email template */
	subject?: string | null;
	/** Unique identifier of the email template */
	id?: string | null;
	/** HTML content body of the email template */
	content?: string | null;
	/** Whether the template is currently active */
	enabled?: boolean | null;
	/** Department IDs the template is associated with */
	department_ids?: Array<string> | null;
	/** The operator who last modified this template */
	last_modifier?: {
		/** The image_url field */
		image_url?: string | null;
		/** Name of the resource */
		name?: string | null;
		/** Unique identifier */
		id?: string | null;
		/** The display_name field */
		display_name?: string | null;
		/** The type field */
		type?: string | null;
		/** Email address */
		email?: string | null;
	} | null;
};

/** Response containing a single email template's details */
export type ZohoSalesIQEmailtemplatesEmailTemplateDetailResponse = {
	/** Response data */
	data?: ZohoSalesIQEmailtemplatesEmailTemplate | null;
	/** API endpoint path */
	url?: string | null;
	/** The status field */
	status?: string | null;
	/** Response object type */
	object?: string | null;
};

/** API-level permission settings for visitor data exposure. */
export type ZohoSalesIQGlobalsettingsApiPermissionsSettings = {
	/** Visitor API data permissions. */
	visitor?: {
		/** Expose basic visitor information via API. */
		visitor_info?: boolean | null;
		/** Expose visitor actions performed on the website via API. */
		actions_performed?: boolean | null;
		/** Expose visit details via API. */
		visit_info?: boolean | null;
	} | null;
};

/** Chat window behaviour and feature toggle settings. */
export type ZohoSalesIQGlobalsettingsChatWindowSettings = {
	/** Share the operator's typing status with the visitor. */
	show_typing_status?: boolean | null;
	/** Allow operators to share their screens with visitors. */
	allow_remote_access?: boolean | null;
	/** AI response evaluation settings. */
	response_evaluation?: {
		/** Response tone. */
		tone?: string | null;
		/** AI vendor. */
		vendor?: string | null;
		/** AI model identifier. */
		ai_engine_model?: string | null;
		/** Enable AI response evaluation. */
		enabled?: boolean | null;
	} | null;
	/** Visitor location widget map type settings. */
	maps?: {
		/** Google Maps API key (when type is google). */
		google_api_key?: string | null;
		/** Map provider type. */
		type?: string | null;
	} | null;
	/** Allow operators to use Zoho Assist for remote access. */
	allow_assist_remote_access?: boolean | null;
	/** Allow operators to make audio calls from the chat window. */
	allow_audio_call?: boolean | null;
	/** AI tag generation settings. */
	tag_generation?: {
		/** AI vendor. */
		vendor?: string | null;
		/** AI model identifier. */
		ai_engine_model?: string | null;
		/** Tag generation mode. */
		status?: string | null;
	} | null;
	/** Allow operators to share files with visitors. */
	allow_file_transfer?: boolean | null;
	/** AI smart suggestions engine settings. */
	smart_suggestions?: {
		/** OpenAI engine settings. */
		openai?: {
			/** OpenAI engine type. */
			engine?: string | null;
			/** OpenAI model identifier. */
			model?: string | null;
			/** Resource engine for smart suggestions. */
			resource_engine?: string | null;
		} | null;
		/** Zia engine settings. */
		zia?: {
			/** Response generation engine. */
			response_generation_engine?: string | null;
			/** AI model identifier. */
			ai_model?: string | null;
			/** Zia AI engine. */
			engine?: string | null;
			/** Response generation status. */
			response_generation_status?: string | null;
		} | null;
		/** AI vendor for smart suggestions. */
		vendor?: string | null;
	} | null;
	/** Chat transcript email delivery mode. */
	send_chat_as_mail_type?: string | null;
	/** Allow operators to share voice notes. */
	allow_voice_notes?: boolean | null;
	/** Reveal visitor reply as they type (typing preview). */
	reveal_visitor_reply?: boolean | null;
	/** Enable AI-powered smart reply suggestions. */
	smart_suggestions_enabled?: boolean | null;
	/** Channel info message settings. */
	channel_info_messages?: {
		/** Whether operators can view channel info messages. */
		status?: string | null;
	} | null;
	/** Allow operators to view company profile information. */
	profile_enrichment_enabled?: boolean | null;
	/** Restrict associates to access only their own department chats. */
	only_my_chats?: boolean | null;
	/** AI conversation summary settings. */
	conversation_summary?: {
		/** Minimum messages required for summary generation. */
		minimum_messages?: number | null;
		/** Call summary generation mode. */
		call_status?: string | null;
		/** Summary tone. */
		tone?: string | null;
		/** AI vendor for summary generation. */
		vendor?: string | null;
		/** AI model for call summary. */
		call_summary_model?: string | null;
		/** AI model identifier. */
		ai_engine_model?: string | null;
		/** AI vendor for call summary. */
		call_summary_vendor?: string | null;
		/** Modules for conversation summary. */
		modules?: Array<string> | null;
		/** Conversation summary generation mode. */
		status?: string | null;
		/** Target summary word count. */
		words_count?: number | null;
	} | null;
	/** Allow operators to share URLs with visitors. */
	allow_url_share?: boolean | null;
	/** Allow emailing visitor information. */
	allow_email_visitor_details?: boolean | null;
	/** Translation service provider. */
	translator_type?: string | null;
	/** Google translation mode. */
	google_translation_mode?: string | null;
	/** Allow SalesIQ native screen sharing. */
	allow_siq_screen_sharing?: boolean | null;
	/** Chat bar type used by operators. */
	chat_bar?: string | null;
};

/** Data privacy and GDPR compliance settings. */
export type ZohoSalesIQGlobalsettingsDataPrivacySettings = {
	/** Chat consent settings. */
	chat_privacy?: {
		/** URL to cookie policy page. */
		cookie_policy_url?: string | null;
		/** Chat consent notification type. */
		type?: string | null;
	} | null;
	/** Enable password protection for data exports. */
	password_protected?: boolean | null;
	/** Track visitors who have Do-Not-Track enabled. */
	track_dnt_enabled_visitor?: boolean | null;
	/** Enable GDPR compliance features. */
	gdpr_enabled?: boolean | null;
	/** Visitor tracking consent settings. */
	tracking_privacy?: {
		/** URL to cookie policy page. */
		cookie_policy_url?: string | null;
		/** Custom consent banner content text. */
		consent_banner_content?: string | null;
		/** Tracking consent notification type. */
		type?: string | null;
	} | null;
	/** ZUID of the approver for Zoho translation consent (EU DC only). */
	translation_consent_approver?: number | null;
	/** Mask visitor IP addresses. */
	mask_ip?: boolean | null;
	/** ZUID of the approver for Google translation consent (EU DC only). */
	gtranslation_consent_approver?: number | null;
};

/** Email notification and template settings. */
export type ZohoSalesIQGlobalsettingsEmailSettings = {
	/** Feedback email notification config. */
	feedback?: {
		/** Comma-separated list of recipient email addresses for feedback notifications. */
		email_ids?: string | null;
		/** Whether feedback email notifications are enabled. */
		enabled?: boolean | null;
	} | null;
	/** Chat transcript email config. */
	chat_transcript?: {
		/** Comma-separated list of recipient email addresses for chat transcript notifications. */
		email_ids?: string | null;
		/** Whether chat transcript email notifications are enabled. */
		enabled?: boolean | null;
	} | null;
	/** From-email configuration. */
	from_email?: {
		/** From email address. */
		email_id?: string | null;
		/** From-email address type. */
		type?: string | null;
		/** Display name for sent emails. */
		display_name?: string | null;
		/** Whether the from email address has been confirmed. */
		confirmed?: boolean | null;
	} | null;
	/** Carbon copy email config. */
	carbon_copy?: {
		/** Comma-separated list of recipient email addresses for carbon copy notifications. */
		email_ids?: string | null;
		/** Whether carbon copy email notifications are enabled. */
		enabled?: boolean | null;
	} | null;
	/** Visibility scope for email templates. */
	email_template_visibility?: string | null;
	/** Daily statistics email config. */
	daily_stats?: {
		/** Comma-separated list of recipient email addresses for daily stats notifications. */
		email_ids?: string | null;
		/** Whether daily stats email notifications are enabled. */
		enabled?: boolean | null;
	} | null;
	/** Missed chat email notification config. */
	missed_chat?: {
		/** Comma-separated list of recipient email addresses for missed chat notifications. */
		email_ids?: string | null;
		/** Whether missed chat email notifications are enabled. */
		enabled?: boolean | null;
	} | null;
	/** Weekly statistics email config. */
	weekly_stats?: {
		/** Comma-separated list of recipient email addresses for weekly stats notifications. */
		email_ids?: string | null;
		/** Whether weekly stats email notifications are enabled. */
		enabled?: boolean | null;
	} | null;
	/** IP block notification email config. */
	ip_block?: {
		/** Comma-separated list of recipient email addresses for ip block notifications. */
		email_ids?: string | null;
		/** Whether ip block email notifications are enabled. */
		enabled?: boolean | null;
	} | null;
};

/** Operator availability and concurrency settings. */
export type ZohoSalesIQGlobalsettingsOperatorAvailabilitySettings = {
	/** Maximum concurrent chats per operator (1-25 or 'unlimited'). */
	maximum_concurrent_chat?: string | null;
	/** Treat idle operators as offline. */
	treat_idle_as_offline?: boolean | null;
	/** Minutes of inactivity before marking operator as idle. */
	time_to_mark_as_idle?: string | null;
};

/** Portal configuration settings organized by category. */
export type ZohoSalesIQGlobalsettingsPortalSettings = {
	/** The data_privacy field */
	data_privacy?: ZohoSalesIQGlobalsettingsDataPrivacySettings | null;
	/** The api_permissions field */
	api_permissions?: ZohoSalesIQGlobalsettingsApiPermissionsSettings | null;
	/** The visitor_access_controls field */
	visitor_access_controls?: ZohoSalesIQGlobalsettingsVisitorAccessControlsSettings | null;
	/** The operator_availability field */
	operator_availability?: ZohoSalesIQGlobalsettingsOperatorAvailabilitySettings | null;
	/** The chat_window field */
	chat_window?: ZohoSalesIQGlobalsettingsChatWindowSettings | null;
	/** Email address */
	email?: ZohoSalesIQGlobalsettingsEmailSettings | null;
	/** The visitor_tracking field */
	visitor_tracking?: ZohoSalesIQGlobalsettingsVisitorTrackingSettings | null;
};

/** Portal settings response wrapper. */
export type ZohoSalesIQGlobalsettingsPortalSettingsResponse = {
	/** Response data */
	data?: ZohoSalesIQGlobalsettingsPortalSettings | null;
	/** API endpoint URL. */
	url?: string | null;
	/** Response object type. */
	object?: string | null;
};

/** Visitor access control settings. */
export type ZohoSalesIQGlobalsettingsVisitorAccessControlsSettings = {
	/** Whether approval is needed for visitor access. Can be null if not configured. */
	is_approval_needed?: boolean | null;
	/** Approval duration in hours. */
	approval_duration?: number | null;
};

/** Visitor tracking behaviour settings. */
export type ZohoSalesIQGlobalsettingsVisitorTrackingSettings = {
	/** Seconds of inactivity before removing visitor from the live ring. */
	visitor_inactive_time?: string | null;
	/** Exclude known bot traffic from visitor tracking. */
	exclude_bot_traffic?: boolean | null;
	/** Cookie lifetime setting (1 = session, 2 = persistent). */
	cookies_lifetime?: string | null;
};

/** Integration object representing a connected service */
export type ZohoSalesIQIntegrationsIntegration = {
	/** Integration owner details */
	owner?: {
		name?: string | null;
		id?: string | null;
		email?: string | null;
	} | null;
	/** Integration creation timestamp in milliseconds */
	created_time?: number | null;
	/** Integration-specific configuration settings */
	configuration?: Record<string, ZohoSalesIQJsonValue> | null;
	/** Human-readable integration display name */
	display_name?: string | null;
	/** CRM layout configuration (Zoho CRM) */
	layouts?: Record<string, ZohoSalesIQJsonValue> | null;
	/** Whether the integration is currently enabled */
	enabled?: boolean | null;
	/** Last modification timestamp in milliseconds */
	modified_time?: number | null;
	/** Brand-to-organization mapping configuration for the integration */
	brand_org_mapping?: Record<string, ZohoSalesIQJsonValue> | null;
	/** List of operators associated with this integration */
	operators?: Array<Record<string, ZohoSalesIQJsonValue>> | null;
	/** Details of the connected third-party account */
	connected_account?: {
		/** Name of the connected portal */
		portal_name?: string | null;
		/** CRM account connection status */
		accountstatus?: string | null;
		/** Zoho Assist organization ID */
		assistorgid?: string | null;
		/** ID of the connected portal */
		portal_id?: string | null;
		/** Zoho CRM organization ID */
		crm_orgid?: string | null;
		/** Whether the connection uses OAuth */
		is_oauth?: boolean | null;
		/** Custom domain of the connected service */
		custom_domain?: string | null;
		/** Zoho CRM organization name */
		crm_orgname?: string | null;
		/** API key for the connected account */
		key?: string | null;
		/** Key failure status */
		key_failure?: string | null;
	} | null;
	/** General configuration settings for the integration */
	general_config?: {
		/** Whether lead auto-approval is enabled */
		lead_auto_approval?: boolean | null;
		/** When to convert chats as requests */
		convert_as_request?: string | null;
		/** Whether to sync tags */
		sync_tags?: boolean | null;
		/** CRM owner for unassigned records */
		unassigned_owner?: string | null;
		/** Whether to push chat summaries */
		push_chat_summary?: boolean | null;
		/** Whether to push call logs */
		push_calllog?: boolean | null;
		/** Knowledge base sync configuration */
		sync_details?: {
			/** Whether article syncing is enabled */
			sync_article?: boolean | null;
			/** How often articles are synced */
			article_sync_frequency?: string | null;
			/** Whether knowledge base sync is enabled */
			kbstatus?: boolean | null;
		} | null;
		/** Whether to push visitor feedback */
		push_visitor_feedback?: boolean | null;
		/** When to convert attended requests */
		convert_attended_request_at?: string | null;
		/** Article access permission level */
		article_permission?: string | null;
		/** Bookings card title */
		card_title?: string | null;
		/** Whether email is private for leads */
		isemailprivate_lead?: boolean | null;
		/** Minimum lead score threshold */
		minimum_leadscore?: string | null;
		/** Whether to push call summaries */
		push_call_summary?: boolean | null;
		/** Visitor status representation in live desk */
		visitor_status_in_livedesk?: string | null;
		/** Assist user sync setting */
		assistusersync?: string | null;
		/** Status for attended requests */
		attended_request_status?: string | null;
		/** Data refresh frequency */
		refresh_frequency?: string | null;
		/** Bookings card button text */
		card_button_text?: string | null;
		/** CRM assigned owner for records */
		assigned_owner?: string | null;
		/** Bookings card description */
		card_description?: string | null;
		/** Article creation mode */
		article_mode?: string | null;
		/** Whether to attach chat transcript */
		attach_transcript?: boolean | null;
		/** Which departments are selected for the integration */
		departments_selected?: string | null;
		/** When to create follow-up tasks */
		followup_task_on?: string | null;
		/** Whether email is private for contacts */
		isemailprivate_contact?: boolean | null;
		/** Which visitors to push to CRM */
		visitors_to_be_pushed?: string | null;
		/** Integration-specific field configuration */
		fields?: Record<string, ZohoSalesIQJsonValue> | null;
		/** CRM entity type for new visitors (lead/contact) */
		add_new_visitor_as?: string | null;
		/** Visitor tracking mode in CRM */
		visitor_tracking?: string | null;
	} | null;
	/** Integration name (e.g., zohocrm, zohodesk, zohocampaigns) */
	name?: string | null;
	/** App-to-workspace mapping configuration (Zoho Bookings) */
	apps_workspace_mapping?: Record<string, ZohoSalesIQJsonValue> | null;
	/** Integration unique identifier */
	id?: (string | number) | null;
	/** List of departments associated with this integration */
	departments?: Array<{
		/** Associated Zia bot ID */
		zia_bot_id?: string | null;
		/** Associated answer bot configuration */
		answer_bot?: string | null;
		/** Department name */
		name?: string | null;
		/** Department ID */
		id?: string | null;
		/** Mapped department in the integrated service */
		mapped_integration_department?: {
			/** Department name in the integrated service */
			name?: string | null;
			/** Department ID in the integrated service */
			id?: string | null;
		} | null;
		/** Whether the department is enabled for this integration */
		enabled?: boolean | null;
		/** Department integration status */
		status?: string | null;
	}> | null;
	/** Integration-specific field configuration */
	fields?: Record<string, ZohoSalesIQJsonValue> | null;
	/** Current integration status */
	status?: string | null;
	/** Authentication status for the integration (Zoho Analytics) */
	authentication?: Record<string, ZohoSalesIQJsonValue> | null;
};

/** Response containing details of a specific integration */
export type ZohoSalesIQIntegrationsIntegrationDetailResponse = {
	data?: ZohoSalesIQIntegrationsIntegration | null;
	url?: string | null;
	object?: string | null;
};

/** Standard SalesIQ API success response */
export type ZohoSalesIQIntegrationsSuccessResponse = {
	/** Total number of results (included in list responses) */
	total?: number | null;
	/** Response data payload — can be an object or array depending on the endpoint */
	data?:
		| (
				| Record<string, ZohoSalesIQJsonValue>
				| Array<Record<string, ZohoSalesIQJsonValue>>
		  )
		| null;
	/** The API endpoint URL */
	url?: string | null;
	/** Response object type */
	object?: string | null;
};

/** Response schema for creating a new lead/visitor record. */
export type ZohoSalesIQLeadsCreateNewLeadResponse200 = {
	/** The request URL path that was called to produce this response. */
	url?: string | null;
	/** Resource type identifier for the response envelope. */
	object?: string | null;
	/** The created lead/visitor record. */
	data?: {
		/** Epoch millisecond timestamp when the record was last modified. */
		modified_time?: string | null;
		/** Deletion flag/state for the record (implementation-defined). */
		is_deleted?: string | null;
		/** Display name of the visitor. */
		name?: string | null;
		/** System-assigned unique identifier of the lead/visitor record. */
		id?: string | null;
		/** Visitor's first name, if provided. */
		first_name?: string | null;
		/** Honorific prefix for the visitor (e.g. Mr, Ms). */
		salutation?: string | null;
		/** Record type/classification for the visitor within the People module. */
		type?: string | null;
		/** Epoch millisecond timestamp when the record was created. */
		created_time?: string | null;
		/** Visitor's last name, if provided. */
		last_name?: string | null;
	} | null;
};

/** Response schema for retrieving a single lead/visitor record by ID. */
export type ZohoSalesIQLeadsGetLeadsByIDResponse200 = {
	/** The request URL path that was called to produce this response. */
	url?: string | null;
	/** Resource type identifier for the response envelope. */
	object?: string | null;
	/** The lead/visitor record. */
	data?: {
		/** List of apps/brands this visitor is associated with. */
		apps?: Array<string> | null;
		/** Epoch millisecond timestamp when the record was last modified. */
		modified_time?: string | null;
		/** Display name of the visitor. */
		name?: string | null;
		/** System-assigned unique identifier of the lead/visitor record. */
		id?: string | null;
		/** Visitor's first name, if available. */
		first_name?: string | null;
		/** Honorific prefix for the visitor (e.g. Mr, Ms). */
		salutation?: string | null;
		/** Record type/classification for the visitor within the People module. */
		type?: string | null;
		/** Epoch millisecond timestamp when the record was created. */
		created_time?: string | null;
		/** Visitor's last name, if available. */
		last_name?: string | null;
		/** Tags associated with the visitor. */
		tags?: Array<string> | null;
	} | null;
};

/** Response schema for updating an existing lead/visitor record. */
export type ZohoSalesIQLeadsUpdateLeadByIDResponse200 = {
	/** The request URL path that was called to produce this response. */
	url?: string | null;
	/** Resource type identifier for the response envelope. */
	object?: string | null;
	/** The updated lead/visitor record. */
	data?: {
		/** Epoch millisecond timestamp when the record was last modified. */
		modified_time?: string | null;
		/** Display name of the visitor. */
		name?: string | null;
		/** System-assigned unique identifier of the lead/visitor record. */
		id?: string | null;
		/** Primary phone dialing code as a number (without '+'). */
		phone_dialing_code?: number | null;
		/** Email address associated with the visitor (may be primary or derived). */
		email_id?: string | null;
		/** Primary email address of the visitor. */
		primary_email_id?: string | null;
		/** Structured primary phone number object. */
		primary_phone?: {
			/** Indicates whether the phone number passed E.164 validation. */
			is_valid?: boolean | null;
			/** Phone number in E.164 international format (e.g. +14155552671). */
			e164_format?: string | null;
			/** International dialing prefix without the leading '+'. */
			dialing_code?: string | null;
			/** Subscriber number excluding dialing and area codes. */
			number?: string | null;
			/** Regional area or city code portion of the phone number, if applicable. */
			area_code?: string | null;
		} | null;
		/** Visitor's first name. */
		first_name?: string | null;
		/** Honorific prefix for the visitor (e.g. Mr, Ms). */
		salutation?: string | null;
		/** Record type/classification for the visitor within the People module. */
		type?: string | null;
		/** Epoch millisecond timestamp when the record was created. */
		created_time?: string | null;
		/** Primary phone number in raw/original format as provided. */
		phone_number?: string | null;
		/** Tags associated with the visitor. */
		tags?: Array<string> | null;
		/** Visitor's last name. */
		last_name?: string | null;
	} | null;
};

/** Response schema for creating or updating a lead view. */
export type ZohoSalesIQLeadsViewResponse200 = {
	/** The request URL path that was called to produce this response. */
	url?: string | null;
	/** Resource type identifier for the response envelope. */
	object?: string | null;
	/** The lead view definition. */
	data?: {
		/** Array of AND-ed criteria groups defining the view filter. */
		and_criteria?: Array<{
			/** Array of OR-ed conditions within this criteria group. */
			or_criteria?: Array<{
				/** Comparison operator for this condition (e.g. is, is_not, contains). */
				comparator?: string | null;
				/** Array of values to compare against for the condition. */
				values?: Array<string> | null;
				/** Field identifier the condition applies to. */
				field_name?: string | null;
			}> | null;
		}> | null;
		/** Display name of the view. */
		name?: string | null;
		/** View type/category identifier. */
		type?: string | null;
		/** Field used to sort the view's result list. */
		sort_by?: string | null;
		/** Whether this view is the default view. */
		is_default?: boolean | null;
		/** Brand scoping information for the view. */
		app?: {
			/** Whether the view applies across all apps/brands. */
			all_apps?: boolean | null;
		} | null;
		/** System-assigned unique identifier for the view. */
		id?: string | null;
	} | null;
};

/** Configuration rules for handling chat inactivity */
export type ZohoSalesIQLinechannelChatInactivityRules = {
	/** Indicates whether inactivity reminder is enabled */
	remainder_enabled?: boolean | null;
	/** List of inactivity rules */
	rules?: Array<{
		/** Number of minutes of inactivity before triggering the action */
		delay_mins?: number | null;
		/** Message to send when the inactivity rule is triggered */
		message?: {
			/** Default message content */
			default?: Array<{
				/** Text content of the message segment */
				text?: string | null;
			}> | null;
		} | null;
		/** Action to perform when the inactivity rule is triggered */
		action?: string | null;
	}> | null;
};

/** Full Line channel configuration associated with an app */
export type ZohoSalesIQLinechannelLineChannelData = {
	/** Timestamp indicating when the Line channel was last modified */
	modified_time?: string | null;
	/** List of department IDs associated with this Line channel */
	associated_departments?: Array<string> | null;
	/** Duration in seconds after which a missed chat is automatically closed */
	missed_chat_closure_time?: string | null;
	/** Specific details of the connected Line channel account */
	channel_details?: {
		/** Response mode configured for the Line channel */
		response_mode?: string | null;
		/** Display name of the connected Line channel account */
		line_name?: string | null;
		/** Unique Line account identifier */
		line_id?: string | null;
		/** Bot ID associated with the Line channel */
		bot_id?: string | null;
		/** Indicates whether the webhook URL is currently active */
		is_webhookurl_active?: boolean | null;
		/** Line channel secret key */
		line_secret?: string | null;
	} | null;
	/** App to which this Line channel belongs */
	app?: {
		/** Name of the app */
		name?: string | null;
		/** Unique identifier of the app */
		id?: string | null;
	} | null;
	/** User who created the Line channel entry */
	creator?: {
		/** Name of the creator */
		name?: string | null;
		/** Unique identifier of the creator */
		id?: string | null;
	} | null;
	/** User who last modified the Line channel entry */
	modifier?: {
		/** Name of the modifier */
		name?: string | null;
		/** Unique identifier of the modifier */
		id?: string | null;
	} | null;
	chat_inactivity_rules?: ZohoSalesIQLinechannelChatInactivityRules | null;
	/** List of components enabled for this Line channel */
	components?: Array<string> | null;
	/** Indicates whether the Line channel is enabled */
	enabled?: boolean | null;
	/** Timestamp indicating when the Line channel was originally created */
	created_time?: string | null;
};

/** Operator (agent) object representing a SalesIQ team member */
export type ZohoSalesIQOperatorsOperator = {
	/** Email address of the operator */
	email_id?: string | null;
	/** List of access level permissions (e.g., chat, tracking) */
	access_levels?: Array<string> | null;
	/** Human-readable availability status message (e.g., Available, Busy) */
	status_message?: string | null;
	/** Country of the operator */
	country?: string | null;
	/** Operator's role in the portal */
	role?: string | null;
	/** Numeric code for the status */
	status_code?: string | null;
	/** Timestamp of the operator's last login */
	last_login_time?: string | null;
	/** City of the operator */
	city?: string | null;
	/** Operator's date of birth */
	date_of_birth?: string | null;
	/** About me / bio of the operator */
	description?: string | null;
	/** Preferred language code (e.g., en, fr, de) */
	language?: string | null;
	/** Operator availability status details */
	availability?: {
		/** Numeric status code */
		status_code?: string | null;
		/** Human-readable status text */
		status?: string | null;
	} | null;
	/** Locale setting for the operator */
	locale?: string | null;
	/** Type of operator account */
	type?: string | null;
	/** Notification preferences for the operator */
	notify?: {
		/** Whether to notify on return visits */
		return_visit?: string | null;
		/** Whether to notify on new visits */
		new_visit?: string | null;
	} | null;
	/** Whether the operator is currently active */
	is_enabled?: string | null;
	/** Timestamp when the operator was last seen online */
	lastseen_time?: string | null;
	/** Timestamp (in milliseconds) when the operator was last modified */
	modified_time?: string | null;
	/** Whether the operator has been soft-is_deleted */
	is_deleted?: string | null;
	/** Operator permission flags */
	permissions?: {
		/** Whether remote access is enabled */
		remote_access?: boolean | null;
	} | null;
	/** Street address of the operator */
	street?: string | null;
	/** Unique operator identifier */
	id?: string | null;
	/** List of department IDs the operator is assigned to */
	departments?: Array<string> | null;
	/** State/province of the operator */
	state?: string | null;
	/** First name of the operator */
	first_name?: string | null;
	/** Whether chat is enabled for this operator */
	is_chat_enabled?: string | null;
	/** Timestamp (in milliseconds) when the operator was created */
	created_time?: string | null;
	/** Postal/PIN code of the operator */
	pincode?: string | null;
	/** Maximum number of concurrent chats the operator can handle. Can be a number (1-25) or 'unlimited' or 'none'. */
	maximum_concurrent_chat?: string | null;
	/** Operator's address information */
	address?: {
		/** The country field */
		country?: string | null;
		/** The city field */
		city?: string | null;
		/** The street field */
		street?: string | null;
		/** The pin_code field */
		pin_code?: string | null;
		/** The state field */
		state?: string | null;
	} | null;
	/** URL path for the operator's profile photo */
	image_url?: string | null;
	/** Whether the operator has is_confirmed their account */
	is_confirmed?: string | null;
	/** Whether this operator is the portal is_owner */
	is_owner?: string | null;
	/** Mobile phone number */
	mobile?: string | null;
	/** Last name of the operator */
	last_name?: string | null;
	/** Operator's timezone (e.g., Asia/Kolkata, America/New_York) */
	time_zone?: string | null;
	/** Zoho User ID associated with this operator */
	zuid?: string | null;
	/** Whether voice/video calling is enabled for this operator */
	call_enabled?: boolean | null;
	/** Work phone number */
	phone?: string | null;
	/** Display name / nickname of the operator */
	nick_name?: string | null;
	/** Salutation prefix (e.g., Mr, Ms, Dr, none) */
	salutation?: string | null;
	/** WebSocket Messaging Service identifier for the operator */
	wms_id?: string | null;
	/** Current availability status */
	status?: string | null;
	/** Social media profile links */
	social_media?: {
		/** The twitter field */
		twitter?: string | null;
		/** The facebook field */
		facebook?: string | null;
		/** The google_plus field */
		google_plus?: string | null;
	} | null;
};

/** Response from creating operator(s) */
export type ZohoSalesIQOperatorsOperatorCreateResponse = {
	/** Response data */
	data?: {
		/** List of operators that failed to create */
		failed_users?: Array<{
			/** The email_id field */
			email_id?: string | null;
			/** Error details object */
			error?: {
				/** The code field */
				code?: number | null;
				/** The message field */
				message?: string | null;
			} | null;
		}> | null;
		/** List of successfully created operators */
		success_users?: Array<ZohoSalesIQOperatorsOperator> | null;
	} | null;
	/** API endpoint path */
	url?: string | null;
	/** Response object type */
	object?: string | null;
};

/** Response containing a single operator's details */
export type ZohoSalesIQOperatorsOperatorDetailResponse = {
	/** Response data */
	data?: ZohoSalesIQOperatorsOperator | null;
	/** API endpoint path */
	url?: string | null;
	/** Response object type */
	object?: string | null;
};

/** Response containing a list of operators */
export type ZohoSalesIQOperatorsOperatorListResponse = {
	/** Array of operator objects */
	data?: Array<ZohoSalesIQOperatorsOperator> | null;
	/** Server timestamp for incremental sync */
	sync_time?: string | null;
	/** API endpoint path */
	url?: string | null;
	/** Response object type */
	object?: string | null;
};

/** Response containing the operator's availability status */
export type ZohoSalesIQOperatorsOperatorStatusResponse = {
	/** Response data */
	data?: {
		/** Numeric status code (1=Available, 2=Busy, 3=Away, etc.) */
		status_code?: string | null;
		/** Current availability status of the operator */
		status?: string | null;
	} | null;
	/** API endpoint path */
	url?: string | null;
	/** Response object type */
	object?: string | null;
};

/** Generic success response */
export type ZohoSalesIQOperatorsSuccessResponse = {
	/** Response data */
	data?: {
		/** Operation status */
		status?: string | null;
	} | null;
	/** API endpoint path */
	url?: string | null;
	/** Response object type */
	object?: string | null;
};

/** One saved version (draft or published) of a handler configuration. Scripts plugs carry `script`; Webhook plugs carry `url`, `version`, and `headers`. */
export type ZohoSalesIQPlugsExecutorHandlerVersion = {
	/** Last modification time in epoch milliseconds. */
	modified_time?: string | null;
	modifier?: ZohoSalesIQPlugsUserEntity | null;
	/** The Deluge source of the handler (Scripts plugs). Omitted in list responses. Deluge language reference: https://www.zoho.com/deluge/help/ */
	script?: string | null;
	/** The webhook endpoint URL (Webhook plugs). */
	url?: string | null;
	/** Webhook payload version (Webhook plugs). */
	version?: string | null;
	/** HTTP headers sent with webhook invocations, keyed by header name (Webhook plugs). */
	headers?: Record<string, string> | null;
	objects?: ZohoSalesIQPlugsObjectDefinitions | null;
};

/** Per-handler save errors. Present only when a handler failed to save during a create or executors update. Keyed by handler name. */
export type ZohoSalesIQPlugsHandlerError = Record<
	string,
	{
		/** Error code - `1` script save error, `2` webhook URL validation failure, `3` Microsoft authentication error, `4` Watson authentication error. */
		code?: string | null;
		/** Human-readable error message. */
		message?: string | null;
		/** Additional error log, when available. */
		log?: string | null;
	}
>;

/** The declared input and output contract of a handler. Field names may contain only letters. */
export type ZohoSalesIQPlugsObjectDefinitions = {
	/** Last modification time of the definitions in epoch milliseconds. */
	modified_time?: string | null;
	modifier?: ZohoSalesIQPlugsUserEntity | null;
	/** Input field declarations, grouped by object name. */
	input_objects?: {
		/** Session inputs handed to the handler on execution, keyed by field name. */
		session?: Record<string, ZohoSalesIQPlugsObjectFieldDefinition> | null;
	} | null;
	/** Output field declarations, keyed by field name. The execution result is validated against these fields. */
	output_object?: Record<string, ZohoSalesIQPlugsObjectFieldDefinition> | null;
	/** Number of dynamic input fields allowed in addition to the declared ones; 0 when none are allowed. */
	dynamic_input_fields?: number | null;
	/** Number of dynamic output fields allowed in addition to the declared ones; 0 when none are allowed. */
	dynamic_output_fields?: number | null;
};

/** Declaration of one input / output field. */
export type ZohoSalesIQPlugsObjectFieldDefinition = {
	/** Data type of the field. */
	type?: string | null;
};

/** A SalesIQ plug configuration. */
export type ZohoSalesIQPlugsPlug = {
	/** Numeric ID of the plug. */
	id?: string | null;
	/** Name of the plug. */
	name?: string | null;
	/** Description of the plug. Omitted for system plugs. */
	description?: string | null;
	/** Enabled state of the plug. */
	status?: string | null;
	/** Where the plug came from. */
	source?: string | null;
	/** The plug's selected connector. `-` is returned when no connector has been selected yet. */
	connector?: string | null;
	/** Whether the plug's latest configuration is published. */
	published?: boolean | null;
	/** Key of the plug's display image; empty when no image is set. Omitted for system plugs. */
	image_key?: string | null;
	/** Creation time in epoch milliseconds. Omitted for system plugs. */
	created_time?: string | null;
	/** Last modification time in epoch milliseconds. Omitted for system plugs. */
	modified_time?: string | null;
	/** Last execution time in epoch milliseconds; `0` when never executed. Omitted for system plugs. */
	last_execution_time?: string | null;
	creator?: ZohoSalesIQPlugsUserEntity | null;
	modifier?: ZohoSalesIQPlugsUserEntity | null;
	/** Version counters of the plug's configuration. */
	versions?: {
		/** Last published version number. */
		last_published?: string | null;
		/** Last drafted version number. */
		last_drafted?: string | null;
	} | null;
	/** Entities on which the plug can be used. */
	entities?: Array<string> | null;
	executors?: ZohoSalesIQPlugsPlugExecutors | null;
	error?: ZohoSalesIQPlugsHandlerError | null;
};

/** Response payload for `GET /plugs/{plug_id}`, `POST /plugs`, and `PUT /plugs/{plug_id}`. */
export type ZohoSalesIQPlugsPlugDetailResponse = {
	/** API endpoint path that produced this response. */
	url?: string | null;
	/** Top-level response object type. */
	object?: string | null;
	data?: ZohoSalesIQPlugsPlug | null;
	/** Server time of the response in epoch milliseconds. */
	sync_time?: string | null;
};

/** Response payload for `POST /plugs/{plug_id}/executionkey`. */
export type ZohoSalesIQPlugsPlugExecutionKeyResponse = {
	/** API endpoint path that produced this response. */
	url?: string | null;
	/** Top-level response object type. */
	object?: string | null;
	/** The generated execution key. */
	data?: {
		/** One-time execution key in the format `plug-<uuid>`. */
		execution_key?: string | null;
	} | null;
	/** Server time of the response in epoch milliseconds. */
	sync_time?: string | null;
};

/** Handler configuration of the plug's selected connector, with draft and published versions. */
export type ZohoSalesIQPlugsPlugExecutors = {
	/** Handler configurations keyed by handler name. */
	handlers?: {
		/** The Deluge execution handler (Scripts plugs). */
		execution?: {
			draft?: ZohoSalesIQPlugsExecutorHandlerVersion | null;
			published?: ZohoSalesIQPlugsExecutorHandlerVersion | null;
		} | null;
		/** The webhook handler (Webhook plugs). */
		webhook?: {
			draft?: ZohoSalesIQPlugsExecutorHandlerVersion | null;
			published?: ZohoSalesIQPlugsExecutorHandlerVersion | null;
		} | null;
	} | null;
	/** Names of the handlers whose draft is newer than the published version (or that were never published). */
	drafted_handlers?: Array<string> | null;
	/** Version counters of the plug's configuration. */
	versions?: {
		/** Last published version number. */
		last_published?: string | null;
		/** Last drafted version number. */
		last_drafted?: string | null;
	} | null;
	/** Whether webhook invocations are signed (Webhook plugs only). */
	secured?: boolean | null;
	/** Webhook signing keys (Webhook plugs only). */
	public_keys?: Array<ZohoSalesIQPlugsWebhookPublicKey> | null;
	error?: ZohoSalesIQPlugsHandlerError | null;
};

/** Response payload for the executors endpoints and webhook key generation. */
export type ZohoSalesIQPlugsPlugExecutorsResponse = {
	/** API endpoint path that produced this response. */
	url?: string | null;
	/** Top-level response object type - `plug` on `GET /executors`, `executors` on `POST /executors` and `POST /keys`. */
	object?: string | null;
	data?: ZohoSalesIQPlugsPlugExecutors | null;
	/** Server time of the response in epoch milliseconds. */
	sync_time?: string | null;
};

/** A portal user reference (creator / modifier). */
export type ZohoSalesIQPlugsUserEntity = {
	/** Numeric ID of the user. */
	id?: string | null;
	/** Display name of the user. */
	display_name?: string | null;
	/** Kind of user. */
	type?: string | null;
	/** Path to the user's display image. */
	image_url?: string | null;
	/** Email address of the user. Omitted for bots. */
	email?: string | null;
};

/** A webhook signing key of a Webhook plug. */
export type ZohoSalesIQPlugsWebhookPublicKey = {
	/** Numeric ID of the key (its creation time in epoch milliseconds). */
	id?: string | null;
	/** Key creation time in epoch milliseconds. */
	created_time?: string | null;
	creator?: ZohoSalesIQPlugsUserEntity | null;
	/** Base64-encoded public key material. */
	public_key?: string | null;
};

/** Portal object representing a SalesIQ workspace/project */
export type ZohoSalesIQPortalsPortal = {
	/** Portal owner details */
	owner?: {
		/** Email address of the portal owner */
		email_id?: string | null;
		/** Operator ID of the portal owner */
		operator_id?: string | null;
		/** Display name of the owner */
		name?: string | null;
		/** Zoho User ID of the owner */
		zuid?: string | null;
	} | null;
	/** Portal contact email address */
	email_id?: string | null;
	/** Country */
	country?: string | null;
	/** Timestamp (in milliseconds) when the portal was created */
	created_time?: string | null;
	/** Company website URL */
	website?: string | null;
	/** Full address */
	address?: string | null;
	/** City */
	city?: string | null;
	/** URL of the portal icon */
	icon?: string | null;
	/** Portal contact mobile number */
	mobile?: string | null;
	/** Portal description */
	description?: string | null;
	/** Portal default language code (e.g., en, fr, de) */
	language?: string | null;
	/** Portal timezone (e.g., Asia/Calcutta, America/New_York) */
	time_zone?: string | null;
	/** Portal contact phone number */
	phone?: string | null;
	/** Street address */
	street?: string | null;
	/** Company name associated with the portal */
	company_name?: string | null;
	/** Portal name */
	name?: string | null;
	/** URL of the portal logo image */
	logo?: string | null;
	/** Unique portal identifier */
	id?: string | null;
	/** State / province */
	state?: string | null;
	/** Unique screen name (URL-friendly identifier) */
	screenname?: string | null;
	/** Fax number */
	fax?: string | null;
};

/** Response containing a single portal's details */
export type ZohoSalesIQPortalsPortalDetailResponse = {
	data?: ZohoSalesIQPortalsPortal | null;
	/** API endpoint path */
	url?: string | null;
	/** Response object type */
	object?: string | null;
};

/** Response containing a list of portals */
export type ZohoSalesIQPortalsPortalListResponse = {
	/** Array of portal objects */
	data?: Array<ZohoSalesIQPortalsPortal> | null;
	/** API endpoint path */
	url?: string | null;
	/** Response object type */
	object?: string | null;
};

/** Generic success response */
export type ZohoSalesIQPortalsSuccessResponse = {
	data?: {
		/** Operation status */
		status?: string | null;
	} | null;
	/** API endpoint path */
	url?: string | null;
	/** Response object type */
	object?: string | null;
};

/** Comment object */
export type ZohoSalesIQSpammersComment = {
	/** Comment creation timestamp */
	created_time?: string | null;
	/** Comment text content */
	text?: string | null;
	/** Unique comment ID */
	comment_id?: string | null;
	created_by?: ZohoSalesIQSpammersOperatorInfo | null;
};

/** Operator/user information */
export type ZohoSalesIQSpammersOperatorInfo = {
	/** Profile image URL of the operator */
	image_url?: string | null;
	/** Operator ID */
	id?: string | null;
	/** Operator display name */
	display_name?: string | null;
	/** Entity type */
	type?: string | null;
	/** Operator email address */
	email?: string | null;
};

/** Spammer entry object */
export type ZohoSalesIQSpammersSpammer = {
	identifier?: ZohoSalesIQSpammersSpammerIdentifier | null;
	/** Last modified timestamp (epoch milliseconds) */
	modified_time?: string | null;
	/** Timestamp when the visitor was blocked (epoch milliseconds) */
	blocked_time?: string | null;
	blocked_by?: ZohoSalesIQSpammersOperatorInfo | null;
	/** Total number of comments on this entry */
	comments_count?: number | null;
	modified_by?: ZohoSalesIQSpammersOperatorInfo | null;
	/** Unique identifier of the spammer entry */
	id?: string | null;
	/** Current status of the spammer */
	status?: string | null;
	/** Absolute block expiry timestamp (epoch ms). -1 means permanent. Derived server-side from the request's block_duration (in days). */
	expiry_time?: string | null;
	/** True when the entry has been soft-deleted (still queryable by id via Get-Spammer). Absent or false for live entries. */
	deleted?: boolean | null;
	/** Timestamp (epoch ms) when the entry was soft-deleted. Present only when `deleted` is true. */
	deleted_time?: string | null;
};

/** Information about the blocked visitor */
export type ZohoSalesIQSpammersSpammerIdentifier = {
	/** Visitor's email address */
	email_id?: string | null;
	/** Visitor's custom unique ID */
	custom_id?: string | null;
	/** Module type of the identifier */
	module?: string | null;
	/** Visitor's phone number */
	phone_number?: string | null;
	/** People/Visitor ID */
	id?: string | null;
};

export type ZohoSalesIQSpammersSpammerResponse = {
	data?: ZohoSalesIQSpammersSpammer | null;
};

/** Response envelope containing a single user (visitor) record. */
export type ZohoSalesIQUsersGetUsersByIDResponse200 = {
	/** Canonical URL for this API resource. */
	url?: string | null;
	/** Type of object returned by the API (e.g. 'user'). */
	object?: string | null;
	/** User record payload. */
	data?: {
		/** List of brands/apps associated with this user. */
		apps?: Array<string> | null;
		/** Last modified time of the user (as returned by the API). */
		modified_time?: string | null;
		/** Display name of the user. */
		name?: string | null;
		/** Unique identifier of the user. */
		id?: string | null;
		/** International dialing code (country calling code) for the primary phone number, without '+'. */
		phone_dialing_code?: number | null;
		/** Email address for the user (may mirror primary_email_id depending on record). */
		email_id?: string | null;
		/** Primary email address of the user. */
		primary_email_id?: string | null;
		/** Channels through which this user can be reached or is associated with. */
		channels?: Array<{
			/** Channel identifier (e.g. website, whatsapp, instagram). */
			channel?: string | null;
			/** Display name for the channel identity, if applicable. */
			name?: string | null;
		}> | null;
		/** Primary phone number details. */
		primary_phone?: {
			/** Whether the phone number is considered valid. */
			is_valid?: boolean | null;
			/** Phone number formatted in E.164. */
			e164_format?: string | null;
			/** International dialing code for the number, without '+'. */
			dialing_code?: string | null;
			/** Subscriber phone number (digits only). */
			number?: string | null;
			/** Area/STD code (digits only), if applicable. */
			area_code?: string | null;
		} | null;
		/** List of verified fields for the user. */
		verified_fields?: Array<{
			/** Field name that was verified (e.g. email, phone). */
			field?: string | null;
			/** Type of authentication/verification used (implementation-defined). */
			authentication_type?: string | null;
		}> | null;
		/** Record type/classification for this user (e.g. 'user'). */
		type?: string | null;
		/** Created time of the user (as returned by the API). */
		created_time?: string | null;
		/** Primary phone number in a single string representation. */
		phone_number?: string | null;
		/** Last name of the user. */
		last_name?: string | null;
		/** Tags associated with the user. */
		tags?: Array<string> | null;
	} | null;
};

/** Response envelope for updating a user (visitor) by ID. */
export type ZohoSalesIQUsersUpdateUserByIDResponse200 = {
	/** Canonical URL for this API resource. */
	url?: string | null;
	/** Type of object returned by the API (e.g. 'user'). */
	object?: string | null;
	/** Updated user record. */
	data?: {
		/** Channels through which this user can be reached or is associated with. */
		channels?: Array<{
			/** Channel identifier (e.g. website, whatsapp, instagram). */
			channel?: string | null;
			/** Display name for the channel identity, if applicable. */
			name?: string | null;
		}> | null;
		/** First name of the user. */
		first_name?: string | null;
		/** Secondary/alternate phone number details. */
		secondary_phone?: {
			/** Whether the phone number is considered valid. */
			is_valid?: boolean | null;
			/** Phone number formatted in E.164. */
			e164_format?: string | null;
			/** International dialing code for the number, without '+'. */
			dialing_code?: string | null;
			/** Subscriber phone number (digits only). */
			number?: string | null;
			/** Area/STD code (digits only), if applicable. */
			area_code?: string | null;
		} | null;
		/** Secondary phone number in a single string representation. */
		secondary_phone_number?: string | null;
		/** Record type/classification for this user (e.g. 'user'). */
		type?: string | null;
		/** Email address for the user (may mirror primary_email_id depending on record). */
		email_id?: string | null;
		/** Last modified time of the user (as returned by the API). */
		modified_time?: string | null;
		/** Primary phone number details. */
		primary_phone?: {
			/** Whether the phone number is considered valid. */
			is_valid?: boolean | null;
			/** Phone number formatted in E.164. */
			e164_format?: string | null;
			/** International dialing code for the number, without '+'. */
			dialing_code?: string | null;
			/** Subscriber phone number (digits only). */
			number?: string | null;
			/** Area/STD code (digits only), if applicable. */
			area_code?: string | null;
		} | null;
		/** Honorific prefix for the user's name. */
		salutation?: string | null;
		/** List of verified fields for the user. */
		verified_fields?: Array<{
			/** Field name that was verified (e.g. email, phone). */
			field?: string | null;
			/** Type of authentication/verification used (implementation-defined). */
			authentication_type?: string | null;
		}> | null;
		/** Tags associated with the user. */
		tags?: Array<string> | null;
		/** Unique identifier of the updated user. */
		id?: string | null;
		/** International dialing code (country calling code) for the primary phone number, without '+'. */
		phone_dialing_code?: number | null;
		/** Secondary/alternate email address for the user. */
		secondary_email_id?: string | null;
		/** Last name of the user. */
		last_name?: string | null;
		/** Primary phone number in a single string representation. */
		phone_number?: string | null;
		/** Created time of the user (as returned by the API). */
		created_time?: string | null;
		/** Primary email address of the user. */
		primary_email_id?: string | null;
		/** Display name of the user. */
		name?: string | null;
	} | null;
};

/** Response envelope containing a single saved user view definition. */
export type ZohoSalesIQUsersViewResponse200 = {
	/** Canonical URL for this API resource. */
	url?: string | null;
	/** Type of object returned by the API (e.g. 'view'). */
	object?: string | null;
	/** View definition payload. */
	data?: {
		/** AND-ed list of rule groups used to build this view filter. */
		and_criteria?: Array<{
			/** OR-ed list of filter conditions within this rule group. */
			or_criteria?: Array<{
				/** Comparison operator for this condition (e.g. 'is', 'contains', 'greater_than'). */
				comparator?: string | null;
				/** Values to compare against. */
				values?: Array<string> | null;
				/** Field identifier to filter on. */
				field_name?: string | null;
			}> | null;
		}> | null;
		/** Display name of the view. */
		name?: string | null;
		/** View type/category. */
		type?: string | null;
		/** Field used to sort view results. */
		sort_by?: string | null;
		/** Whether this view is the default view. */
		is_default?: boolean | null;
		/** App/brand scoping information for the view. */
		app?: {
			/** Whether this view aggregates results across all apps/brands. */
			all_apps?: boolean | null;
		} | null;
		/** Unique identifier of the view. */
		id?: string | null;
	} | null;
};

/** Configuration rules for handling chat inactivity */
export type ZohoSalesIQWhatsappchannelChatInactivityRules = {
	/** Indicates whether inactivity reminder is enabled */
	remainder_enabled?: boolean | null;
	/** List of inactivity rules */
	rules?: Array<{
		/** Action to perform */
		action?: string | null;
		/** Message to send */
		message?: {
			/** Default message content */
			default?: Array<{
				/** Message text */
				text?: string | null;
			}> | null;
		} | null;
		/** Minutes of inactivity before triggering the action */
		delay_mins?: number | null;
	}> | null;
};

/** Full WhatsApp channel configuration */
export type ZohoSalesIQWhatsappchannelWhatsappChannelData = {
	/** App details */
	app?: {
		/** App name */
		name?: string | null;
		/** App ID */
		id?: string | null;
	} | null;
	/** Creation timestamp */
	created_time?: string | null;
	/** Creator details */
	creator?: {
		/** Name */
		name?: string | null;
		/** ID */
		id?: string | null;
	} | null;
	/** Enabled components */
	components?: Array<string> | null;
	/** Last modification timestamp */
	modified_time?: string | null;
	chat_inactivity_rules?: ZohoSalesIQWhatsappchannelChatInactivityRules | null;
	/** Modifier details */
	modifier?: {
		/** Name */
		name?: string | null;
		/** ID */
		id?: string | null;
	} | null;
	/** Connected phone number */
	phone_number?: string | null;
	/** Associated department IDs */
	associated_departments?: Array<string> | null;
	/** Seconds after which missed chat closes */
	missed_chat_closure_time?: string | null;
	/** Whether channel is enabled */
	enabled?: boolean | null;
	/** WhatsApp Business Account ID */
	waba_id?: string | null;
};

/** Full bot configuration. */
export type ZohoSalesIQZobotBot = {
	/** Bot ID. */
	id?: string | null;
	/** Bot name. */
	name?: string | null;
	/** Bot description. */
	description?: string | null;
	/** Whether the bot is enabled. */
	enabled?: boolean | null;
	/** Whether the bot is published live. */
	published?: boolean | null;
	/** Whether the bot has been soft-deleted. */
	deleted?: boolean | null;
	/** How the bot was created (e.g. `developed`). */
	source_type?: string | null;
	/** Default language ID for the bot. */
	default_language?: string | null;
	/** Bitmask of supported language IDs. */
	supported_languages?: string | null;
	/** Embed (brand) ID. */
	app_id?: string | null;
	/** Department IDs the bot is mapped to. */
	department_ids?: Array<string> | null;
	/** Whether the bot serves all departments. */
	all_departments?: boolean | null;
	/** Bot avatar URL. */
	image_url?: string | null;
	/** Bot avatar file key. */
	image_fkey?: string | null;
	/** Bitmask of permissions granted on this bot. */
	permissions?: string | null;
	/** Epoch milliseconds when the bot was created. */
	created_time?: string | null;
	/** Epoch milliseconds when the bot was last modified. */
	modified_time?: string | null;
	/** User who created the bot. */
	creator?: {
		/** Creator name. */
		name?: string | null;
		/** Creator user ID. */
		id?: string | null;
	} | null;
	/** User who last modified the bot. */
	modifier?: {
		/** Modifier name. */
		name?: string | null;
		/** Modifier user ID. */
		id?: string | null;
	} | null;
	/** Bot connector / family details. */
	connector?: {
		/** Connector owner. */
		owner?: {
			/** Owner email. */
			email_id?: string | null;
			/** Owner name. */
			name?: string | null;
			/** Owner user ID. */
			id?: string | null;
		} | null;
		/** Connector status (e.g. `enabled`, `disabled`). */
		status?: string | null;
		/** Connector type. `dre` is a Scripts bot (Deluge Runtime Engine); `webhook` is a Webhook bot. */
		type?: string | null;
		/** Connector email identifier (only set for vendor-account-based connectors like Dialogflow). */
		email_id?: string | null;
	} | null;
	/** Bot usage statistics. */
	stats?: {
		/** Epoch millis of the last conversation handled by the bot. */
		last_used_time_in_millis?: string | null;
		/** Total number of chats handled. */
		number_of_chats?: string | null;
		/** Number of chats resolved by the bot. */
		number_of_resolved_chats?: string | null;
		/** Number of chats missed. */
		number_of_missed_chats?: string | null;
		/** Number of chats transferred to an operator. */
		number_of_transfered_chats?: string | null;
		/** Total chat duration across all conversations, in milliseconds. */
		total_chat_duration_in_millis?: string | null;
	} | null;
	/** Whether visitors can hand off to a human operator. */
	handoff_enabled?: boolean | null;
	/** Whether handoff is gated by business hours. */
	handoff_to_follow_businesshour?: boolean | null;
	/** Language-keyed map of handoff prompt / acknowledgement strings. */
	handoff_configs?: ZohoSalesIQZobotHandoffConfig | null;
	/** Working-hour windows during which the bot is active. */
	working_hours?: Array<string> | null;
	/** Events that trigger the bot. */
	trigger_events?: Array<ZohoSalesIQZobotTriggeringEvent> | null;
	/** Object form of the trigger-event configuration (legacy single-event shape). */
	triggering_events?: ZohoSalesIQZobotTriggeringEvent | null;
	/** Message delay in seconds (typically 0, 2, or 3). */
	typing_delay?: number | null;
	/** Configuration for the handler invoked when a visitor sends a message. Present only when `connector.type == "dre"` (Scripts bots). */
	message_handler?: ZohoSalesIQZobotMessageHandler | null;
	/** Configuration for the handler invoked the first time the bot engages a visitor. Present only when `connector.type == "dre"` (Scripts bots). */
	trigger_handler?: ZohoSalesIQZobotTriggerHandler | null;
	/** Configuration for handler responses when downstream actions fail. Present only when `connector.type == "dre"` (Scripts bots). */
	failure_handler?: ZohoSalesIQZobotFailureHandler | null;
	/** Saved audience presets (key `0` and `1`). */
	audience_sets?: Record<string, ZohoSalesIQJsonValue> | null;
	/** Selected audience preset ID. */
	selected_audience_set?: string | null;
	/** Chat inactivity rule configuration. */
	chat_inactivity_rules?: Record<string, ZohoSalesIQJsonValue> | null;
	/** Custom info message configuration. */
	custom_info_messages?: Record<string, ZohoSalesIQJsonValue> | null;
	/** Webhook handler block. Present only when `connector.type == "webhook"`. */
	webhook?: ZohoSalesIQZobotOperationHandler | null;
	/** List of handler types whose draft script differs from the currently published one. Each entry is the canonical handler key (e.g. `message_handler`, `trigger_handler`). Returned only for Scripts (DRE) bots. */
	drafted_handlers?: Array<string> | null;
};

/** Response payload for `GET /bots/{bot_id}`, `POST /bots`, `PUT /bots/{bot_id}`, and `PUT /bots/{bot_id}/handlers`. */
export type ZohoSalesIQZobotBotDetailResponse = {
	/** API endpoint path. */
	url?: string | null;
	/** Response object type. */
	object?: string | null;
	/** Full bot configuration. */
	data?: ZohoSalesIQZobotBot | null;
};

/** Context of a logged conversation thread. All values are strings. `language`, `landing_page`, `channel`, `email`, `phone`, `country`, `people_id`, `people_type`, `bot_version`, and `app_name` are returned as empty strings when unresolved; `thread_number`, `bot_id`, and `bot_name` are omitted when… */
export type ZohoSalesIQZobotBotExecutionLogConversationDetails = {
	/** Numeric ID of the conversation. */
	conversation_id?: string | null;
	/** 1-based ordinal of the thread within its conversation. Present only when resolvable. */
	thread_number?: string | null;
	/** Numeric ID of the brand the conversation belongs to. */
	app_id?: string | null;
	/** Name of the brand. */
	app_name?: string | null;
	/** Numeric visit ID of the conversation. */
	visit_id?: string | null;
	/** Chat pickup time in epoch milliseconds. */
	created_time?: string | null;
	/** Total chat duration in milliseconds. */
	chat_duration?: string | null;
	/** Duration the bot attended the chat, in milliseconds - up to the operator handoff, or the full duration if never transferred. */
	bot_chat_duration?: string | null;
	/** Conversation language code. */
	language?: string | null;
	/** Page the visitor was on when the conversation started. */
	landing_page?: string | null;
	/** Channel the conversation arrived on - for example `website`, `ios`, `android`, `telegram`, `facebookmessenger`, `whatsapp`, `instagram`, `line`, `wechat`. */
	channel?: string | null;
	/** Visitor email address, when known. */
	email?: string | null;
	/** Visitor phone number, when known. */
	phone?: string | null;
	/** Visitor country display name, when resolvable; empty or `**` when unknown. */
	country?: string | null;
	/** Numeric ID of the visitor's people record, when known. */
	people_id?: string | null;
	/** Type of the visitor's people record, when known. */
	people_type?: string | null;
	/** Numeric ID of the attending bot. Present only for codeless-flow bots. */
	bot_id?: string | null;
	/** Name of the attending bot. Present only for codeless-flow bots. */
	bot_name?: string | null;
	/** Flow version of the bot at execution time (codeless-flow bots). */
	bot_version?: string | null;
};

/** Response payload for the execution log details endpoints (live and preview). */
export type ZohoSalesIQZobotBotExecutionLogDataResponse = {
	/** API endpoint path that produced this response. */
	url?: string | null;
	/** Top-level response object type. */
	object?: string | null;
	data?: ZohoSalesIQZobotBotExecutionLogFileData | null;
	/** Server time of the response in epoch milliseconds. */
	sync_time?: string | null;
};

/** Response payload for `GET /botexecutionlogs/{conversation_id}/threads/{thread_id}/details`. */
export type ZohoSalesIQZobotBotExecutionLogDetailsResponse = {
	/** API endpoint path that produced this response. */
	url?: string | null;
	/** Top-level response object type. */
	object?: string | null;
	data?: ZohoSalesIQZobotBotExecutionLogConversationDetails | null;
	/** Server time of the response in epoch milliseconds. */
	sync_time?: string | null;
};

/** Detailed execution payload of a single card execution. The stored keys depend on the card type; all listed properties are conditional. */
export type ZohoSalesIQZobotBotExecutionLogFileData = {
	/** Result of the card execution. */
	execution_result?: ZohoSalesIQJsonValue | null;
	/** The executed card's configuration. */
	configuration?: ZohoSalesIQJsonValue | null;
	/** Visitor answers collected in the conversation so far, keyed by answer name. */
	answers?: Record<string, ZohoSalesIQJsonValue> | null;
	/** Visitor context at execution time. */
	visitor?: Record<string, ZohoSalesIQJsonValue> | null;
	/** Numeric ID of the executed plug (plug cards). */
	plug_id?: string | null;
	/** Session input handed to the plug (plug cards). */
	plug_input?: Record<string, ZohoSalesIQJsonValue> | null;
	/** Plug response (plug cards) - carries `status` (`success`/`failure`) and `details`. */
	plug_output?: Record<string, ZohoSalesIQJsonValue> | null;
	/** Deluge execution ID of an asynchronously executed plug (plug cards). */
	plug_async_execution_id?: string | null;
	/** Messages produced by the plug's Deluge script run (plug cards) - script errors and `info` output, each with the user-script line number when resolvable. Populated for live-conversation log details only, never for preview log details. */
	plug_user_messages?: Array<{
		/** Line number in the plug's script. */
		linenumber?: number | null;
		/** The message produced at that line. */
		usermessage?: ZohoSalesIQJsonValue | null;
	}> | null;
	/** Response data returned by the webhook (webhook cards). */
	webhook_data?: ZohoSalesIQJsonValue | null;
	/** Status of the webhook call (webhook cards). */
	webhook_status?: ZohoSalesIQJsonValue | null;
	/** Integration card data (integration cards). */
	integration_data?: ZohoSalesIQJsonValue | null;
	/** Update-info card data (update_info cards). */
	update_info_data?: ZohoSalesIQJsonValue | null;
	/** Delivery report of a send_mail card - `from`, `to`, `cc`, `bcc`, `subject`, `process_state`, `processed_time`, and delivery / hard-bounce details when available. Populated for live-conversation log details only, never for preview log details. */
	mail_properties?: Record<string, ZohoSalesIQJsonValue> | null;
	/** Present and `true` when do-not-disturb applied (forward cards). */
	dnd?: boolean | null;
	/** Operators the chat was routed to (forward cards). */
	routing_users?: Array<{
		/** Numeric ID of the operator. */
		id?: string | null;
		/** Display name of the operator. */
		name?: string | null;
	}> | null;
	/** Operators configured on the forward card (forward cards). */
	configured_operators?: Array<{
		/** Numeric ID of the operator. */
		id?: string | null;
		/** Display name of the operator. */
		name?: string | null;
	}> | null;
	/** Department that picked the chat up (forward cards). */
	pickup_department?: {
		/** Numeric ID of the department. */
		id?: string | null;
		/** Name of the department. */
		name?: string | null;
	} | null;
	/** Department the chat was transferred to (forward cards). */
	transferring_department?: {
		/** Numeric ID of the department. */
		id?: string | null;
		/** Name of the department. */
		name?: string | null;
	} | null;
};

/** Response payload returned by the bot handler invoke endpoints (`/trigger_handler/invoke` and `/message_handler/invoke`). */
export type ZohoSalesIQZobotBotExecutionResponse = {
	/** API endpoint path. */
	url?: string | null;
	/** Response object type. */
	object?: string | null;
	/** Handler execution result. */
	data?: {
		/** Rollback point for the bot conversation state. Returned by Flow bots; not returned by Scripts (DRE) or Webhook bots in this suite. */
		watermark?: string | null;
		/** Ordered list of bot messages returned by the handler. */
		msglist?: Array<{
			/** Unique message ID (epoch millis). */
			msgid?: string | null;
			/** Message timestamp (epoch millis). */
			time?: string | null;
			/** Rendered message text. */
			msg?: string | null;
			/** Message type code (e.g. `12` for text/widget). */
			mtype?: number | null;
			/** Widget / behaviour metadata for the message. */
			meta?: {
				/** Quick-reply suggestion buttons. In Scripts/Webhook bots these are plain strings; Flow bots return objects with `{text, id}`. */
				suggestions?: Array<string> | null;
				/** Whether the visitor input area should be hidden. */
				hide_custom_message?: boolean | null;
				/** Whether agent hand-off is currently allowed. */
				hand_off?: boolean | null;
				/** Format version. */
				version?: number | null;
				/** Agent hand-off prompt configuration. */
				handoff_config?: {
					/** Hand-off prompt text. */
					text?: string | null;
					/** Acknowledgement label. */
					ack?: string | null;
				} | null;
				/** Bot typing-delay seconds. */
				typing_delay?: number | null;
				/** Per-message action override (e.g. `"pending"`). */
				action?: string | null;
				/** Internal action node id (Flow bots only). */
				action_id?: string | null;
				/** Post-message behaviour (Flow bots). */
				behaviour?: string | null;
				/** Commands disabled on this turn (Flow bots). */
				disable_commands?: Array<string> | null;
			} | null;
		}> | null;
		/** High-level action the handler decided on (e.g. `reply`, `handoff`, `end`). */
		action?: string | null;
		/** Bot trail (sequence of action_ids leading to the current state). Returned by Flow bots; not returned by Scripts (DRE) or Webhook bots. */
		path?: Array<string> | null;
		/** Diagnostic log lines emitted during handler execution. Includes connector-specific messages like `"Triggerhandler is not available"` (Scripts bot with no handler) or `"Error while contacting webhook server"` (Webhook bot with unreachable URL). */
		logs?: Array<string | Record<string, ZohoSalesIQJsonValue>> | null;
	} | null;
};

/** Response payload for `POST /botconversations/{conversation_id}/files`. */
export type ZohoSalesIQZobotBotFileUploadResponse = {
	/** API endpoint path. */
	url?: string | null;
	/** Response object type. */
	object?: string | null;
	/** List of uploaded files. */
	data?: Array<{
		/** File name. */
		name?: string | null;
		/** File ID. */
		id?: string | null;
		/** MIME content type. */
		contenttype?: string | null;
		/** Comment associated with the file (if provided). */
		comment?: string | null;
		/** Path to retrieve the uploaded file. */
		url?: string | null;
	}> | null;
};

/** Response payload for `POST /bots/{bot_id}/keys`. Returns the updated webhook handler block (with the new key appended) on success. */
export type ZohoSalesIQZobotBotKeyResponse = {
	/** API endpoint path. */
	url?: string | null;
	/** Response object type. */
	object?: string | null;
	/** Updated webhook handler block with the new key appended. */
	data?: {
		webhook?: ZohoSalesIQZobotOperationHandler | null;
	} | null;
};

/** Response payload for `GET /bots`. */
export type ZohoSalesIQZobotBotListResponse = {
	/** API endpoint path. */
	url?: string | null;
	/** Response object type. */
	object?: string | null;
	/** List of bots. */
	data?: Array<ZohoSalesIQZobotBotSummary> | null;
	/** Server time (epoch milliseconds) of this sync, to pass back in `last_sync_time` on the next call. */
	sync_time?: string | null;
};

/** Bot summary returned in list responses. */
export type ZohoSalesIQZobotBotSummary = {
	/** Bot ID. */
	id?: string | null;
	/** Bot name. */
	name?: string | null;
	/** Bot description. */
	description?: string | null;
	/** Whether the bot is enabled. */
	enabled?: boolean | null;
	/** Whether the bot is published live. */
	published?: boolean | null;
	/** Whether the bot has been soft-deleted. */
	deleted?: boolean | null;
	/** How the bot was created (e.g. `developed`). */
	source_type?: string | null;
	/** Default language ID for the bot. */
	default_language?: string | null;
	/** Bitmask of supported language IDs. */
	supported_languages?: string | null;
	/** Embed (brand) ID. */
	app_id?: string | null;
	/** Department IDs the bot is mapped to. */
	department_ids?: Array<string> | null;
	/** Whether the bot serves all departments. */
	all_departments?: boolean | null;
	/** Bot avatar URL. */
	image_url?: string | null;
	/** Bot avatar file key. */
	image_fkey?: string | null;
	/** Bitmask of permissions granted on this bot. */
	permissions?: string | null;
	/** Epoch milliseconds when the bot was created. */
	created_time?: string | null;
	/** Epoch milliseconds when the bot was last modified. */
	modified_time?: string | null;
	/** User who created the bot. */
	creator?: {
		/** Creator name. */
		name?: string | null;
		/** Creator user ID. */
		id?: string | null;
	} | null;
	/** User who last modified the bot. */
	modifier?: {
		/** Modifier name. */
		name?: string | null;
		/** Modifier user ID. */
		id?: string | null;
	} | null;
	/** Bot connector / family details. */
	connector?: {
		/** Connector owner. */
		owner?: {
			/** Owner email. */
			email_id?: string | null;
			/** Owner name. */
			name?: string | null;
			/** Owner user ID. */
			id?: string | null;
		} | null;
		/** Connector status (e.g. `enabled`, `disabled`). */
		status?: string | null;
		/** Connector type. `dre` is a Scripts bot (Deluge Runtime Engine); `webhook` is a Webhook bot. */
		type?: string | null;
		/** Connector email identifier (only set for vendor-account-based connectors like Dialogflow). */
		email_id?: string | null;
	} | null;
	/** Bot usage statistics. */
	stats?: {
		/** Epoch millis of the last conversation handled by the bot. */
		last_used_time_in_millis?: string | null;
		/** Total number of chats handled. */
		number_of_chats?: string | null;
		/** Number of chats resolved by the bot. */
		number_of_resolved_chats?: string | null;
		/** Number of chats missed. */
		number_of_missed_chats?: string | null;
		/** Number of chats transferred to an operator. */
		number_of_transfered_chats?: string | null;
		/** Total chat duration across all conversations, in milliseconds. */
		total_chat_duration_in_millis?: string | null;
	} | null;
	/** Webhook handler block. Present only when `connector.type == "webhook"`. */
	webhook?: ZohoSalesIQZobotOperationHandler | null;
	/** List of handler types whose draft script differs from the currently published one. Each entry is the canonical handler key (e.g. `message_handler`, `trigger_handler`). Returned only for Scripts (DRE) bots. */
	drafted_handlers?: Array<string> | null;
};

/** Context handler payload. */
export type ZohoSalesIQZobotContextHandler = {
	/** DRE function script. */
	script?: string | null;
};

/** Failure handler payload. */
export type ZohoSalesIQZobotFailureHandler = {
	/** DRE function script. */
	script?: string | null;
	/** Response when visitor message exceeds the max-length limit. */
	more_than_max_length?: Record<string, ZohoSalesIQJsonValue> | null;
	/** Response when forwarded during offline hours. */
	offline_hours?: Record<string, ZohoSalesIQJsonValue> | null;
	/** Response when no operators are available on forward. */
	operators_not_available?: Record<string, ZohoSalesIQJsonValue> | null;
	/** Response on forward to an invalid operator. */
	invalid_operators?: Record<string, ZohoSalesIQJsonValue> | null;
	/** Response on forward to an invalid department. */
	invalid_department?: Record<string, ZohoSalesIQJsonValue> | null;
};

/** Language-keyed handoff text configuration. */
export type ZohoSalesIQZobotHandoffConfig = Record<
	string,
	{
		/** Handoff prompt text shown to the visitor. */
		text?: string | null;
		/** Acknowledgement text shown after the visitor accepts the handoff. */
		ack?: string | null;
		/** Acknowledgement style code (`1`, `2`, or `3`). */
		ack_code?: string | null;
	}
>;

/** DRE / vendor configuration for the message handler. */
export type ZohoSalesIQZobotMessageHandler = {
	/** DRE function script. */
	script?: string | null;
	/** ID of the agent / skill (vendor handlers). */
	id?: string | null;
	/** Name of the agent / skill (vendor handlers). */
	name?: string | null;
	/** Description of the agent / skill. */
	description?: string | null;
	/** Language codes the vendor agent supports. */
	supportedLanguageCodes?: Array<string> | null;
	/** Connected account email (vendor handlers). */
	email_id?: string | null;
	/** Cloud account region ID. */
	region_id?: string | null;
	/** Indicates a create-side flow on the vendor when true (e.g. provision the agent at the vendor on save). */
	is_create?: boolean | null;
	/** Set when the authenticated user has changed since the previous save. */
	change_user_credentials?: boolean | null;
	/** User ID whose connected-account credentials are used to perform the bot actions (Zia / Dialogflow integrations). */
	authenticated_by?: number | null;
	/** Dialogflow product edition (`es` or `cx`). */
	dialogflow_edition?: string | null;
	/** Dialogflow CX agent ID. */
	agent_id?: string | null;
	/** Dialogflow CX environment ID. */
	environment_id?: string | null;
	/** Unique name of the Dialogflow CX project. */
	project_unique_name?: string | null;
	/** Dialogflow CX client ID (write-only, encrypted at rest). */
	client_id?: string | null;
	/** Dialogflow CX client secret (write-only, encrypted at rest). */
	client_secret?: string | null;
	/** Whether the vendor credentials have been verified. */
	is_authenticated?: boolean | null;
	/** Epoch milliseconds at which the GCP client credentials were last updated. */
	client_credentials_modified_time?: number | null;
};

/** Webhook operation handler. Describes how the Webhook bot reaches the external endpoint that handles trigger/message/context/failure events. */
export type ZohoSalesIQZobotOperationHandler = {
	/** Production webhook URL invoked when the bot is published. */
	production_url?: string | null;
	/** Draft webhook URL invoked during preview / before publish. */
	draft_url?: string | null;
	/** Custom headers sent with every webhook invocation. */
	headers?: Array<ZohoSalesIQZobotWebhookHeader> | null;
	/** Whether request-signing security (public/private key pair) is enabled for this webhook. */
	secured?: boolean | null;
	/** Active signing key versions for the webhook (max 2). Populated by `POST /bots/{bot_id}/keys`. */
	keys?: Array<{
		/** Key version ID (epoch millis). */
		id?: string | null;
		/** Epoch milliseconds when the key was created. */
		created_time?: string | null;
		/** User ID who generated the key. */
		creator?: string | null;
		/** Base64-encoded RSA public key. The matching private key is delivered out-of-band and is never returned in API responses. */
		public_key?: string | null;
	}> | null;
	/** Epoch milliseconds when the URL was last modified. */
	url_modified_time?: string | null;
};

/** Standard SalesIQ API success envelope. */
export type ZohoSalesIQZobotSuccessResponse = {
	/** API endpoint path. */
	url?: string | null;
	/** Response object type. */
	object?: string | null;
	/** Response payload (object or array, depending on the endpoint). */
	data?:
		| (
				| Record<string, ZohoSalesIQJsonValue>
				| Array<Record<string, ZohoSalesIQJsonValue>>
		  )
		| null;
};

/** Language-aware trigger-handler payload. */
export type ZohoSalesIQZobotTriggerHandler = {
	/** DRE function script. */
	script?: string | null;
};

/** A bot triggering event. */
export type ZohoSalesIQZobotTriggeringEvent = {
	/** Event type. */
	type?: string | null;
	/** Event-specific values (e.g. widget IDs, custom action names) the event applies to. */
	values?: Array<string> | null;
	/** Time in milliseconds after which the bot is invoked once the triggering event occurs. Accepts both integer (5000) and string ("5000") - the server coerces both to long. */
	time?: (number | string) | null;
};

/** One webhook header entry. */
export type ZohoSalesIQZobotWebhookHeader = {
	/** Header name. */
	key?: string | null;
	/** Header value. */
	value?: string | null;
};

export type ZohoSalesIQOperationInputs = {
	'aiBots.getAnswerbot': {
		/** Unique screen name of the SalesIQ portal. */
		screenname: ZohoSalesIQAibotScreennameRegexInput;
		/** Unique identifier of the Answerbot. */
		aibot_id: ZohoSalesIQAibotAibotIdRegexInput;
	};
	'aiBots.previewAnswerbotMessagehandler': {
		/** Unique screen name of the SalesIQ portal. */
		screenname: ZohoSalesIQAibotScreennameRegexInput;
		/** Unique identifier of the Answerbot. */
		aibot_id: ZohoSalesIQAibotAibotIdRegexInput;
		message?: {
			/** Message text to preview in the Answerbot handler. */
			text?: string;
		};
		/** Language code used for generating the preview response. */
		language_code?: string;
	};
	'articleCategories.createArticleCategory': {
		/** Unique screen name identifier of the SalesIQ portal. */
		screenname: ZohoSalesIQArticlescategoriesScreennameRegexInput;
		/** Request field: name. */
		name?: string;
		/** Request field: department_id. */
		department_id?: string;
	};
	'articleCategories.getArticleCategory': {
		/** Unique screen name identifier of the SalesIQ portal. */
		screenname: ZohoSalesIQArticlescategoriesScreennameRegexInput;
		/** Unique identifier of the article category. */
		articlecategory_id: ZohoSalesIQArticlescategoriesArticlecategoryIdRegexInput;
		/** To filter by language */
		language_id?: number;
		/** To include child category details */
		include_children?: boolean;
	};
	'articleCategories.updateArticleCategory': {
		/** Unique screen name identifier of the SalesIQ portal. */
		screenname: ZohoSalesIQArticlescategoriesScreennameRegexInput;
		/** Unique identifier of the article category. */
		articlecategory_id: ZohoSalesIQArticlescategoriesArticlecategoryIdRegexInput;
		/** article category name object */
		name_translations?: ZohoSalesIQArticlescategoriesCategorynamelistInput;
		/** status enabled or disabled */
		enabled?: boolean;
		/** order of the article category */
		order?: number;
		/** Id of the parent category */
		parent_category_id?: number;
		/** department associated with the article category */
		department_id?: number;
	};
	'articleLanguages.updateArticleLanguage': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQArticleslanguagesScreennameRegexInput;
		/** Path parameter: articlelanguage_id. */
		articlelanguage_id: ZohoSalesIQArticleslanguagesArticlelanguageIdRegexInput;
		/** To set/unset the language as default */
		default?: boolean;
		/** Status of the langauge */
		status?: string;
	};
	'articles.create': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQArticlesScreennameRegexInput;
		/** Department to which article is to be associated */
		department_id?: number;
		/** Title of article */
		title?: string;
		/** Titles for an article */
		titles?: ZohoSalesIQArticlesArticleTitlesArrayAddInput;
		/** Description of article */
		description?: string;
		/** platform in which article is to be shown */
		channels?: ZohoSalesIQArticlesArticleChannelsInput;
		/** published or draft */
		published?: boolean;
		/** Article content */
		content?: string;
		/** New category name */
		new_category_label?: ZohoSalesIQArticlesCleartextampersandRegexInput;
		/** parent category of the article */
		category_id?: number;
		/** feature duration of an article */
		featuring_upto?: number;
		/** Asoociated Apps */
		app_ids?: ZohoSalesIQArticlesDepartmentidlistInput;
		/** if article associated to all departments, true else false */
		associated_with_all_apps?: boolean;
		/** type of the article */
		type?: string;
		/** Multiples ids of article */
		ids?: ZohoSalesIQArticlesDepartmentidlistInput;
		/** language id of the article */
		language_id?: number;
		/** tag ids */
		tag_ids?: ZohoSalesIQArticlesTagidlistInput;
		/** Resource ids */
		article_ids?: ZohoSalesIQArticlesTagidlistInput;
	};
	'articles.createTranslation': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQArticlesScreennameRegexInput;
		/** Path parameter: article_id. */
		article_id: ZohoSalesIQArticlesArticleIdRegexInput;
		/** Translations to create, including language codes and title variants. */
		translations?: Array<{
			/** Target language code for the translation. */
			language_code?: string;
			/** Title variants to add for this translation. */
			titles?: Array<{
				/** Display title text for the translation. */
				title?: string;
				/** Whether this title is the default title for the translation. */
				default?: boolean;
			}>;
		}>;
		/** Source language code to translate from. */
		source_translate_lang?: string;
		/** Article sections to translate automatically. */
		translate?: Array<string>;
	};
	'articles.createTranslationTitles': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQArticlesScreennameRegexInput;
		/** Path parameter: article_id. */
		article_id: ZohoSalesIQArticlesArticleIdRegexInput;
		/** Path parameter: language_code. */
		language_code: ZohoSalesIQArticlesLanguageCodeRegexInput;
		/** Display title text to add to the article translation. */
		title?: string;
		/** Whether this title should become the default title for the translation. */
		default?: boolean;
	};
	'articles.delete': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQArticlesScreennameRegexInput;
		/** Path parameter: article_id. */
		article_id: ZohoSalesIQArticlesArticleIdRegexInput;
	};
	'articles.deleteMany': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQArticlesScreennameRegexInput;
		/** Array of article ids to delete */
		ids?: ZohoSalesIQArticlesFaqDeleteArrayInput;
		/** language id of the articles */
		language_id?: number;
	};
	'articles.get': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQArticlesScreennameRegexInput;
		/** Path parameter: article_id. */
		article_id: ZohoSalesIQArticlesArticleIdRegexInput;
		/** Path parameter: language_code. */
		language_code: ZohoSalesIQArticlesLanguageCodeRegexInput;
	};
	'articles.list': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQArticlesScreennameRegexInput;
		/** Department Id */
		department_id?: number;
		/** department ids */
		department_ids?: ZohoSalesIQArticlesMultiplelongRegexInput;
		/** article category Id */
		category_id?: number;
		/** article creators Id */
		operator_id?: number;
		/** pageno */
		page?: number;
		/** article mode */
		mode?: string;
		/** Include additional fields in response */
		include_fields?: ZohoSalesIQArticlesResourceincludefieldsRegexInput;
		/** Limit Level */
		limit?: number;
		/** sort column */
		sort_by?: string;
		/** Sort type whether ascending or descinding */
		order?: string;
		/** Server time of the last sync */
		last_sync_time?: number;
		/** wheather its filter or not */
		filter?: boolean;
		/** To search the Artiles */
		search_query?: string;
		/** To get the Artiles of a particular platform */
		channel?: string;
		/** App Id */
		app_id?: number;
		/** To specify if request is from faq */
		is_faq?: boolean;
		/** language id of the articles */
		language_id?: number;
		/** language code of the articles */
		language_code?: string;
		/** language code of the articles */
		language_status?: string;
		/** to fetch child category articles */
		include_child_category_articles?: boolean;
		/** To get the articles list which is published or in draft */
		published?: boolean;
		/** To get the articles list which is enabled or disabled */
		enabled?: boolean;
		/** To get the articles list which has public access or not */
		publicaccess?: boolean;
		/** To get the articles list of the given type */
		type?: string;
		/** to fetch default title translations */
		include_title_variants?: boolean;
	};
	'articles.updateTranslation': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQArticlesScreennameRegexInput;
		/** Path parameter: article_id. */
		article_id: ZohoSalesIQArticlesArticleIdRegexInput;
		/** Path parameter: language_code. */
		language_code: ZohoSalesIQArticlesLanguageCodeRegexInput;
		/** Updated content for the article translation. */
		content?: string;
		/** Whether the translation content is sourced from a Writer post message. */
		is_post_message_content?: boolean;
		/** Whether the translation should be published immediately. */
		published?: boolean;
		/** Article visibility type for the translation, such as internal or external. */
		type?: string;
		/** Updated title variants for the translation. */
		titles?: Array<{
			/** Whether this title is the default title for the translation. */
			default?: boolean;
			/** Identifier of the title variant to update. */
			title_id?: string;
			/** Updated display title text for the translation. */
			title?: string;
		}>;
		/** Department identifier that owns the translation. */
		department_id?: string;
		/** Category identifier assigned to the translation. */
		category_id?: string;
		/** Client platforms where the translation should be available. */
		channels?: Array<string>;
	};
	'articles.updateTranslations': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQArticlesScreennameRegexInput;
		/** Path parameter: article_id. */
		article_id: ZohoSalesIQArticlesArticleIdRegexInput;
		/** Whether the selected article translations should be published. */
		published?: boolean;
		/** Language identifiers of the translations to update. */
		language_ids?: Array<string>;
	};
	'blockedIps.addBlockedIpComment': {
		/** The unique screen name of the SalesIQ portal */
		screen_name: string;
		/** The unique ID of the blocked IP entry */
		resource_id: string;
		/** Comment text */
		comment: string;
	};
	'blockedIps.blockIp': {
		/** The unique screen name of the SalesIQ portal */
		screen_name: string;
		/** Single IP address to block (IPv4 or IPv6). Use this OR start_ip/end_ip for a range. */
		ip?: string;
		/** Start of IP range to block. Must be used with end_ip. */
		start_ip?: string;
		/** Reason for blocking the IP address */
		comment: string;
		/** End of IP range to block. Required when start_ip is provided. */
		end_ip?: string;
		/** Duration to block the IP in days. Use -1 for permanent block. */
		blocking_duration: '1' | '3' | '7' | '-1';
	};
	'blockedIps.getBlockedIp': {
		/** The unique screen name of the SalesIQ portal */
		screen_name: string;
		/** The unique ID of the blocked IP entry */
		resource_id: string;
	};
	'blockedIps.getBlockedIpActivities': {
		/** The unique screen name of the SalesIQ portal */
		screen_name: string;
		/** The unique ID of the blocked IP entry */
		resource_id: string;
		/** Pagination index (0-based) */
		index?: number;
		/** Number of activities to return per page */
		limit?: number;
	};
	'blockedIps.getBlockedIpComment': {
		/** The unique screen name of the SalesIQ portal */
		screen_name: string;
		/** The unique ID of the blocked IP entry */
		resource_id: string;
		/** The unique UUID of the comment */
		uuid: string;
	};
	'blockedIps.updateBlockedIpComment': {
		/** The unique screen name of the SalesIQ portal */
		screen_name: string;
		/** The unique ID of the blocked IP entry */
		resource_id: string;
		/** The unique UUID of the comment to update */
		uuid: string;
		/** Comment text */
		comment: string;
	};
	'blockedIps.updateBlockedIpStatus': {
		/** The unique screen name of the SalesIQ portal */
		screen_name: string;
		/** The unique ID of the blocked IP entry */
		resource_id: string;
		/** Status to set for the blocked IP entry. */
		status: 'blocked' | 'unblocked' | 'approved' | 'rejected' | 'pending';
	};
	'bots.create': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQZobotScreennameInput;
		/** Bot name. */
		name: string;
		/** Bot description. */
		description?: string;
		/** Embed (brand) ID. */
		app_id: string;
		/** Department IDs the bot is mapped to. */
		department_ids?: Array<string>;
		/** Whether to associate the bot with all departments under the embed. */
		all_departments?: boolean;
		/** Allow visitors to hand off to a human operator. */
		handoff_enabled?: boolean;
		/** Whether handoff is gated by business hours. */
		handoff_to_follow_businesshour?: boolean;
		/** Handoff type. */
		handoff_type?: 'chat' | 'call';
		/** Language-keyed map of handoff prompt / acknowledgement strings. */
		handoff_configs?: ZohoSalesIQZobotHandoffConfigInput;
		/** Working-hour windows during which the bot is permitted to engage visitors. */
		working_hours?: Array<
			| '24x7'
			| 'during_business_hours'
			| 'during_non_business_hours'
			| 'operators_offline_during_business_hours'
			| 'operators_offline_during_non_business_hours'
			| 'operators_online_during_business_hours'
			| 'operators_online_during_non_business_hours'
		>;
		/** Array of events that cause the bot to be invoked. */
		trigger_events?: Array<ZohoSalesIQZobotTriggeringEventInput>;
		/** Object form of the trigger-event configuration (legacy single-event shape). */
		triggering_events?: ZohoSalesIQZobotTriggeringEventInput;
		/** Message delay (seconds). */
		typing_delay?: '0' | '2' | '3';
		/** Whether to publish the bot immediately. */
		published?: boolean;
		/** Set of rules that fire when a visitor is idle in the conversation. */
		chat_inactivity_rules?: Record<string, ZohoSalesIQJsonValue>;
		/** Configurable info messages shown on specific bot actions (e.g. forward). */
		custom_info_messages?: Record<string, ZohoSalesIQJsonValue>;
		/** Language codes the bot can converse in. */
		supported_languages?: Array<string>;
		/** Fallback language code used when the visitor language is unknown. */
		default_language?: string;
		/** Bot status. */
		status?: 'enabled' | 'disabled' | 'in_progress';
		/** Connector type. Must be `dre` for Scripts bots. */
		connector: 'dre' | 'webhook';
		/** Optional DRE trigger handler script attached at creation. */
		trigger_handler?: ZohoSalesIQZobotTriggerHandlerInput;
		/** Optional DRE message handler script attached at creation. */
		message_handler?: ZohoSalesIQZobotMessageHandlerInput;
		/** Optional DRE context handler script attached at creation. */
		context_handler?: ZohoSalesIQZobotContextHandlerInput;
		/** Optional DRE failure handler scripts attached at creation. */
		failure_handler?: ZohoSalesIQZobotFailureHandlerInput;
		/** Webhook configuration sent at creation. Required for Webhook bots. */
		webhook?: ZohoSalesIQZobotWebhookBotCreateRequestInnerWebhookInput;
	};
	'bots.generateWebhookKey': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQZobotScreennameInput;
		/** Numeric ID of the bot. */
		bot_id: string;
	};
	'bots.get': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQZobotScreennameInput;
		/** Numeric ID of the bot. */
		bot_id: string;
	};
	'bots.getContextHandler': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQZobotScreennameInput;
		/** Numeric ID of the bot. */
		bot_id: string;
	};
	'bots.getExecutionLogConversation': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQZobotScreennameInput;
		/** Numeric ID of the conversation whose bot execution was logged. */
		conversation_id: string;
		/** Numeric ID of the conversation thread. */
		thread_id: string;
	};
	'bots.getExecutionLogData': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQZobotScreennameInput;
		/** Numeric ID of the conversation whose bot execution was logged. */
		conversation_id: string;
		/** Numeric ID of the conversation thread. */
		thread_id: string;
		/** Epoch-millisecond `time` value of a specific execution log entry, as returned in the log entry list responses. */
		log_id: string;
	};
	'bots.getFailureHandler': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQZobotScreennameInput;
		/** Numeric ID of the bot. */
		bot_id: string;
	};
	'bots.getMessageHandler': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQZobotScreennameInput;
		/** Numeric ID of the bot. */
		bot_id: string;
	};
	'bots.getPreviewExecutionLogData': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQZobotScreennameInput;
		/** Numeric ID of the bot. */
		bot_id: string;
		/** Epoch-millisecond `time` value of a specific execution log entry, as returned in the log entry list responses. */
		log_id: string;
	};
	'bots.getTriggerHandler': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQZobotScreennameInput;
		/** Numeric ID of the bot. */
		bot_id: string;
	};
	'bots.invokeMessageHandler': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQZobotScreennameInput;
		/** Numeric ID of the bot. */
		bot_id: string;
		/** Parameters passed to the handler invocation. */
		parameters?: ZohoSalesIQZobotExecutionParametersInput;
		/** Rollback / replay watermark. */
		watermark?: number;
	};
	'bots.invokeTriggerHandler': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQZobotScreennameInput;
		/** Numeric ID of the bot. */
		bot_id: string;
		/** Parameters passed to the handler invocation. */
		parameters?: ZohoSalesIQZobotExecutionParametersInput;
		/** Rollback / replay watermark. */
		watermark?: number;
	};
	'bots.list': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQZobotScreennameInput;
		/** Bot family filter. */
		type?: 'zobot' | 'ai';
		/** Server time (epoch millis) of the last successful sync. Only bots updated after this time will be returned. */
		last_sync_time?: string;
		/** Whether to include soft-deleted bots in the response. */
		include_deleted?: boolean;
		/** Response detail mode. `meta` returns only summary fields; `all` includes nested handler payloads. */
		mode?: 'meta' | 'all';
		/** Zero-based offset for pagination. */
		index?: number;
		/** Maximum number of bots to return. */
		limit?: number;
	};
	'bots.update': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQZobotScreennameInput;
		/** Numeric ID of the bot. */
		bot_id: string;
		/** Bot display name shown in the SalesIQ console and on conversation handoff. */
		name?: string;
		/** Free-text bot description. */
		description?: string;
		/** Embed (brand) ID the bot is attached to. */
		app_id?: string;
		/** When true the bot serves every department under the embed; ignored if `department_ids` is non-empty. */
		all_departments?: boolean;
		/** Array of department IDs the bot is mapped to. */
		department_ids?: Array<string>;
		/** Allow visitors to escalate the conversation to a human operator. */
		handoff_enabled?: boolean;
		/** Gate the visibility of the handoff button by the configured business-hour window. */
		handoff_to_follow_businesshour?: boolean;
		/** Handoff modality - `chat` routes to an operator chat queue, `call` routes to an audio call. */
		handoff_type?: 'chat' | 'call';
		/** Working-hour windows during which the bot is permitted to engage visitors. */
		working_hours?: Array<string>;
		/** Array of events that cause the bot to be invoked. */
		trigger_events?: Array<ZohoSalesIQZobotTriggeringEventInput>;
		/** Object form of the trigger-event configuration (legacy single-event shape). */
		triggering_events?: ZohoSalesIQZobotTriggeringEventInput;
		/** Inter-message typing delay in seconds. */
		typing_delay?: '0' | '2' | '3';
		/** Push the configuration to the live runtime immediately when true; otherwise save as a draft. */
		published?: boolean;
		/** Audience-targeting rule (tracking-filter JSON) deciding which visitors see the bot. */
		audience?: Record<string, ZohoSalesIQJsonValue>;
		/** Saved audience presets keyed by preset ID (`0` or `1`). */
		audience_sets?: Record<string, ZohoSalesIQJsonValue>;
		/** ID of the audience preset currently selected (`0` or `1`). */
		selected_audience_set?: '0' | '1';
		/** Enable / disable the bot. */
		enabled?: boolean;
		/** Vendor metadata (logo, console URL, version) for platform / marketplace bots. */
		vendor?: ZohoSalesIQZobotZobotVendorUpdateInput;
		/** Language-keyed map of handoff prompt / acknowledgement strings. */
		handoff_configs?: ZohoSalesIQZobotHandoffConfigInput;
		/** Bot status. */
		status?: 'enabled' | 'disabled' | 'in_progress';
		/** Set of rules that fire when a visitor is idle in the conversation. */
		chat_inactivity_rules?: Record<string, ZohoSalesIQJsonValue>;
		/** Configurable info messages shown on specific bot actions (e.g. forward). */
		custom_info_messages?: Record<string, ZohoSalesIQJsonValue>;
		/** Conversation-level controls the bot exposes (`restart`, `rollback`). */
		conversation_actions?: Array<'restart' | 'rollback'>;
		/** Allow the bot to pick up every incoming chat on the mapped brands / departments. */
		attend_all_chats?: boolean;
		/** Channels the bot is enabled on. */
		channels?: Array<string>;
		/** Language codes the bot can converse in. */
		supported_languages?: Array<string>;
		/** Fallback language code used when the visitor language is unknown. */
		default_language?: string;
		/** Language to use when publishing the bot. */
		language?: string;
		/** Bypass the standard update-time consistency checks. */
		force_update?: boolean;
		/** Flow / DRE template ID the bot is derived from. */
		template_id?: string;
	};
	'bots.updateHandlers': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQZobotScreennameInput;
		/** Numeric ID of the bot. */
		bot_id: string;
		published?: boolean;
		/** DRE trigger handler script. */
		trigger_handler?: ZohoSalesIQZobotTriggerHandlerInput;
		/** DRE message handler script. */
		message_handler?: ZohoSalesIQZobotMessageHandlerInput;
		/** DRE context handler script. */
		context_handler?: ZohoSalesIQZobotContextHandlerInput;
		/** DRE failure handler scripts. */
		failure_handler?: ZohoSalesIQZobotFailureHandlerInput;
		/** Webhook configuration. Uses the raw API field names (`url`, `d_url`). */
		webhook?: ZohoSalesIQZobotWebhookBotHandlersRequestInnerWebhookInput;
	};
	'bots.uploadPreviewFile': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQZobotScreennameInput;
		/** ID of the bot preview conversation. */
		conversation_id: string;
		/** One or more files to attach. Min 1, max 10 files. */
		files: Array<{
			/** File name including extension. */
			name: string;
			/** MIME type of the file (e.g. `image/png`, `application/pdf`). */
			content_type?: string;
			/** Base64-encoded file content. Maximum 50000 bytes (decoded). */
			content: string;
		}>;
		/** Optional comments / caption to associate with the upload. */
		comments?: string;
	};
	'calls.get': {
		/** Include related entities such as brand, department, and conversation in the response. */
		include_fields?: ZohoSalesIQCallsModulefieldsRegexInput;
		/** Screen name associated with the account whose call is being retrieved. */
		screenname: ZohoSalesIQCallsScreennameRegexInput;
		/** Unique identifier of the call to retrieve. */
		call_id: ZohoSalesIQCallsCallIdRegexInput;
	};
	'calls.list': {
		/** Index value for the starting call record. */
		index?: number;
		/** Sort column applied to the call list (initiated, pickup, end, missed time). */
		sort_by?: string;
		/** Filter calls that started on or after the specified start time. */
		from_time?: number;
		/** Department id(s) used to filter the call list. */
		department_ids?: ZohoSalesIQCallsMultiplelongRegexInput;
		/** Conversation ids used to filter the call list. */
		conversation_ids?: ZohoSalesIQCallsMultiplelongRegexInput;
		/** Call attender id(s) used to filter the call list. */
		attender_ids?: ZohoSalesIQCallsMultiplelongRegexInput;
		/** App or brand id(s) used to filter the call list. */
		brand_ids?: ZohoSalesIQCallsMultiplelongRegexInput;
		/** Upper limit on the number of call records returned. */
		limit?: number;
		/** Include fields such as brand, department, and conversation in each call record. */
		include_fields?: ZohoSalesIQCallsModulefieldsRegexInput;
		/** Screen name associated with the account whose calls are being fetched. */
		screenname: ZohoSalesIQCallsScreennameRegexInput;
		/** Filter calls that started before the specified end time. */
		to_time?: number;
		/** Sort type for the results (ascending or descending). */
		sort_order?: string;
		/** Email address of the visitor used to filter the calls. */
		email?: ZohoSalesIQCallsEmailRegexInput;
		/** Media status filter (end, reject, cancel, miss). */
		status?: ZohoSalesIQCallsMediaStatusV2RegexInput;
	};
	'chatMonitors.create': {
		/** Unique identifier of the Zoho SalesIQ portal */
		portalid: ZohoSalesIQChatmonitorPortalidRegexInput;
		/** Type of conversations chat or call */
		conversation_type?: ZohoSalesIQChatmonitorConversationtypesInput;
		/** type of the chatmonitor */
		type?: string;
		/** value for the ipaddress type */
		visitor_ip?: ZohoSalesIQChatmonitorIpaddressRegexInput;
		/** value for the email type */
		visitor_email?: ZohoSalesIQChatmonitorEmailsRegexInput;
		/** value for the operator type */
		operator?: ZohoSalesIQChatmonitorNumonlyRegexInput;
	};
	'chatMonitors.delete': {
		/** Unique identifier of the Zoho SalesIQ portal */
		portalid: ZohoSalesIQChatmonitorPortalidRegexInput;
		/** Unique numeric identifier of the chat monitor entry */
		id: ZohoSalesIQChatmonitorIdRegexInput;
	};
	'chatMonitors.get': {
		/** Unique identifier of the Zoho SalesIQ portal */
		portalid: ZohoSalesIQChatmonitorPortalidRegexInput;
		/** Unique numeric identifier of the chat monitor entry */
		id: ZohoSalesIQChatmonitorIdRegexInput;
	};
	'chatMonitors.list': {
		/** Response mode */
		mode?: ZohoSalesIQChatmonitorSummaryRegexInput;
		/** Type of conversation */
		conversation_type?: string;
		/** Unique identifier of the Zoho SalesIQ portal */
		portalid: ZohoSalesIQChatmonitorPortalidRegexInput;
		/** Number of records to return */
		limit?: number;
		/** Start index for pagination */
		index?: number;
		/** Search query to filter chatmonitors */
		search_query?: string;
		/** Filter by enabled status */
		enabled?: boolean;
	};
	'chatMonitors.update': {
		/** Unique identifier of the Zoho SalesIQ portal */
		portalid: ZohoSalesIQChatmonitorPortalidRegexInput;
		/** Unique numeric identifier of the chat monitor entry */
		id: ZohoSalesIQChatmonitorIdRegexInput;
		/** Type of conversations chat or call */
		conversation_type?: ZohoSalesIQChatmonitorConversationtypesInput;
		/** status of the chatmonitor to update */
		enabled?: boolean;
	};
	'companies.createCompany': {
		/** [Required] SalesIQ portal (organization) screen name (unique lowercase identifier). Scopes all requests to a specific SalesIQ portal. */
		screenname: ZohoSalesIQCompaniesScreennameRegexInput;
		/** Primary contact email address for the company. Must be a valid email format. */
		email_id?: ZohoSalesIQCompaniesRestapiEmailRegexInput;
		/** Headcount range bucket. Allowed values: 1-10, 11-50, 51-200, 201-500, 501-1000, 1001-5000, 5001-10000, 10001+. */
		employee_count?: ZohoSalesIQCompaniesCompanyEmpcountRegexInput;
		/** Country name or ISO code where the company is headquartered. Free text on create; use ISO code on update (see company_field_update_v3). */
		country?: string;
		/** Year the company was founded (e.g. '2005') or a date string. Stored as free text. */
		founded_time?: string;
		/** Array of up to 30 numeric tag IDs to associate with the company on creation. Tags must already exist; obtain IDs from the Tags API. */
		tag_ids?: ZohoSalesIQCompaniesTagidlistInput;
		/** Street address line of the company's registered or primary office. */
		address?: string;
		/** City where the company's primary office is located. */
		city?: string;
		/** External unique identifier for the company (e.g. CRM account ID or ERP customer code). Used for cross-system correlation. */
		company_unique_id?: string;
		/** Industry classification as a structured object. Provide either id (numeric ID from GET /industries) or type (name string), or both. See company_industry_map template. */
		industry?: ZohoSalesIQCompaniesCompanyIndustryMapInput;
		/** Alexa/SimilarWeb global page rank of the company's website. Lower values indicate higher traffic. Used for lead scoring. */
		global_page_rank?: number;
		/** Number of Twitter/X followers for the company's official account. Used for social reach scoring. */
		twitter_followers?: number;
		/** Postal/ZIP code of the company's primary office. Alphanumeric with optional hyphens and spaces. Length: 3-10 characters (e.g. 10001, SW1A 1AA, 110001). */
		zipcode?: string;
		/** Annual revenue bucket (same set as 'size'). Allowed values: $0-10M, $10-50M, $50-100M, $100-250M, $250-500M, $500M-1B, > $1B. */
		revenue?: ZohoSalesIQCompaniesCompanyRevenueRegexInput;
		/** Company website URL (e.g. https://www.example.com). Stored as free text; no format validation beyond max length. */
		website_url?: string;
		/** Annual revenue bucket. Allowed values: $0-10M, $10-50M, $50-100M, $100-250M, $250-500M, $500M-1B, > $1B. */
		size?: ZohoSalesIQCompaniesCompanyRevenueRegexInput;
		/** Company main phone number as a structured object with dialing_code, number, and optional area_code. See people_phone_map template. */
		phone?: ZohoSalesIQCompaniesPeoplePhoneMapInput;
		/** Trading name of the company as it should appear in the People/Companies module. */
		name?: string;
		/** Set to true if the company is publicly listed on a stock exchange. Defaults to false. */
		is_public?: boolean;
		/** Array of up to 50 additional resource association IDs (internal use). Typically left empty on external API calls. */
		ids?: ZohoSalesIQCompaniesTagidlistInput;
		/** State or province of the company's primary office. */
		state?: string;
		/** Custom classification label for the company (free text). Can be used to segment companies beyond the standard industry taxonomy. */
		category?: string;
		/** Company lifecycle status. Allowed values: active, inactive. */
		status?: ZohoSalesIQCompaniesCompanyStatusRegexInput;
	};
	'companies.get': {
		/** [Required] Unique identifier of the company record. */
		company_id: ZohoSalesIQCompaniesCompanyIdRegexInput;
		/** [Required] SalesIQ portal (organization) screen name (unique lowercase identifier). Scopes all requests to a specific SalesIQ portal. */
		screenname: ZohoSalesIQCompaniesScreennameRegexInput;
	};
	'companies.updateCompany': {
		/** [Required] Unique identifier of the company record. */
		company_id: ZohoSalesIQCompaniesCompanyIdRegexInput;
		/** [Required] SalesIQ portal (organization) screen name (unique lowercase identifier). Scopes all requests to a specific SalesIQ portal. */
		screenname: ZohoSalesIQCompaniesScreennameRegexInput;
		/** Updated primary contact email address. Must be a valid email format. */
		email_id?: ZohoSalesIQCompaniesRestapiEmailRegexInput;
		/** Updated postal/ZIP code. Alphanumeric with optional hyphens and spaces. Length: 3-10 characters. */
		zipcode?: string;
		/** Updated country as an ISO 3166-1 code. Use 2-letter alpha (e.g. US, IN, GB) or 3-digit numeric (e.g. 840, 356, 826). */
		country?: ZohoSalesIQCompaniesCountryRegexInput;
		/** Updated street address of the company's primary office. */
		address?: string;
		/** Updated company website URL. */
		website_url?: string;
		/** Updated company phone number as a structured object (dialing_code, number, area_code). */
		phone?: ZohoSalesIQCompaniesPeoplePhoneMapInput;
		/** Updated city of the company's primary office. */
		city?: string;
		/** Updated trading name of the company. */
		name?: string;
		/** Updated industry classification. Provide id (from /industries) or type (name), or both. See company_industry_map template. */
		industry?: ZohoSalesIQCompaniesCompanyIndustryMapInput;
		/** Updated state or province of the company's primary office. */
		state?: string;
	};
	'contacts.createNew': {
		/** [Required] SalesIQ portal (organization) screen name (unique lowercase identifier). Scopes all requests to a specific SalesIQ portal. */
		screenname: ZohoSalesIQContactsScreennameRegexInput;
		/** Primary email address of the visitor. Used as the main identifier for deduplication. Must be a valid email format (e.g. user@example.com). */
		primary_email_id?: ZohoSalesIQContactsEmailRegexInput;
		/** Secondary/alternate phone number as a structured object. See people_phone_map template. */
		secondary_phone?: ZohoSalesIQContactsPeoplePhoneMapInput;
		/** Acquisition channel via which this visitor was created. Allowed values: website, mobile, facebook, instagram, whatsapp, emailsignature, ios, android, line, wechat, googlebusinessmessages. */
		channel?: string;
		/** Last name of the visitor. Combined with first_name to form the display name. */
		last_name?: string;
		/** Honorific prefix for the visitor's name. Allowed values: Dr, Prof, Mr, Ms, Mrs, None. */
		salutation?: ZohoSalesIQContactsSalutationRegexInput;
		/** Secondary/alternate email address of the visitor. Stored alongside the primary email for additional contact options. */
		secondary_email_id?: ZohoSalesIQContactsEmailRegexInput;
		/** First name of the visitor. Combined with last_name to form the display name. */
		first_name?: string;
		/** Numeric ID of the brand (app/portal) to associate this visitor with. Obtain brand IDs from the Brands settings API. If omitted, the default brand is used. */
		app_id?: string;
		/** Primary phone number as a structured object containing dialing_code, number, and optionally area_code. See people_phone_map template. */
		primary_phone?: ZohoSalesIQContactsPeoplePhoneMapInput;
	};
	'contacts.createView': {
		/** [Required] SalesIQ portal (organization) screen name (unique lowercase identifier). Scopes all requests to a specific SalesIQ portal. */
		screenname: ZohoSalesIQContactsScreennameRegexInput;
		/** Array of up to 25 filter rule groups. All groups are AND-ed together to form the final filter. Each group contains one or more OR-ed conditions. See rest_format_rule -> rest_condition_group for the condition structure. */
		and_criteria?: Array<ZohoSalesIQContactsRestFormatRuleInput>;
		/** [Optional] Set to true to make this view aggregate records across all brands. Mutually exclusive with app_id. */
		all_apps?: boolean;
		/** Internal view ID - system-assigned on create. Provide this on PUT to confirm the view being updated. Do not set on POST. */
		view_id?: string;
		/** Display name of the view (e.g. 'High-value leads this week'). Shown in the People module view switcher. Required on create. */
		name?: string;
		/** Field to sort the view's result list by. Allowed values: frequency (visit count), time_on_site (total time), last_interaction_time (most recent visit/chat), lead_score (engagement score). */
		sort_by?: string;
		/** Whether this view should be set as the default view for the module. Only one view can be default at a time; setting this to true will unset the previous default. */
		is_default?: boolean;
		/** [Optional] Brand (app) ID to scope this view to a specific brand. When set, the view will only show records from this brand. */
		app_id?: string;
	};
	'contacts.get': {
		/** [Required] SalesIQ portal (organization) screen name (unique lowercase identifier). Scopes all requests to a specific SalesIQ portal. */
		screenname: ZohoSalesIQContactsScreennameRegexInput;
		/** [Required] Numeric ID of the contact record (1–19 digits). Obtain from GET /contacts or GET /contacts list responses. */
		contact_id: ZohoSalesIQContactsContactIdRegexInput;
	};
	'contacts.update': {
		/** [Required] SalesIQ portal (organization) screen name (unique lowercase identifier). Scopes all requests to a specific SalesIQ portal. */
		screenname: ZohoSalesIQContactsScreennameRegexInput;
		/** [Required] Numeric ID of the contact record (1–19 digits). Obtain from GET /contacts or GET /contacts list responses. */
		contact_id: ZohoSalesIQContactsContactIdRegexInput;
		/** Updated primary email address. If this matches another record and is_merge_allowed=true, the records will be merged. */
		primary_email_id?: ZohoSalesIQContactsEmailRegexInput;
		/** Updated secondary/alternate phone number as a structured object. */
		secondary_phone?: ZohoSalesIQContactsPeoplePhoneMapInput;
		/** Controls deduplication behaviour. Set to true to allow this record to be merged with another existing record if the updated email or phone matches. Defaults to false. */
		is_merge_allowed?: boolean;
		/** Updated last name of the visitor. */
		last_name?: string;
		/** Updated honorific prefix. Allowed values: Dr, Prof, Mr, Ms, Mrs, None. */
		salutation?: ZohoSalesIQContactsSalutationRegexInput;
		/** Updated secondary/alternate email address. */
		secondary_email_id?: ZohoSalesIQContactsEmailRegexInput;
		/** Updated first name of the visitor. */
		first_name?: string;
		/** Updated primary phone number as a structured object (dialing_code, number, area_code). */
		primary_phone?: ZohoSalesIQContactsPeoplePhoneMapInput;
	};
	'contacts.updateView': {
		/** [Required] Numeric ID of the contact view to update or delete (1–19 digits). Obtain from GET /contactviews. */
		contactviews_id: ZohoSalesIQContactsContactviewsIdRegexInput;
		/** [Required] SalesIQ portal (organization) screen name (unique lowercase identifier). Scopes all requests to a specific SalesIQ portal. */
		screenname: ZohoSalesIQContactsScreennameRegexInput;
		/** Array of up to 25 filter rule groups. All groups are AND-ed together to form the final filter. Each group contains one or more OR-ed conditions. See rest_format_rule -> rest_condition_group for the condition structure. */
		and_criteria?: Array<ZohoSalesIQContactsRestFormatRuleInput>;
		/** [Optional] Set to true to make this view aggregate records across all brands. Mutually exclusive with app_id. */
		all_apps?: boolean;
		/** Internal view ID - system-assigned on create. Provide this on PUT to confirm the view being updated. Do not set on POST. */
		view_id?: string;
		/** Display name of the view (e.g. 'High-value leads this week'). Shown in the People module view switcher. Required on create. */
		name?: string;
		/** Field to sort the view's result list by. Allowed values: frequency (visit count), time_on_site (total time), last_interaction_time (most recent visit/chat), lead_score (engagement score). */
		sort_by?: string;
		/** Whether this view should be set as the default view for the module. Only one view can be default at a time; setting this to true will unset the previous default. */
		is_default?: boolean;
		/** [Optional] Brand (app) ID to scope this view to a specific brand. When set, the view will only show records from this brand. */
		app_id?: string;
	};
	'conversationTags.associateConversationTags': {
		/** Unique identifier of the Zoho SalesIQ portal */
		portalid: ZohoSalesIQConversationtagsPortalidRegexInput;
		/** Conversation ID whose tags are being modified. */
		id: ZohoSalesIQConversationtagsIdRegexInput;
		/** Array of new tag names to create and associate with the conversation. Requires Administrator role -- non-Administrator callers will receive error 1000 (Operation Failed). Operators should use the 'ids' field to associate existing tags instead. */
		names?: ZohoSalesIQConversationtagsStringarrayInput;
		/** Color of the tag */
		color?: string;
		/** Tag ids */
		ids?: ZohoSalesIQConversationtagsTagidlistInput;
	};
	'conversationTags.conversationTags.delete': {
		/** Unique identifier of the Zoho SalesIQ portal */
		portalid: ZohoSalesIQConversationtagsPortalidRegexInput;
		/** Conversation ID whose tags are being modified. */
		id: ZohoSalesIQConversationtagsIdRegexInput;
		/** Tag ids */
		ids?: ZohoSalesIQConversationtagsTagidlistInput;
	};
	'conversationTags.getConversationTags': {
		/** CRC-Hash for available Id's */
		crc?: number;
		/** Unique identifier of the Zoho SalesIQ portal */
		portalid: ZohoSalesIQConversationtagsPortalidRegexInput;
		/** Conversation ID whose tags are being modified. */
		id: ZohoSalesIQConversationtagsIdRegexInput;
		/** Sync_time for getting tag details */
		sync_time?: number;
	};
	'conversationTags.updateConversationTags': {
		/** Unique identifier of the Zoho SalesIQ portal */
		portalid: ZohoSalesIQConversationtagsPortalidRegexInput;
		/** Conversation ID whose tags are being modified. */
		id: ZohoSalesIQConversationtagsIdRegexInput;
		/** Array of new tag names to create and associate with the conversation. Requires Administrator role -- non-Administrator callers will receive error 1000 (Operation Failed). Operators should use the 'ids' field to associate existing tags instead. */
		names?: ZohoSalesIQConversationtagsStringarrayInput;
		/** Color of the tag */
		color?: string;
		/** Tag ids */
		ids?: ZohoSalesIQConversationtagsTagidlistInput;
	};
	'conversations.assignMissed': {
		/** The unique identifier or name of the SalesIQ portal. */
		portalid: ZohoSalesIQConversationbulkactionsPortalidRegexInput;
		/** assign operator id */
		operator_id?: string;
		/** Ids of conversations to be deleted */
		ids?: ZohoSalesIQConversationbulkactionsConversationidlistInput;
	};
	'conversations.blockIpFrom': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationoperationPortalidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationoperationIdRegexInput;
		/** value for the comment */
		comment?: string;
		/** value for the comment */
		blocking_duration?: ZohoSalesIQConversationoperationBlockipDurationRegexInput;
	};
	'conversations.bulkTagAssociate': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationoperationPortalidRegexInput;
		/** tag ids */
		tag_ids?: ZohoSalesIQConversationoperationTagidlistInput;
		/** Resource ids */
		ids?: ZohoSalesIQConversationoperationTagidlistInput;
	};
	'conversations.close': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationoperationPortalidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationoperationIdRegexInput;
		/** Id of operator who close the conversation */
		operator_id?: string;
	};
	'conversations.closeMissed': {
		/** The unique identifier or name of the SalesIQ portal. */
		portalid: ZohoSalesIQConversationbulkactionsPortalidRegexInput;
		/** Ids of conversations to be deleted */
		ids?: ZohoSalesIQConversationbulkactionsConversationidlistInput;
	};
	'conversations.convertCallToChat': {
		/** Unique identifier or name of the Zoho SalesIQ portal. */
		portalid: ZohoSalesIQConversationactionsPortalidRegexInput;
		/** Unique identifier of the conversation to convert from call to chat. */
		id: ZohoSalesIQConversationactionsIdRegexInput;
		/** media ID */
		media_id?: string;
		/** source of conversation open */
		source?: ZohoSalesIQConversationactionsMediaRegexInput;
		/** message text */
		message?: string;
	};
	'conversations.deleteMany': {
		/** The unique identifier or name of the SalesIQ portal. */
		portalid: ZohoSalesIQConversationbulkactionsPortalidRegexInput;
		/** Ids of conversations to be deleted */
		ids?: ZohoSalesIQConversationbulkactionsConversationidlistInput;
	};
	'conversations.emailTranscript': {
		/** Unique identifier or name of the Zoho SalesIQ portal. */
		portalid: ZohoSalesIQConversationactionsPortalidRegexInput;
		/** Unique identifier of the conversation. */
		id: ZohoSalesIQConversationactionsIdRegexInput;
		/** cc address */
		cc_address?: ZohoSalesIQConversationactionsEmailarrayInput;
		/** conversation data */
		data?: string;
		/** Support From Address */
		support_from_address?: ZohoSalesIQConversationactionsEmailRegexInput;
		/** mail attachment details */
		attachment_details?: ZohoSalesIQConversationactionsAttachlistInput;
		/** Subject of the mail */
		subject?: string;
		/** Email address of the recipient */
		to_address?: ZohoSalesIQConversationactionsEmailarrayInput;
		/** Email Template Id */
		template_id?: string;
		/** type of the mail */
		type?: ZohoSalesIQConversationactionsMissedreplyRegexInput;
		/** Closed Status */
		close?: boolean;
		/** From mail address */
		from_address?: ZohoSalesIQConversationactionsEmailRegexInput;
		/** Content of the mail */
		content?: string;
		/** to include chat transcript in mail */
		include_transcript?: boolean;
	};
	'conversations.export': {
		/** Unique identifier of the Zoho SalesIQ portal */
		portalid: ZohoSalesIQConversationexportPortalidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationexportIdRegexInput;
		/** Password passed for Export Protection */
		password?: ZohoSalesIQConversationexportStringandnumonlyRegexInput;
		/** conversation data */
		data?: string;
		/** format of the data */
		format?: string;
	};
	'conversations.exportList': {
		/** to get pending transfer details */
		transfer_details?: boolean;
		/** participant's ids */
		participant_ids?: ZohoSalesIQConversationexportMultiplelongRegexInput;
		/** to sort the conversations for exporting */
		sort_by?: string;
		/** Attender ids */
		attender_id?: ZohoSalesIQConversationexportMultiplelongRegexInput;
		/** to filter conversations after the specified start time */
		from_time?: number;
		/** Password for export protection */
		password?: string;
		/** limit level */
		limit?: number;
		/** inorder to include attender in participants */
		include_attender?: string;
		/** to filter chats attender based */
		attender_type?: string;
		/** App ids */
		app_id?: ZohoSalesIQConversationexportMultiplelongRegexInput;
		/** to filter conversations based on the anon id */
		lead_ids?: ZohoSalesIQConversationexportMultiplelongRegexInput;
		/** sorting order */
		sort_order?: string;
		/** email of the visitor */
		email?: ZohoSalesIQConversationexportEmailRegexInput;
		/** Tag ids */
		tag_ids?: ZohoSalesIQConversationexportMultiplelongRegexInput;
		/** to filter conversations based on the company id */
		company_id?: number;
		/** department id */
		department_id?: ZohoSalesIQConversationexportMultiplelongRegexInput;
		/** Timezone offset for the export */
		timezone_offset?: number;
		/** inorder to include support thread */
		include_thread?: string;
		/** File format */
		format: string;
		/** index value for the starting conversation */
		index?: number;
		/** to filter conversations based on the contact id */
		contact_ids?: ZohoSalesIQConversationexportMultiplelongRegexInput;
		/** to filter based on integration status */
		integration_status?: string;
		/** Comparator used to filter conversations based on the frt of agent */
		comparator?: string;
		/** to filter conversations based on the frt of agent */
		first_response_time?: number;
		/** to filter the conversation based on the visitor channels */
		channels?: string;
		/** Assigned or unassigned chat */
		chat_assignment?: string;
		/** Unique identifier of the Zoho SalesIQ portal */
		portalid: ZohoSalesIQConversationexportPortalidRegexInput;
		/** Monitor's ids */
		monitor_ids?: ZohoSalesIQConversationexportMultiplelongRegexInput;
		/** Page Number */
		page?: number;
		/** Filter conversations by tag status */
		tag_status?: ZohoSalesIQConversationexportUntaggedRegexInput;
		/** to filter conversations before the specified end time */
		to_time?: number;
		/** Status of conversation */
		status?: string;
		/** Visitor type filter */
		visitor_type?: string;
	};
	'conversations.getTranslatedMessages': {
		/** Unique identifier of the Zoho SalesIQ portal */
		portalid: ZohoSalesIQConverationtranslationPortalidRegexInput;
		/** source language */
		source_language?: ZohoSalesIQConverationtranslationLanguagecodeRegexInput;
		/** language to be translated to */
		target_language?: ZohoSalesIQConverationtranslationLanguagecodeRegexInput;
		/** Unique numeric identifier of the conversation */
		id: ZohoSalesIQConverationtranslationIdRegexInput;
		/** text to be translated */
		message?: string;
		/** to time */
		to_time?: number;
		/** From time */
		from_time?: number;
	};
	'conversations.initiateProactive': {
		/** Unique identifier or name of the Zoho SalesIQ portal. */
		portalid: ZohoSalesIQConversationactionsPortalidRegexInput;
		/** Which department chat will be initiated */
		department_id?: string;
		/** Resource. */
		resource?: ZohoSalesIQConversationactionsSendResourceMessageInput;
		/** WMS session Id */
		session_id?: string;
		/** Visitor's Last name */
		last_name?: string;
		/** Array of resources (articles, FAQs, canned messages, or text) to share. */
		resources?: Array<ZohoSalesIQConversationactionsSendResourceMessageInput>;
		/** Uniq visitor Id */
		uvid?: string;
		/** Auto Trigger Support */
		trigger?: boolean;
		/** Proactive Message */
		message?: string;
		/** Canned message to send in the conversation. */
		canned_message?: ZohoSalesIQConversationactionsSendCannedMessageInput;
		/** Name of the visitor */
		name?: string;
		/** Uniq Id from client */
		client_message_id?: ZohoSalesIQConversationactionsUtsuuidRegexInput;
		/** Salutation of the Visitor */
		salutation?: ZohoSalesIQConversationactionsSalutationRegexInput;
		/** Visitor's First name */
		first_name?: string;
	};
	'conversations.inviteOperatorTo': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationoperationPortalidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationoperationIdRegexInput;
		/** Invite notes */
		note?: string;
		/** id of invited operator */
		operator_id?: string;
	};
	'conversations.reassign': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationoperationPortalidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationoperationIdRegexInput;
		/** Reassign notes */
		note?: string;
		/** assign department id */
		department_id?: string;
		/** assign operator id */
		operator_id?: string;
	};
	'conversations.reopen': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationoperationPortalidRegexInput;
		/** Placeholders to be replaced in the channels template */
		placeholders?: Array<ZohoSalesIQConversationoperationTemplatePlaceholderInput>;
		/** Session ID */
		session_id?: ZohoSalesIQConversationoperationWmssidRegexInput;
		/** Uniq Id from client */
		client_message_id?: ZohoSalesIQConversationoperationUtsuuidRegexInput;
		/** Channels Template Id For Reopen */
		template_id?: number;
		/** Comment given for chat reopen using file */
		comment?: ZohoSalesIQConversationoperationCleartextampersandRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationoperationIdRegexInput;
		/** Channels Template Translation Id for Reopen */
		translation_id?: string;
		/** The resource value */
		resource?: ZohoSalesIQConversationoperationSendResourceMessageInput;
		/** Placeholders to be replaced in the channels template */
		bodyPlaceholders?: Array<ZohoSalesIQConversationoperationTemplatePlaceholderInput>;
		/** Session ID */
		bodySession_id?: ZohoSalesIQConversationoperationWmssidRegexInput;
		/** The messages value */
		messages?: Array<ZohoSalesIQConversationoperationSendResourceMessageInput>;
		/** Unique Visitor ID */
		uvid?: ZohoSalesIQConversationoperationCleartextampersandRegexInput;
		/** Uniq Id from client */
		bodyClient_message_id?: ZohoSalesIQConversationoperationUtsuuidRegexInput;
		/** Channels Template Id For Reopen */
		bodyTemplate_id?: string;
		/** Message to be sent in the conversation open */
		message?: string;
	};
	'conversations.scheduleClose': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationoperationPortalidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationoperationIdRegexInput;
		/** Duration in seconds after which the conversation will be automatically closed. Example: 90 for 90 seconds. The server may expect a specific field name or type -- see the working example payload. */
		timer: number;
	};
	'conversations.shareFile': {
		/** reply message id */
		reply_id?: string;
		/** Unique identifier or name of the Zoho SalesIQ portal. */
		portalid: ZohoSalesIQConversationactionsPortalidRegexInput;
		/** session id */
		session_id?: ZohoSalesIQConversationactionsWmssidRegexInput;
		/** Comments for the files being uploaded */
		comment?: string;
		/** Unique identifier of the conversation. */
		id: ZohoSalesIQConversationactionsIdRegexInput;
		/** File upload field: file */
		file?: FileInput;
	};
	'conversations.translateMessages': {
		/** Unique identifier of the Zoho SalesIQ portal */
		portalid: ZohoSalesIQConverationtranslationPortalidRegexInput;
		/** Unique numeric identifier of the conversation */
		id: ZohoSalesIQConverationtranslationIdRegexInput;
		/** source language */
		source_language?: string;
		/** language to be translated to */
		target_language?: string;
		/** Multiple messsages */
		messages?: ZohoSalesIQConverationtranslationResourcesmessagelistInput;
		/** text to be translated */
		message?: string;
	};
	'conversations.updateCustomInfo': {
		/** Unique identifier or name of the Zoho SalesIQ portal. */
		portalid: ZohoSalesIQConversationactionsPortalidRegexInput;
		/** Unique identifier of the conversation. */
		id: ZohoSalesIQConversationactionsIdRegexInput;
		/** Custom visitor information key-value pairs. All fields below are user-writable. Read-only fields (isCustomInfo, dateInMilli) are excluded. */
		customer_info?: {
			/** City name of the visitor. */
			City?: string;
			/** State or region of the visitor. */
			State?: string;
			/** ISO country code of the visitor (e.g., US, IN). */
			countryCode?: string;
			/** Full country name of the visitor. */
			country?: string;
			/** County or district of the visitor. */
			county?: string;
			/** Primary street address of the visitor. */
			streetAddress?: string;
			/** Street prefix (e.g., N, S, E, W). */
			streetPrefix?: string;
			/** Street suffix (e.g., Ave, St, Blvd). */
			streetSuffix?: string;
			/** Street name of the visitor address. */
			streetName?: string;
			/** Secondary address line (e.g., Apt, Suite). */
			secondaryAddress?: string;
			/** City suffix. */
			citySuffix?: string;
			/** City prefix. */
			cityPrefix?: string;
			/** Abbreviated state code (e.g., CA, NY). */
			stateAbbr?: string;
			/** Postal/ZIP code of the visitor. */
			zipCode?: string;
			/** Geographic latitude coordinate. */
			latitude?: string;
			/** Geographic longitude coordinate. */
			longitude?: string;
			/** Client URL from which the visitor accessed the chat. */
			clientUrl?: string;
			/** Source of the chat widget. */
			widgetSrc?: string;
		};
	};
	'conversations.updateVisitorIn': {
		/** Unique identifier or name of the Zoho SalesIQ portal. */
		portalid: ZohoSalesIQConversationactionsPortalidRegexInput;
		/** Unique identifier of the conversation. */
		id: ZohoSalesIQConversationactionsIdRegexInput;
		/** Visitor's phone number */
		phone?: ZohoSalesIQConversationactionsFaxRegexInput;
		/** Newsletter subscription by the visitor */
		subscribe?: boolean;
		/** Phone area code */
		area_code?: ZohoSalesIQConversationactionsDialingCodeRegexInput;
		/** Is merge allowed for the visitor */
		is_merge_allowed?: boolean;
		/** Visitor's Last name */
		last_name?: string;
		/** Salutation of the Visitor */
		salutation?: ZohoSalesIQConversationactionsSalutationRegexInput;
		/** Visitor's First name */
		first_name?: string;
		/** Visitor's Email */
		email?: ZohoSalesIQConversationactionsEmailRegexInput;
		/** Visitor's phone dialing code */
		phone_dialing_code?: ZohoSalesIQConversationactionsDialingCodeRegexInput;
	};
	'departments.addOperatorsTo': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQDepartmentsScreennameInput;
		/** Unique identifier of the department */
		department_id: ZohoSalesIQDepartmentsResourceIdInput;
		/** Array of operator IDs to add to the department */
		ids: Array<string>;
	};
	'departments.create': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQDepartmentsScreennameInput;
		/** Array of operator IDs to assign to this department (at least one required) */
		operators: Array<string>;
		/** Name of the department */
		name: string;
		/** Whether the department should be publicly visible */
		is_public?: 'true' | 'false';
		/** Description of the department */
		description?: string;
		email_configurations?: ZohoSalesIQDepartmentsEmailConfigurationsInput;
		/** Display name for the department */
		display_name?: string;
	};
	'departments.delete': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQDepartmentsScreennameInput;
		/** Unique identifier of the department to delete */
		department_id: ZohoSalesIQDepartmentsResourceIdInput;
		/** ID of the department to which the deleted department's properties will be migrated */
		configure_to: ZohoSalesIQDepartmentsResourceIdInput;
	};
	'departments.disable': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQDepartmentsScreennameInput;
		/** Unique identifier of the department to disable */
		department_id: ZohoSalesIQDepartmentsResourceIdInput;
	};
	'departments.enable': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQDepartmentsScreennameInput;
		/** Unique identifier of the department to enable */
		department_id: ZohoSalesIQDepartmentsResourceIdInput;
	};
	'departments.get': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQDepartmentsScreennameInput;
		/** Unique identifier of the department */
		department_id: ZohoSalesIQDepartmentsResourceIdInput;
	};
	'departments.getPresence': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQDepartmentsScreennameInput;
		/** Unique identifier of the department */
		department_id: ZohoSalesIQDepartmentsResourceIdInput;
	};
	'departments.list': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQDepartmentsScreennameInput;
		/** Server timestamp (in milliseconds) of the last sync. Returns only departments modified after this time. */
		last_sync_time?: number;
		/** Page number for pagination. Starts from 1. Each page returns up to 20 departments. */
		index?: number;
	};
	'departments.operators.remove': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQDepartmentsScreennameInput;
		/** Unique identifier of the department */
		department_id: ZohoSalesIQDepartmentsResourceIdInput;
		/** Comma-separated list of operator IDs to remove from the department */
		ids: string;
	};
	'departments.update': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQDepartmentsScreennameInput;
		/** Unique identifier of the department to update */
		department_id: ZohoSalesIQDepartmentsResourceIdInput;
		/** Updated list of operator IDs assigned to this department */
		operators?: Array<string>;
		/** Updated department name */
		name?: string;
		/** Updated visibility setting */
		is_public?: 'true' | 'false';
		/** Updated description */
		description?: string;
		email_configurations?: ZohoSalesIQDepartmentsEmailConfigurationsInput;
		/** Updated display name */
		display_name?: string;
	};
	'emailTemplates.createEmailTemplate': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQEmailtemplatesScreennameInput;
		/** If true, associates the template with all apps (brands) */
		associated_with_all_apps?: boolean;
		/** Visibility scope - 'organization' for all operators, 'department' for specific departments, 'operator' for owner only */
		visibility?: 'organization' | 'department' | 'operator';
		/** Subject line of the email template (max 150 characters) */
		subject?: string;
		/** App (brand) IDs to associate the template with (max 100) */
		app_ids?: Array<string>;
		/** Sender email address for emails sent using this template */
		from?: string;
		/** Default recipient email addresses (max 5) */
		to?: Array<string>;
		/** HTML content body of the email template (max 100,000 characters). Supports merge fields like {{visitor.name}}, {{operator.name}}, etc. */
		content?: string;
		/** Whether the template should be active and available for use */
		enabled?: boolean;
		/** Department IDs to associate the template with (required when visibility is 'department', max 100) */
		department_ids?: Array<string>;
	};
	'emailTemplates.getEmailTemplate': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQEmailtemplatesScreennameInput;
		/** The unique identifier of the email template. */
		template_id: string;
		/** View mode for the template content. 'editor' returns the raw template with merge fields; 'visitor' returns the template with merge fields resolved for a specific visitor. */
		view_mode?: 'editor' | 'visitor';
		/** Visitor ID to resolve merge fields when view_mode is 'visitor'. */
		visitor_id?: string;
	};
	'emailTemplates.updateEmailTemplate': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQEmailtemplatesScreennameInput;
		/** The unique identifier of the email template to update. */
		template_id: string;
		/** If true, associates the template with all apps (brands) */
		associated_with_all_apps?: boolean;
		/** Visibility scope - 'organization' for all operators, 'department' for specific departments, 'operator' for owner only */
		visibility?: 'organization' | 'department' | 'operator';
		/** Subject line of the email template (max 150 characters) */
		subject?: string;
		/** App (brand) IDs to associate the template with (max 100) */
		app_ids?: Array<string>;
		/** Sender email address for emails sent using this template */
		from?: string;
		/** Default recipient email addresses (max 5) */
		to?: Array<string>;
		/** HTML content body of the email template (max 100,000 characters). Supports merge fields like {{visitor.name}}, {{operator.name}}, etc. */
		content?: string;
		/** Whether the template should be active and available for use */
		enabled?: boolean;
		/** Department IDs to associate the template with (required when visibility is 'department', max 100) */
		department_ids?: Array<string>;
	};
	'faq.addTranslationFollowup': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQFaqScreennameRegexInput;
		/** Path parameter: faq_id. */
		faq_id: ZohoSalesIQFaqFaqIdRegexInput;
		/** Path parameter: language_code. */
		language_code: ZohoSalesIQFaqLanguageCodeRegexInput;
		/** Request field: resource_type. */
		resource_type?: string;
		/** Request field: language_id. */
		language_id?: string;
		/** Request field: article_id. */
		article_id?: string;
	};
	'faq.create': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQFaqScreennameRegexInput;
		/** Request field: answer. */
		answer?: string;
		/** Request field: department_id. */
		department_id?: string;
		/** Request field: category_id. */
		category_id?: string;
		/** Request field: type. */
		type?: string;
		/** Request field: channels. */
		channels?: Array<string>;
		/** Request field: language_id. */
		language_id?: string;
		/** Request field: questions. */
		questions?: Array<{
			/** Request field: question. */
			question?: string;
			/** Request field: default. */
			default?: boolean;
		}>;
		/** Request field: published. */
		published?: boolean;
		/** Request field: response_type. */
		response_type?: string;
	};
	'faq.createTranslationQuestion': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQFaqScreennameRegexInput;
		/** Path parameter: faq_id. */
		faq_id: ZohoSalesIQFaqFaqIdRegexInput;
		/** Path parameter: language_code. */
		language_code: ZohoSalesIQFaqLanguageCodeRegexInput;
		/** Request field: questions. */
		questions?: Array<{
			/** Request field: question. */
			question?: string;
		}>;
	};
	'faq.deleteMany': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQFaqScreennameRegexInput;
		/** Path parameter: faq_id. */
		faq_id: ZohoSalesIQFaqFaqIdRegexInput;
		/** List of questions to add to the FAQ. */
		questions?: Array<ZohoSalesIQFaqQuestionAddInput>;
	};
	'faq.downloadTranslationAttachment': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQFaqScreennameRegexInput;
		/** Path parameter: faq_id. */
		faq_id: ZohoSalesIQFaqFaqIdRegexInput;
		/** Path parameter: language_code. */
		language_code: ZohoSalesIQFaqLanguageCodeRegexInput;
		/** Path parameter: attachment_id. */
		attachment_id: ZohoSalesIQFaqAttachmentIdRegexInput;
	};
	'faq.getFaqdetails': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQFaqScreennameRegexInput;
		/** Path parameter: faq_id. */
		faq_id: ZohoSalesIQFaqFaqIdRegexInput;
		/** Path parameter: language_code. */
		language_code: ZohoSalesIQFaqLanguageCodeRegexInput;
	};
	'faq.updateTranslation': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQFaqScreennameRegexInput;
		/** Path parameter: faq_id. */
		faq_id: ZohoSalesIQFaqFaqIdRegexInput;
		/** Path parameter: language_code. */
		language_code: ZohoSalesIQFaqLanguageCodeRegexInput;
		/** Request field: answer. */
		answer?: string;
		/** Request field: department_id. */
		department_id?: string;
		/** Request field: category_id. */
		category_id?: string;
		/** Request field: type. */
		type?: string;
		/** Request field: channels. */
		channels?: Array<string>;
		/** Request field: questions. */
		questions?: Array<{
			/** Request field: question. */
			question?: string;
			/** Request field: default. */
			default?: boolean;
			/** Request field: id. */
			id?: string;
		}>;
		/** Request field: published. */
		published?: boolean;
		/** Request field: response_type. */
		response_type?: string;
	};
	'faq.uploadTranslationAttachment': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQFaqScreennameRegexInput;
		/** Path parameter: faq_id. */
		faq_id: ZohoSalesIQFaqFaqIdRegexInput;
		/** Path parameter: language_code. */
		language_code: ZohoSalesIQFaqLanguageCodeRegexInput;
		/** Attachment file to upload for the FAQ translation. */
		file?: FileInput;
	};
	'faqCategories.createFaqCategory': {
		/** Path parameter: screenname. */
		screenname: string;
		/** Request field: name. */
		name?: string;
		/** Request field: department_id. */
		department_id?: string;
		/** Request field: language_id. */
		language_id?: string;
	};
	'faqCategories.getFaqCategory': {
		/** Path parameter: screenname. */
		screenname: string;
		/** Path parameter: faqcategory_id. */
		faqcategory_id: string;
		/** To filter by language */
		language_id?: number;
		/** To include child category details */
		include_children?: boolean;
	};
	'faqCategories.updateFaqCategory': {
		/** Path parameter: screenname. */
		screenname: string;
		/** Path parameter: faqcategory_id. */
		faqcategory_id: string;
		/** Request field: name_translations. */
		name_translations?: Array<{
			/** Request field: language_id. */
			language_id?: string;
			/** Request field: name. */
			name?: string;
		}>;
		/** Request field: enabled. */
		enabled?: boolean;
		/** Request field: order. */
		order?: number;
	};
	'faqLanguages.getFaqLanguages': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQFaqlanguagesScreennameRegexInput;
	};
	'faqLanguages.updateFaqLanguage': {
		/** Path parameter: screenname. */
		screenname: ZohoSalesIQFaqlanguagesScreennameRegexInput;
		/** Path parameter: faqlanguage_id. */
		faqlanguage_id: ZohoSalesIQFaqlanguagesFaqlanguageIdRegexInput;
		/** Set to true to make this language the default. */
		default?: boolean;
		/** Language status. Allowed values: enabled, disabled. */
		status?: string;
	};
	'feedback.exportsFeedbacks': {
		/** Tag ids */
		tag_ids?: ZohoSalesIQFeedbackMultiplelongRegexInput;
		/** Start time of the data range */
		timezone_offset?: number;
		/** app ID */
		app_ids?: ZohoSalesIQFeedbackMultiplelongRegexInput;
		/** End time of the data range */
		end_time?: number;
		/** Export file format */
		format: string;
		/** Page number of the list */
		index?: number;
		/** Email Address of the visitor */
		visitor_email?: ZohoSalesIQFeedbackEmailRegexInput;
		/** department ID */
		department_ids?: ZohoSalesIQFeedbackMultiplelongRegexInput;
		/** Start time of the data range */
		start_time?: number;
		/** Password for the exported file */
		password?: string;
		/** operator ID */
		operator_ids?: ZohoSalesIQFeedbackMultiplelongRegexInput;
		/** Rating value for the chat */
		ratings?: ZohoSalesIQFeedbackRestRatingsRegexInput;
		/** Unique identifier of the Zoho SalesIQ portal */
		portalid: ZohoSalesIQFeedbackPortalidRegexInput;
		/** Limit value for the results */
		limit?: number;
		/** Filter by tag status; use untagged to retrieve entries without tags */
		tag_status?: ZohoSalesIQFeedbackUntaggedRegexInput;
	};
	'feedback.get': {
		/** Unique identifier of the Zoho SalesIQ portal */
		portalid: ZohoSalesIQFeedbackPortalidRegexInput;
		/** Unique identifier of the feedback entry */
		feedbackid: ZohoSalesIQFeedbackFeedbackidRegexInput;
	};
	'feedback.getFeedBackChat': {
		/** Start time of the feedback thread */
		start_time?: number;
		/** Unique identifier of the Zoho SalesIQ portal */
		portalid: ZohoSalesIQFeedbackPortalidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQFeedbackIdRegexInput;
	};
	'feedback.listFeedbacks': {
		/** way of listing feedback */
		list_by?: string;
		/** Tag ids */
		tag_ids?: ZohoSalesIQFeedbackMultiplelongRegexInput;
		/** Start time of the data range */
		timezone_offset?: number;
		/** app ID */
		app_ids?: ZohoSalesIQFeedbackMultiplelongRegexInput;
		/** End time of the data range */
		end_time?: number;
		/** Page number of the list */
		index?: number;
		/** sort by */
		sort_by?: ZohoSalesIQFeedbackCtimeRegexInput;
		/** Email Address of the visitor */
		visitor_email?: ZohoSalesIQFeedbackEmailRegexInput;
		/** department ID */
		department_ids?: ZohoSalesIQFeedbackMultiplelongRegexInput;
		/** Conversation id(s) */
		conversation_ids?: ZohoSalesIQFeedbackMultiplelongRegexInput;
		/** Start time of the data range */
		start_time?: number;
		/** operator ID */
		operator_ids?: ZohoSalesIQFeedbackMultiplelongRegexInput;
		/** Rating value for the chat */
		ratings?: ZohoSalesIQFeedbackAllRatingsRegexInput;
		/** Unique identifier of the Zoho SalesIQ portal */
		portalid: ZohoSalesIQFeedbackPortalidRegexInput;
		/** Limit value for the results */
		limit?: number;
		/** Filter by tag status; use untagged to retrieve entries without tags */
		tag_status?: ZohoSalesIQFeedbackUntaggedRegexInput;
		/** sorting order */
		sort_order?: string;
		/** The ID of the visitor */
		visitorid?: number;
	};
	'integrations.addTicket': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** Name of the integration (e.g., zohodesk) */
		integration_name: string;
		/** SalesIQ conversation ID to link with the ticket */
		conversation_id?: string;
		/** Department ID in the integrated Desk account */
		support_department_id?: string;
		/** Ticket priority level */
		priority?: string;
		/** Ticket classification */
		classification?: string;
		/** Initial ticket status */
		status?: string;
		/** The App ID (brand) of SalesIQ */
		brand_id?: string;
	};
	'integrations.associateTicket': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** Name of the integration */
		integration_name: string;
		/** ID of the ticket to associate */
		ticket_id: number;
		/** SalesIQ conversation ID */
		conversation_id?: string;
		/** The App ID (brand) of SalesIQ */
		brand_id?: string;
	};
	'integrations.authenticate': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** Name of the integration to authenticate */
		integration_name: string;
		/** API token for third-party integrations */
		apitoken?: string;
		/** Portal name for the integrated service */
		portal_name?: string;
		/** Account ID to authenticate */
		account_id?: string;
		/** Token ID */
		token_id?: string;
		/** Organization ID */
		org_id?: string;
		/** Sub-domain of the integrated service */
		sub_domain?: string;
		/** User region for Azure multiple services */
		location?: string;
		/** Organization name (e.g., for OpenAI) */
		org_name?: string;
		/** Integration owner email */
		email?: string;
		/** ZSC key for authentication */
		key?: string;
	};
	'integrations.get': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** Name of the integration (e.g., zohocrm, zohodesk, zohocampaigns, zohobooking, salesforce, openai) */
		integration_name: string;
	};
	'integrations.getAccounts': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** Name of the integration */
		integration_name: string;
		/** Authentication type for actions in the integrated service */
		user_type?: 'current_user' | 'integration_owner';
	};
	'integrations.getAppFields': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** Name of the integration */
		integration_name: string;
		/** Type of app fields to retrieve */
		field_type: 'department' | 'list' | 'ticket';
		/** Page number for pagination (1-10000) */
		index?: number;
		/** Number of records per page (1-100) */
		limit?: number;
		/** The department ID in Zoho Desk */
		desk_departmentid?: number;
		/** The App ID (brand) of SalesIQ */
		brand_id?: number;
	};
	'integrations.getAppUsers': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** Name of the integration */
		integration_name: string;
	};
	'integrations.getAppointment': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** Name of the integration (e.g., zohobooking) */
		integration_name: string;
		/** ID of the appointment to retrieve */
		appointment_id: string;
	};
	'integrations.getConversation': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** ID of the conversation */
		conversation_id: number;
		/** Integration service name */
		service: string;
		/** Additional integration data */
		integration_data?: string;
	};
	'integrations.getConversationData': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** ID of the conversation */
		conversation_id: number;
		/** Name of the integration (e.g., zohobooking) */
		integration_name: string;
		/** Integration action or workspace identifier */
		action: string;
		/** Start time for booking query */
		from_time?: number;
		/** End time for booking query */
		to_time?: number;
		/** Service ID of the booking workspace */
		service_id?: string;
		/** Staff ID of the booking workspace */
		staff_id?: string;
	};
	'integrations.getDepartments': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** Name of the integration */
		integration_name: string;
		/** The App ID (brand) of SalesIQ */
		brand_id: number;
	};
	'integrations.getTicket': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** Name of the integration (e.g., zohodesk) */
		integration_name: string;
		/** ID of the ticket to retrieve */
		ticket_id: number;
		/** Additional data to include in the response */
		include?: string;
		/** Associated conversation ID */
		conversation_id?: number;
		/** The App ID (brand) of SalesIQ */
		brand_id?: number;
	};
	'integrations.getWorkspaces': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** Name of the integration (e.g., zohobooking) */
		integration_name: string;
	};
	'integrations.updateApp': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** Name of the integration */
		integration_name: string;
		/** ID of the app to update */
		app_id: number;
		/** Whether to add or delete a Desk category */
		mode?: 'add' | 'delete';
		/** Zoho Booking workspace ID */
		workspace_id?: string;
		/** External category ID */
		category_id?: string;
		/** App ID in SalesIQ */
		id?: string;
		/** Enable or disable the app */
		enabled?: boolean;
	};
	'integrations.updateBrandOrgMapping': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** Name of the integration */
		integration_name: string;
		/** The App ID (brand) of SalesIQ */
		brand_id: number;
		/** Workspace ID (e.g., for Freshservice) */
		workspace_id?: string;
		/** Organization/portal ID of the integrated service */
		portal_id?: string;
	};
	'integrations.updateConfig': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** Name of the integration to update */
		integration_name: string;
		/** Sync articles from Desk */
		sync_article?: boolean;
		/** Push visits to Salesforce */
		push_visit?: 'true' | 'false';
		/** Translation mode for the integration */
		translation_mode?: 'auto' | 'manual';
		/** Status for attended chat requests */
		attended_request_status?: 'open' | 'closed' | 'pending';
		/** Which chats to convert as requests in Desk */
		convert_as_request?: 'all' | 'attended' | 'missed' | 'none';
		/** Sync conversation tags */
		sync_tags?: boolean;
		/** Push chat summary to integration */
		push_chat_summary?: boolean;
		/** Push call logs to integration */
		push_calllog?: boolean;
		/** Enable or disable the integration */
		enabled?: boolean;
		/** The App ID (brand) of SalesIQ */
		brand_id?: string;
		/** Push visitor feedback from chats */
		push_visitor_feedback?: boolean;
		/** Workspace ID for Analytics integration */
		workspace_id?: string;
		/** Whether to push chat transcript to CRM */
		attach_transcript?: boolean;
		/** Article sync frequency */
		article_sync_frequency?: 'Daily' | 'Weekly' | 'Monthly';
		/** Task due date setting */
		followup_task_on?:
			| 'none'
			| 'today'
			| 'tomorrow'
			| 'this_week'
			| 'next_week';
		/** Department selection mode */
		departments_selected?: 'all' | 'custom';
		/** Push visitors to CRM as lead or contact */
		add_new_visitor_as?: 'lead' | 'contact';
	};
	'integrations.updateConversationAction': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** ID of the conversation */
		conversation_id: number;
		/** Name of the integration */
		integration_name: string;
		/** Integration action to perform */
		action: string;
		/** Title for the booking */
		booking_title?: string;
		/** Zoho Projects project ID */
		projects_id?: string;
		/** CRM Calendar booking appointment ID */
		appointment_id?: string;
		/** Visitor's timezone for booking */
		time_zone?: string;
		/** Zoho Projects task/issue ID */
		entity_id?: string;
		/** Appointment start date/time */
		from_time?: string;
		/** Who initiated the integration operation */
		initiator_type: 'visitor' | 'agent';
		/** Booking ID from the booking integration */
		booking_id?: string;
		/** Zoho Projects entity type */
		entity_type?: 'tasks' | 'issues';
		/** Staff ID for booking integration */
		staff_id?: string;
		/** Service ID for booking integration */
		service_id?: string;
		/** Survey ID */
		chat_survey_id?: string;
		/** Conversation message ID */
		msg_id?: string;
		/** CRM Calendar booking form ID */
		booking_form_id?: string;
		/** Booking operation callback */
		operation?: 'booked' | 'rescheduled' | 'canceled';
	};
	'integrations.updateConversationSubAction': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** ID of the conversation */
		conversation_id: number;
		/** Name of the integration */
		integration_name: string;
		/** Integration action */
		action: string;
		/** Integration sub-action to perform */
		subaction: string;
		/** Booking ID from the booking integration */
		booking_id?: string;
		/** List of staff IDs */
		staff_ids?: Array<string>;
		/** Title for the booking */
		booking_title?: string;
		/** Bookings embed URL */
		embed_url?: string;
		/** CRM Calendar booking appointment ID */
		appointment_id?: string;
		/** List of service IDs */
		service_ids?: Array<string>;
		/** Conversation message ID */
		msg_id?: string;
		/** Visitor's timezone for booking */
		time_zone?: string;
		/** Start date/time for rescheduling */
		from_time?: string;
	};
	'integrations.updateDepartment': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** Name of the integration */
		integration_name: string;
		/** ID of the department to update */
		department_id: number;
		/** External category ID for article sync */
		external_category_id?: string;
		/** Zia bot ID for the department */
		zia_bot_id?: string;
		/** Answer bot configuration */
		answer_bot?:
			| 'only_bot'
			| 'first_choice'
			| 'second_choice'
			| 'do_not_support';
		/** Department ID in the integrated service */
		integration_department_id?: string;
		/** Apply survey department mapping to all other departments */
		apply_to_all?: boolean;
		/** Department ID to update */
		id?: string;
		/** Enable or disable the department in the integration */
		enabled?: boolean;
		/** Department integration status */
		status?: 'active' | 'no_integration' | 'choose_on_demand' | 'read_only';
		/** The App ID (brand) of SalesIQ */
		brand_id?: string;
	};
	'integrations.updateMailingList': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** Name of the integration (e.g., zohocampaigns) */
		integration_name: string;
		/** Dynamic campaign list period */
		period: '0' | '1' | '2';
		/** From email address */
		from_email?: string;
		/** Email subject */
		subject?: string;
		/** Mailing list name */
		listname?: string;
		/** From name */
		from_name?: string;
	};
	'integrations.updateOperator': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** Name of the integration */
		integration_name: string;
		/** ID of the operator to update */
		operator_id: number;
		/** Operator status in the integration */
		status: 'enabled' | 'disabled';
	};
	'integrations.updateTicket': {
		screenname: ZohoSalesIQIntegrationsScreennameInput;
		/** Name of the integration */
		integration_name: string;
		/** ID of the ticket to update */
		ticket_id: number;
		/** The App ID (brand) of SalesIQ */
		brand_id?: string;
	};
	'leads.createCustomView': {
		/** SalesIQ portal (organization) screen name (slug). Lowercase alphanumeric with underscores; must start and end with a letter or digit. */
		screenname: ZohoSalesIQLeadsScreennameRegexInput;
		/** Array of up to 25 filter rule groups. All groups are AND-ed together to form the final filter. Each group contains one or more OR-ed conditions. See rest_format_rule -> rest_condition_group for the condition structure. */
		and_criteria?: Array<ZohoSalesIQLeadsRestFormatRuleInput>;
		/** [Optional] Set to true to make this view aggregate records across all brands. Mutually exclusive with app_id. */
		all_apps?: boolean;
		/** Internal view ID - system-assigned on create. Provide this on PUT to confirm the view being updated. Do not set on POST. */
		view_id?: string;
		/** Display name of the view (e.g. 'High-value leads this week'). Shown in the People module view switcher. Required on create. */
		name?: string;
		/** Field to sort the view's result list by. Allowed values: frequency (visit count), time_on_site (total time), last_interaction_time (most recent visit/chat), lead_score (engagement score). */
		sort_by?: string;
		/** Whether this view should be set as the default view for the module. Only one view can be default at a time; setting this to true will unset the previous default. */
		is_default?: boolean;
		/** [Optional] Brand (app) ID to scope this view to a specific brand. When set, the view will only show records from this brand. */
		app_id?: string;
	};
	'leads.createNew': {
		/** SalesIQ portal (organization) screen name (slug). Lowercase alphanumeric with underscores; must start and end with a letter or digit. */
		screenname: ZohoSalesIQLeadsScreennameRegexInput;
		/** Primary email address of the visitor. Used as the main identifier for deduplication. Must be a valid email format (e.g. user@example.com). */
		primary_email_id?: ZohoSalesIQLeadsEmailRegexInput;
		/** Secondary/alternate phone number as a structured object. See people_phone_map template. */
		secondary_phone?: ZohoSalesIQLeadsPeoplePhoneMapInput;
		/** Acquisition channel via which this visitor was created. Allowed values: website, mobile, facebook, instagram, whatsapp, emailsignature, ios, android, line, wechat, googlebusinessmessages. */
		channel?: string;
		/** Last name of the visitor. Combined with first_name to form the display name. */
		last_name?: string;
		/** Honorific prefix for the visitor's name. Allowed values: Dr, Prof, Mr, Ms, Mrs, None. */
		salutation?: ZohoSalesIQLeadsSalutationRegexInput;
		/** Secondary/alternate email address of the visitor. Stored alongside the primary email for additional contact options. */
		secondary_email_id?: ZohoSalesIQLeadsEmailRegexInput;
		/** First name of the visitor. Combined with last_name to form the display name. */
		first_name?: string;
		/** Numeric ID of the brand (app/portal) to associate this visitor with. Obtain brand IDs from the Brands settings API. If omitted, the default brand is used. */
		app_id?: string;
		/** Primary phone number as a structured object containing dialing_code, number, and optionally area_code. See people_phone_map template. */
		primary_phone?: ZohoSalesIQLeadsPeoplePhoneMapInput;
	};
	'leads.get': {
		/** SalesIQ portal (organization) screen name (slug). Lowercase alphanumeric with underscores; must start and end with a letter or digit. */
		screenname: ZohoSalesIQLeadsScreennameRegexInput;
		/** System-assigned unique numeric ID of the lead record. 1–19 digits. */
		lead_id: ZohoSalesIQLeadsLeadIdRegexInput;
	};
	'leads.update': {
		/** SalesIQ portal (organization) screen name (slug). Lowercase alphanumeric with underscores; must start and end with a letter or digit. */
		screenname: ZohoSalesIQLeadsScreennameRegexInput;
		/** System-assigned unique numeric ID of the lead record to update. 1–19 digits. */
		lead_id: ZohoSalesIQLeadsLeadIdRegexInput;
		/** Updated primary email address. If this matches another record and is_merge_allowed=true, the records will be merged. */
		primary_email_id?: ZohoSalesIQLeadsEmailRegexInput;
		/** Updated secondary/alternate phone number as a structured object. */
		secondary_phone?: ZohoSalesIQLeadsPeoplePhoneMapInput;
		/** Controls deduplication behaviour. Set to true to allow this record to be merged with another existing record if the updated email or phone matches. Defaults to false. */
		is_merge_allowed?: boolean;
		/** Updated last name of the visitor. */
		last_name?: string;
		/** Updated honorific prefix. Allowed values: Dr, Prof, Mr, Ms, Mrs, None. */
		salutation?: ZohoSalesIQLeadsSalutationRegexInput;
		/** Updated secondary/alternate email address. */
		secondary_email_id?: ZohoSalesIQLeadsEmailRegexInput;
		/** Updated first name of the visitor. */
		first_name?: string;
		/** Updated primary phone number as a structured object (dialing_code, number, area_code). */
		primary_phone?: ZohoSalesIQLeadsPeoplePhoneMapInput;
	};
	'leads.updateViews': {
		/** System-assigned unique numeric ID of the lead view to update. 1–19 digits. */
		leadviews_id: ZohoSalesIQLeadsLeadviewsIdRegexInput;
		/** SalesIQ portal (organization) screen name (slug). Lowercase alphanumeric with underscores; must start and end with a letter or digit. */
		screenname: ZohoSalesIQLeadsScreennameRegexInput;
		/** Array of up to 25 filter rule groups. All groups are AND-ed together to form the final filter. Each group contains one or more OR-ed conditions. See rest_format_rule -> rest_condition_group for the condition structure. */
		and_criteria?: Array<ZohoSalesIQLeadsRestFormatRuleInput>;
		/** [Optional] Set to true to make this view aggregate records across all brands. Mutually exclusive with app_id. */
		all_apps?: boolean;
		/** Internal view ID - system-assigned on create. Provide this on PUT to confirm the view being updated. Do not set on POST. */
		view_id?: string;
		/** Display name of the view (e.g. 'High-value leads this week'). Shown in the People module view switcher. Required on create. */
		name?: string;
		/** Field to sort the view's result list by. Allowed values: frequency (visit count), time_on_site (total time), last_interaction_time (most recent visit/chat), lead_score (engagement score). */
		sort_by?: string;
		/** Whether this view should be set as the default view for the module. Only one view can be default at a time; setting this to true will unset the previous default. */
		is_default?: boolean;
		/** [Optional] Brand (app) ID to scope this view to a specific brand. When set, the view will only show records from this brand. */
		app_id?: string;
	};
	'line.connectAccountToApp': {
		/** Portal screen name */
		screen_name: ZohoSalesIQLinechannelScreenNameRegexInput;
		/** Unique identifier of the app */
		app_id: string;
		/** Unique Line account identifier to connect */
		line_id: string;
		/** Line channel secret key for authenticating the Line account */
		line_secret: string;
	};
	'line.createChannelConfiguration': {
		/** Portal screen name */
		screen_name: ZohoSalesIQLinechannelScreenNameRegexInput;
		/** Unique identifier of the app */
		app_id: string;
	};
	'line.getChannelConfiguration': {
		/** Portal screen name */
		screen_name: ZohoSalesIQLinechannelScreenNameRegexInput;
		/** Unique identifier of the app */
		app_id: string;
	};
	'line.updateChannelConfiguration': {
		/** Portal screen name */
		screen_name: ZohoSalesIQLinechannelScreenNameRegexInput;
		/** Unique identifier of the app */
		app_id: string;
		/** Whether the Line channel should be enabled or disabled */
		enabled?: boolean;
		/** List of department IDs to associate with this Line channel */
		associated_departments?: Array<string>;
		/** Duration in seconds after which a missed chat is automatically closed */
		missed_chat_closure_time?:
			| '900'
			| '1800'
			| '3600'
			| '21600'
			| '43200'
			| '86400'
			| '172800'
			| '604800'
			| '2629440';
		chat_inactivity_rules?: ZohoSalesIQLinechannelChatInactivityRulesInput;
		/** Unique Line account identifier */
		line_id?: string;
		/** Line channel secret key */
		line_secret?: string;
	};
	'messages.downloadConversationAttachment': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationmessagesPortalidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationmessagesIdRegexInput;
		/** Unique identifier of the attachment */
		attachid: ZohoSalesIQConversationmessagesAttachidRegexInput;
	};
	'messages.editInConversation': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationmessagesPortalidRegexInput;
		/** Unique identifier of the message */
		msgid: ZohoSalesIQConversationmessagesMsgidRegexInput;
		/** Comments for the files being uploaded */
		comment?: string;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationmessagesIdRegexInput;
		/** Channels Template Translation Id for Reopen */
		translation_id?: string;
		/** message type */
		operation_type?: ZohoSalesIQConversationmessagesShareRegexInput;
		/** Check whether Unfurl is Needed or not */
		unfurl?: boolean;
		/** Placeholders to be replaced in the channels template */
		placeholders?: Array<ZohoSalesIQConversationmessagesTemplatePlaceholderInput>;
		/** The mark read value */
		mark_read?: boolean;
		/** message type */
		type?: string;
		/** Whether the message sent is translated using Google Translate */
		is_translated?: boolean;
		/** attachment type */
		att_type?: string;
		/** Whether the message sent is translated using Google Translate */
		conversation_id?: string;
		/** Media Id */
		media_id?: string;
		/** Uniq Id from client */
		client_message_id?: ZohoSalesIQConversationmessagesUtsuuidRegexInput;
		/** Plain text content of the message */
		text?: string;
		/** Retries to Send Message If Message Got Failed */
		retry?: boolean;
		/** The resource value */
		resource?: ZohoSalesIQConversationmessagesSendResourceMessageInput;
		/** time zone detail */
		timezone_offset?: number;
		/** The translation data value */
		translation_data?: ZohoSalesIQConversationmessagesSendTranslationsDataInput;
		/** Active session identifier for the conversation */
		session_id?: string;
		/** Visitor unique Id */
		message_id?: ZohoSalesIQConversationmessagesMsgidRegexInput;
		/** Commands to handle the bot conversation flow */
		command?: ZohoSalesIQConversationmessagesBotmessagecommandsRegexInput;
		/** Url to be unfurled */
		url?: ZohoSalesIQConversationmessagesUrllinksRegexInput;
		/** Visitor unique Id */
		user_id?: string;
		/** widget responses */
		meta?: ZohoSalesIQConversationmessagesWidgetresponseInput;
		/** The canned message value */
		canned_message?: ZohoSalesIQConversationmessagesSendCannedMessageInput;
		/** The messages value */
		messages?: Array<ZohoSalesIQConversationmessagesSendResourceMessageInput>;
		/** Comment text attached to the message or file */
		bodyComment?: string;
		/** The uts session id value */
		uts_session_id?: string;
		/** Channels Template Id For Reopen */
		template_id?: string;
	};
	'messages.getConversation': {
		/** Message Id of a particular message */
		message_id?: ZohoSalesIQConversationmessagesMsgidRegexInput;
		/** Don't exclude message */
		include_all_messages?: boolean;
		/** messages last updated time */
		sync_time?: number;
		/** messages from time */
		from_time?: number;
		/** After lines limit of the particular message Id */
		after_limit?: number;
		/** If question need the transcript response it must be true */
		include_question?: boolean;
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationmessagesPortalidRegexInput;
		/** page limit of the messages */
		limit?: number;
		/** get message from */
		from?: string;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationmessagesIdRegexInput;
		/** Message Sent Time of a particular message */
		time?: number;
		/** messages to time */
		to_time?: number;
		/** Before lines limit of the particular message Id */
		before_limit?: number;
	};
	'messages.getSpecific': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationmessagesPortalidRegexInput;
		/** Unique identifier of the message */
		msgid: ZohoSalesIQConversationmessagesMsgidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationmessagesIdRegexInput;
		/** Show the original message of masked message */
		unmask?: boolean;
		/** Show the original message of masked message */
		credit_card_unmask?: boolean;
	};
	'messages.inConversation.delete': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationmessagesPortalidRegexInput;
		/** Unique identifier of the message */
		msgid: ZohoSalesIQConversationmessagesMsgidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationmessagesIdRegexInput;
	};
	'messages.markAsRead': {
		/** Unread given message alone */
		alone?: boolean;
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationmessagesPortalidRegexInput;
		/** Unique identifier of the message */
		msgid: ZohoSalesIQConversationmessagesMsgidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationmessagesIdRegexInput;
		/** When true, marks only this specific message as read. When false, marks all messages up to this one as read. */
		bodyAlone?: boolean;
	};
	'messages.markAsReadBulk': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationmessagesPortalidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationmessagesIdRegexInput;
		/** from message uniq ids */
		from_id?: string;
		/** from message uniq ids */
		to_id?: string;
		/** Array of message uniq ids */
		message_ids?: ZohoSalesIQConversationmessagesStringarrayInput;
	};
	'messages.replyTo': {
		/** Comments for the files being uploaded */
		comments?: string;
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationmessagesPortalidRegexInput;
		/** Placeholders to be replaced in the channels template */
		placeholders?: Array<ZohoSalesIQConversationmessagesTemplatePlaceholderInput>;
		/** Unique identifier of the message */
		msgid: ZohoSalesIQConversationmessagesMsgidRegexInput;
		/** session id */
		session_id?: ZohoSalesIQConversationmessagesWmssidRegexInput;
		/** Client Message Id for the uploaded File */
		client_message_id?: ZohoSalesIQConversationmessagesUtsuuidRegexInput;
		/** Channels Template Id For Reopen */
		template_id?: number;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationmessagesIdRegexInput;
		/** The resource value */
		resource?: ZohoSalesIQConversationmessagesSendResourceMessageInput;
		/** time zone detail */
		timezone_offset?: number;
		/** Check whether Unfurl is Needed or not */
		unfurl?: boolean;
		/** The translation data value */
		translation_data?: ZohoSalesIQConversationmessagesSendTranslationsDataInput;
		/** Placeholders to be replaced in the channels template */
		bodyPlaceholders?: Array<ZohoSalesIQConversationmessagesTemplatePlaceholderInput>;
		/** Active session identifier for the conversation */
		bodySession_id?: string;
		/** The mark read value */
		mark_read?: boolean;
		/** Message type. Optional field — omit this field for standard text messages. Only provide when sending a credit_card or assist type message. Unsupported values (e.g., 'text', 'MESSAGE') will be rejected with error 1015. Allowed values: credit_card, assist. */
		type?: string;
		/** Whether the message sent is translated using Google Translate */
		is_translated?: boolean;
		/** Url to be unfurled */
		url?: ZohoSalesIQConversationmessagesUrllinksRegexInput;
		/** attachment type */
		att_type?: string;
		/** Visitor unique Id */
		user_id?: string;
		/** The canned message value */
		canned_message?: ZohoSalesIQConversationmessagesSendCannedMessageInput;
		/** widget responses */
		meta?: ZohoSalesIQConversationmessagesWidgetresponseInput;
		/** The messages value */
		messages?: Array<ZohoSalesIQConversationmessagesSendResourceMessageInput>;
		/** Uniq Id from client */
		bodyClient_message_id?: ZohoSalesIQConversationmessagesUtsuuidRegexInput;
		/** The uts session id value */
		uts_session_id?: string;
		/** Comment text attached to the message or file */
		comment?: string;
		/** Channels Template Id For Reopen */
		bodyTemplate_id?: string;
		/** Plain text content of the message */
		text?: string;
		/** Retries to Send Message If Message Got Failed */
		retry?: boolean;
	};
	'messages.resend': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationmessagesPortalidRegexInput;
		/** Unique identifier of the message */
		msgid: ZohoSalesIQConversationmessagesMsgidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationmessagesIdRegexInput;
	};
	'messages.sendInConversation': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationmessagesPortalidRegexInput;
		/** Placeholders to be replaced in the channels template */
		placeholders?: Array<ZohoSalesIQConversationmessagesTemplatePlaceholderInput>;
		/** Client Message Id for the uploaded File */
		client_message_id?: ZohoSalesIQConversationmessagesUtsuuidRegexInput;
		/** Comments for the files being uploaded */
		comment?: string;
		/** Channels Template Id For Reopen */
		template_id?: number;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationmessagesIdRegexInput;
		/** The resource value */
		resource?: ZohoSalesIQConversationmessagesSendResourceMessageInput;
		/** time zone detail */
		timezone_offset?: number;
		/** Check whether Unfurl is Needed or not */
		unfurl?: boolean;
		/** The translation data value */
		translation_data?: ZohoSalesIQConversationmessagesSendTranslationsDataInput;
		/** Placeholders to be replaced in the channels template */
		bodyPlaceholders?: Array<ZohoSalesIQConversationmessagesTemplatePlaceholderInput>;
		/** Active session identifier for the conversation */
		session_id?: string;
		/** The mark read value */
		mark_read?: boolean;
		/** Message type. Optional field — omit this field for standard text messages. Only provide when sending a credit_card or assist type message. Unsupported values (e.g., 'text', 'MESSAGE') will be rejected with error 1015. Allowed values: credit_card, assist. */
		type?: string;
		/** Whether the message sent is translated using Google Translate */
		is_translated?: boolean;
		/** Url to be unfurled */
		url?: ZohoSalesIQConversationmessagesUrllinksRegexInput;
		/** attachment type */
		att_type?: string;
		/** Visitor unique Id */
		user_id?: string;
		/** The canned message value */
		canned_message?: ZohoSalesIQConversationmessagesSendCannedMessageInput;
		/** widget responses */
		meta?: ZohoSalesIQConversationmessagesWidgetresponseInput;
		/** The messages value */
		messages?: Array<ZohoSalesIQConversationmessagesSendResourceMessageInput>;
		/** Uniq Id from client */
		bodyClient_message_id?: ZohoSalesIQConversationmessagesUtsuuidRegexInput;
		/** The uts session id value */
		uts_session_id?: string;
		/** Comment text attached to the message or file */
		bodyComment?: string;
		/** Channels Template Id For Reopen */
		bodyTemplate_id?: string;
		/** Plain text content of the message */
		text?: string;
		/** Retries to Send Message If Message Got Failed */
		retry?: boolean;
	};
	'notes.addConversations': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationnotesPortalidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationnotesIdRegexInput;
		/** Content of the note to be added */
		notes?: string;
		/** Identifier of the chat message associated with the note */
		message_id?: string;
	};
	'notes.conversations.delete': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationnotesPortalidRegexInput;
		/** Unique identifier of the note */
		noteid: ZohoSalesIQConversationnotesNoteidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationnotesIdRegexInput;
	};
	'notes.getConversations': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationnotesPortalidRegexInput;
		/** Unique identifier of the note */
		noteid: ZohoSalesIQConversationnotesNoteidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationnotesIdRegexInput;
	};
	'notes.listConversations': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationnotesPortalidRegexInput;
		/** Specifies the sort order for notes by creation time. Use 'asc' for oldest-first or 'desc' for newest-first. */
		sortby?: string;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationnotesIdRegexInput;
		/** Unix timestamp in milliseconds specifying the upper bound of the time range. Only notes created on or before this time will be returned. */
		to_time?: number;
		/** Unix timestamp in milliseconds specifying the lower bound of the time range. Only notes created on or after this time will be returned. */
		from_time?: number;
	};
	'notes.updateConversations': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationnotesPortalidRegexInput;
		/** Unique identifier of the note */
		noteid: ZohoSalesIQConversationnotesNoteidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationnotesIdRegexInput;
		/** Updated content of the note */
		notes?: string;
	};
	'operators.addDepartmentsTo': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQOperatorsScreennameInput;
		/** Unique identifier of the operator */
		operator_id: ZohoSalesIQOperatorsResourceIdInput;
		/** Array of department IDs to add to the operator */
		ids: Array<string>;
	};
	'operators.create': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQOperatorsScreennameInput;
		/** Email address of the operator to create (for single creation) */
		email_id?: string;
		/** Role to assign to the operator */
		role?: 'Administrator' | 'Supervisor' | 'Associate';
		/** Mobile phone number */
		mobile?: string;
		/** Last name */
		last_name?: string;
		/** About me / bio */
		description?: string;
		/** Preferred language code */
		language?: string;
		/** Timezone (e.g., Asia/Kolkata) */
		time_zone?: string;
		/** Whether the operator's chats should be monitored */
		is_monitored?: 'true' | 'false';
		/** Array of operator objects for bulk creation (up to 20 at a time). Each object requires email_id, role, and departments. */
		operators?: Array<ZohoSalesIQOperatorsOperatorCreateSingleInput>;
		/** Work phone number */
		phone?: string;
		/** Display name / nickname */
		nick_name?: string;
		/** Array of department IDs to assign to the operator */
		departments?: Array<string>;
		/** First name */
		first_name?: string;
		/** Whether chat is enabled for this operator */
		is_chat_enabled?: 'true' | 'false';
	};
	'operators.delete': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQOperatorsScreennameInput;
		/** Unique identifier of the operator to delete */
		operator_id: ZohoSalesIQOperatorsResourceIdInput;
	};
	'operators.departments.remove': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQOperatorsScreennameInput;
		/** Unique identifier of the operator */
		operator_id: ZohoSalesIQOperatorsResourceIdInput;
		/** Comma-separated list of department IDs to remove from the operator */
		ids: string;
	};
	'operators.disable': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQOperatorsScreennameInput;
		/** Unique identifier of the operator to disable */
		operator_id: ZohoSalesIQOperatorsResourceIdInput;
	};
	'operators.enable': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQOperatorsScreennameInput;
		/** Unique identifier of the operator to enable */
		operator_id: ZohoSalesIQOperatorsResourceIdInput;
	};
	'operators.get': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQOperatorsScreennameInput;
		/** Unique identifier of the operator */
		operator_id: ZohoSalesIQOperatorsResourceIdInput;
	};
	'operators.getStatus': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQOperatorsScreennameInput;
		/** Unique identifier of the operator */
		operator_id: ZohoSalesIQOperatorsResourceIdInput;
	};
	'operators.list': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQOperatorsScreennameInput;
		/** Server timestamp (in milliseconds) of the last sync. Returns only operators modified after this time. */
		last_sync_time?: number;
		/** Index position from which the operators list should be fetched. Used for pagination. */
		index?: number;
		/** Maximum number of operators to return per page. */
		limit?: number;
		/** Filter operators by a specific department ID. Returns only operators assigned to this department. */
		department_id?: string;
		/** Comma-separated list of field names to include in the response. If specified, only these fields will be returned for each operator. */
		fields?: string;
	};
	'operators.me': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQOperatorsScreennameInput;
	};
	'operators.update': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQOperatorsScreennameInput;
		/** Unique identifier of the operator to update */
		operator_id: ZohoSalesIQOperatorsResourceIdInput;
		/** Country */
		country?: string;
		/** Updated role */
		role?: 'Administrator' | 'Supervisor' | 'Associate';
		/** Maximum number of concurrent chats. Valid values: 0-25 or 'unlimited'. */
		maximum_concurrent_chat?: string;
		/** City */
		city?: string;
		/** Date of birth */
		date_of_birth?: string;
		/** Postal / ZIP code */
		pin_code?: string;
		/** Mobile phone number */
		mobile?: string;
		/** Updated last name */
		last_name?: string;
		/** Updated about me / bio */
		description?: string;
		/** Preferred language code */
		language?: string;
		/** Timezone (e.g., Asia/Kolkata) */
		time_zone?: string;
		/** Work phone number */
		phone?: string;
		/** Street address */
		street?: string;
		/** Updated display name / nickname */
		nick_name?: string;
		/** Updated list of department IDs assigned to the operator */
		departments?: Array<string>;
		/** State / province */
		state?: string;
		/** Updated first name */
		first_name?: string;
		/** Whether chat is enabled */
		is_chat_enabled?: 'true' | 'false';
		/** Whether visitor tracking is enabled for this operator */
		tracking_enabled?: boolean;
	};
	'operators.updateStatus': {
		/** Unique screen name identifier for the SalesIQ portal */
		screenname: ZohoSalesIQOperatorsScreennameInput;
		/** Unique identifier of the operator whose status is to be updated */
		operator_id: ZohoSalesIQOperatorsResourceIdInput;
		/** The availability status to set */
		status: 'Available' | 'Busy' | 'Away' | 'Invisible';
	};
	'participants.acceptTransferRequestInconversation': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationparticipantactionsPortalidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationparticipantactionsIdRegexInput;
		/** Operator id to transfer */
		operator_id?: string;
		/** Session ID */
		session_id?: ZohoSalesIQConversationparticipantactionsWmssidRegexInput;
	};
	'participants.activeWhishperModeInConversation': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationparticipantactionsPortalidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationparticipantactionsIdRegexInput;
	};
	'participants.addOperatorInConversation': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationparticipantactionsPortalidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationparticipantactionsIdRegexInput;
		/** Join monitor LSUID */
		operator_id?: string;
	};
	'participants.joinInConversation': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationparticipantactionsPortalidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationparticipantactionsIdRegexInput;
		/** User WMS id */
		user_id?: string;
		/** WMS session Id */
		session_id?: string;
		/** To Send Assisted Message */
		type?: ZohoSalesIQConversationparticipantactionsAssistRegexInput;
	};
	'participants.operatorInConversation.delete': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationparticipantactionsPortalidRegexInput;
		/** Unique identifier of the operator to remove from the conversation */
		opid: ZohoSalesIQConversationparticipantactionsOpidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationparticipantactionsIdRegexInput;
	};
	'participants.pickupConversation': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationparticipantactionsPortalidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationparticipantactionsIdRegexInput;
		/** To identify whether this conversation is picked up by new translation supported client */
		new_translation?: boolean;
		/** Session ID */
		session_id?: ZohoSalesIQConversationparticipantactionsWmssidRegexInput;
		/** Id of operator who pickup the conversation */
		attender_id?: string;
	};
	'participants.rejectTrasferRequestInConversation': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationparticipantactionsPortalidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationparticipantactionsIdRegexInput;
		/** Operator id to reject transfer */
		operator_id?: string;
		/** Reject call triggers after waiting time end */
		auto_reject?: boolean;
	};
	'participants.takeoverBotConversation': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationparticipantactionsPortalidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationparticipantactionsIdRegexInput;
		/** session id */
		session_id?: ZohoSalesIQConversationparticipantactionsWmssidRegexInput;
	};
	'participants.transferConversation': {
		/** Unique identifier of the SalesIQ portal */
		portalid: ZohoSalesIQConversationparticipantactionsPortalidRegexInput;
		/** Unique identifier of the conversation */
		id: ZohoSalesIQConversationparticipantactionsIdRegexInput;
		/** transfer notes */
		note?: string;
		/** Bot transfer */
		show_alert?: boolean;
		/** Chat queue supported or not */
		queue_support?: boolean;
		/** Department id to transfer */
		department_id?: string;
		/** Operator id to transfer */
		operator_id?: string;
		/** Bot transfer */
		forward_to_bot?: boolean;
		/** is audio ongoing */
		call_transfer?: boolean;
		/** Bot id to transfer */
		bot_id?: string;
	};
	'plugs.create': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQPlugsScreennameInput;
		/** Name of the plug - letters, digits, and underscores only. */
		name: string;
		/** Description of the plug. */
		description?: string;
		/** The plug's connector. Use `scripts` for a Deluge plug or `webhook` for an external webhook plug. */
		connector?:
			| 'scripts'
			| 'webhook'
			| 'ziaplatform'
			| 'dialogflow'
			| 'watson'
			| 'msbotframework'
			| 'flow'
			| 'aibot';
		/** Whether to publish the configuration immediately. */
		published?: boolean;
		executors?: ZohoSalesIQPlugsPlugExecutorsRequestInput;
		/** Entities on which the plug can be used. */
		entities?: Array<'conversation' | 'contact' | 'company' | 'lead'>;
	};
	'plugs.generateExecutionKey': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQPlugsScreennameInput;
		/** Numeric ID of the plug. */
		plug_id: string;
	};
	'plugs.generateWebhookKey': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQPlugsScreennameInput;
		/** Numeric ID of the plug. */
		plug_id: string;
	};
	'plugs.get': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQPlugsScreennameInput;
		/** Numeric ID of the plug. */
		plug_id: string;
	};
	'plugs.getExecutors': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQPlugsScreennameInput;
		/** Numeric ID of the plug. */
		plug_id: string;
	};
	'plugs.update': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQPlugsScreennameInput;
		/** Numeric ID of the plug. */
		plug_id: string;
		/** Name of the plug - letters, digits, and underscores only. */
		name?: string;
		/** Description of the plug. */
		description?: string;
		/** Enabled state of the plug. */
		status?: 'enabled' | 'disabled';
		/** The plug's connector. */
		connector?:
			| 'scripts'
			| 'webhook'
			| 'ziaplatform'
			| 'dialogflow'
			| 'watson'
			| 'msbotframework'
			| 'flow'
			| 'aibot';
		/** Whether to publish the configuration. */
		published?: boolean;
		executors?: ZohoSalesIQPlugsPlugExecutorsRequestInput;
		/** Entities on which the plug can be used. */
		entities?: Array<'conversation' | 'contact' | 'company' | 'lead'>;
	};
	'plugs.updateExecutors': {
		/** Unique screen name identifier for the SalesIQ portal. */
		screenname: ZohoSalesIQPlugsScreennameInput;
		/** Numeric ID of the plug. */
		plug_id: string;
		/** Whether to publish the submitted handler configuration (and the plug) immediately; otherwise it is saved as a draft. */
		published?: boolean;
		/** Handler configurations keyed by handler name. */
		handlers?: {
			execution?: ZohoSalesIQPlugsPlugHandlerRequestInput;
			webhook?: ZohoSalesIQPlugsPlugHandlerRequestInput;
		};
	};
	'portals.create': {
		/** Contact email address */
		email_id?: string;
		/** Country */
		country?: string;
		/** Company website URL */
		website?: string;
		/** Full address */
		address?: string;
		/** City */
		city?: string;
		/** Mobile number */
		mobile?: string;
		/** Portal description */
		description?: string;
		/** Default language code */
		language?:
			| 'en'
			| 'zh'
			| 'ja'
			| 'fr'
			| 'de'
			| 'pt_br'
			| 'pt'
			| 'ru'
			| 'es'
			| 'tr'
			| 'da'
			| 'el'
			| 'hu'
			| 'it'
			| 'nl'
			| 'pl'
			| 'sv'
			| 'vi'
			| 'hr'
			| 'cs'
			| 'sl'
			| 'sk'
			| 'ar'
			| 'zh_tw'
			| 'hi'
			| 'bg'
			| 'fi'
			| 'ko'
			| 'uk'
			| 'ta'
			| 'si'
			| 'ms';
		/** Timezone (e.g., Asia/Kolkata) */
		time_zone?: string;
		/** Phone number */
		phone?: string;
		/** Street address */
		street?: string;
		/** Company name */
		company_name?: string;
		/** Name for the new portal (required) */
		name: string;
		/** State / province */
		state?: string;
		/** Custom screen name (URL-friendly identifier). If not provided, one is auto-generated from the name. */
		screenname?: string;
		/** Fax number */
		fax?: string;
	};
	'portals.get': {
		screenname: ZohoSalesIQPortalsScreennameInput;
	};
	'portals.getProfile': {
		screenname: ZohoSalesIQPortalsScreennameInput;
	};
	'portals.join': {
		screenname: ZohoSalesIQPortalsScreennameInput;
		/** Raw session identifier */
		raw_session_id?: string;
		/** Session identifier for the portal session */
		session_id?: string;
	};
	'portals.list': {
		/** Filter portals by name. */
		name?: string;
		/** When true, only returns portals owned by the user. When false, returns portals where the user is a member. */
		isownercheck?: 'true' | 'false';
		/** Comma-separated Zoho User IDs to check for portal ownership. */
		zuids?: string;
		/** Additional parameters to include in the response: 'role' (operator role in portal), 'plan' (plan name). */
		additional_params?: string;
	};
	'portals.toggle': {
		screenname: ZohoSalesIQPortalsScreennameInput;
		/** Operating system type of the client application (1 = iOS, 2 = Android, 3 = Windows) */
		os_type: 1 | 2 | 3;
		/** WMS User ID for the operator */
		wms_id: string;
	};
	'portals.update': {
		screenname: ZohoSalesIQPortalsScreennameInput;
		/** Updated contact email */
		email_id?: string;
		/** Updated country */
		country?: string;
		/** Updated website URL */
		website?: string;
		/** Updated full address */
		address?: string;
		/** Updated city */
		city?: string;
		/** New portal owner's operator ID (for ownership transfer) */
		owner_id?: string;
		/** Updated mobile number */
		mobile?: string;
		/** Updated description */
		description?: string;
		/** Updated language code */
		language?:
			| 'en'
			| 'zh'
			| 'ja'
			| 'fr'
			| 'de'
			| 'pt_br'
			| 'pt'
			| 'ru'
			| 'es'
			| 'tr'
			| 'da'
			| 'el'
			| 'hu'
			| 'it'
			| 'nl'
			| 'pl'
			| 'sv'
			| 'vi'
			| 'hr'
			| 'cs'
			| 'sl'
			| 'sk'
			| 'ar'
			| 'fil'
			| 'in'
			| 'th'
			| 'zh_tw'
			| 'hi'
			| 'bg'
			| 'fi'
			| 'ko'
			| 'uk'
			| 'ta'
			| 'si'
			| 'ms';
		/** Updated timezone */
		time_zone?: string;
		/** Updated phone number */
		phone?: string;
		/** Updated street */
		street?: string;
		/** Updated company name */
		company_name?: string;
		/** Updated state */
		state?: string;
		/** Updated fax number */
		fax?: string;
	};
	'portals.updateOwner': {
		screenname: ZohoSalesIQPortalsScreennameInput;
		/** Operator ID of the new portal owner */
		new_owner_id: string;
	};
	'portals.updateProfile': {
		screenname: ZohoSalesIQPortalsScreennameInput;
		/** Updated contact email */
		email_id?: string;
		/** Updated country */
		country?: string;
		/** Updated website URL */
		website?: string;
		/** Updated full address */
		address?: string;
		/** Updated city */
		city?: string;
		/** New portal owner's operator ID (for ownership transfer) */
		owner_id?: string;
		/** Updated mobile number */
		mobile?: string;
		/** Updated description */
		description?: string;
		/** Updated language code */
		language?:
			| 'en'
			| 'zh'
			| 'ja'
			| 'fr'
			| 'de'
			| 'pt_br'
			| 'pt'
			| 'ru'
			| 'es'
			| 'tr'
			| 'da'
			| 'el'
			| 'hu'
			| 'it'
			| 'nl'
			| 'pl'
			| 'sv'
			| 'vi'
			| 'hr'
			| 'cs'
			| 'sl'
			| 'sk'
			| 'ar'
			| 'fil'
			| 'in'
			| 'th'
			| 'zh_tw'
			| 'hi'
			| 'bg'
			| 'fi'
			| 'ko'
			| 'uk'
			| 'ta'
			| 'si'
			| 'ms';
		/** Updated timezone */
		time_zone?: string;
		/** Updated phone number */
		phone?: string;
		/** Updated street */
		street?: string;
		/** Updated company name */
		company_name?: string;
		/** Updated state */
		state?: string;
		/** Updated fax number */
		fax?: string;
	};
	'resourceCategories.createResourceCategory': {
		/** Unique screen name of the SalesIQ portal. */
		screenname: ZohoSalesIQResourcecategoriesScreennameRegexInput;
		/** Language ID for the resource category name. */
		language_id?: string;
		/** Name of the resource category. */
		name?: string;
		/** Department ID associated with the category. */
		department_id?: string;
		/** Status of the category, such as enabled or disabled. */
		status?: string;
		/** Whether the category is enabled. */
		enabled?: boolean;
		/** Display order of the category in listings. */
		order?: number;
	};
	'resourceCategories.getResourceCategory': {
		/** Unique screen name of the SalesIQ portal. */
		screenname: ZohoSalesIQResourcecategoriesScreennameRegexInput;
		/** Unique ID of the resource category to retrieve. */
		resourcecategory_id: ZohoSalesIQResourcecategoriesResourcecategoryIdRegexInput;
		/** To filter by language */
		language_id?: number;
		/** To include child category details */
		include_children?: boolean;
	};
	'resourceCategories.updateResourceCategory': {
		/** Unique screen name of the SalesIQ portal. */
		screenname: ZohoSalesIQResourcecategoriesScreennameRegexInput;
		/** Unique ID of the resource category to update. */
		resourcecategory_id: ZohoSalesIQResourcecategoriesResourcecategoryIdRegexInput;
		/** Localized category names mapped to language IDs. */
		name_translations?: Array<{
			/** Translated category name for the language. */
			name?: string;
			/** Language ID for the translated category name. */
			language_id?: string;
		}>;
		/** Status of the category, such as enabled or disabled. */
		status?: string;
		/** Whether the category is enabled. */
		enabled?: boolean;
		/** Display order of the category in listings. */
		order?: number;
	};
	'resourceImports.toExportResourcesImportRow': {
		screenname: ZohoSalesIQResourcesimportScreennameRegexInput;
		resourceimport_id: ZohoSalesIQResourcesimportResourceimportIdRegexInput;
		/** ids to be exported */
		ids?: ZohoSalesIQResourcesimportSimpleIntegerArrayInput;
	};
	'resourceImports.toGetImportHistory': {
		screenname: ZohoSalesIQResourcesimportScreennameRegexInput;
		/** Limit Level */
		limit?: number;
		/** Page number */
		page?: number;
	};
	'resourceImports.toGetOngoingStatusResou': {
		screenname: ZohoSalesIQResourcesimportScreennameRegexInput;
		resourceimport_id: ZohoSalesIQResourcesimportResourceimportIdRegexInput;
	};
	'resourceImports.toGetRowImportResources': {
		screenname: ZohoSalesIQResourcesimportScreennameRegexInput;
		resourceimport_id: ZohoSalesIQResourcesimportResourceimportIdRegexInput;
		row_id: ZohoSalesIQResourcesimportRowIdRegexInput;
	};
	'resourceImports.toGetSheetMetaInformations': {
		screenname: ZohoSalesIQResourcesimportScreennameRegexInput;
		resourceimport_id: ZohoSalesIQResourcesimportResourceimportIdRegexInput;
	};
	'resourceImports.toValidateAgainOrImportRe': {
		screenname: ZohoSalesIQResourcesimportScreennameRegexInput;
		resourceimport_id: ZohoSalesIQResourcesimportResourceimportIdRegexInput;
		/** status of resorce */
		status?: string;
		/** sheet of resource */
		sheet_name?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
		/** description of the resource */
		description?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
		columns_map?: ZohoSalesIQResourcesimportResourceimportcolumnmapInput;
		/** ignore failed resources */
		failures?: string;
		/** action of resource import */
		action: string;
	};
	'resourceImports.toValidateResources': {
		screenname: ZohoSalesIQResourcesimportScreennameRegexInput;
		/** Encrypted file path of resource */
		file_path: string;
		/** Embed id */
		brand_id?: number;
		/** status of resorce */
		status: string;
		/** sheet of resource */
		sheet_name: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
		/** description of the resource */
		description?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
		columns_map: ZohoSalesIQResourcesimportResourceimportcolumnmapInput;
	};
	'resourceImports.toValidateRowResources': {
		screenname: ZohoSalesIQResourcesimportScreennameRegexInput;
		resourceimport_id: ZohoSalesIQResourcesimportResourceimportIdRegexInput;
		row_id: ZohoSalesIQResourcesimportRowIdRegexInput;
		/** id of resource */
		id?: number;
		/** group id of resource */
		group_id?: number;
		/** language of resource */
		language?: number;
		/** title of resource */
		titles?: ZohoSalesIQResourcesimportResourcetitleInput;
		/** department of resource */
		department?: number;
		/** category of resource */
		category?: number;
		/** platform in which resource is to be shown */
		channels?: ZohoSalesIQResourcesimportArticleChannelsInput;
		/** is public resource */
		is_public?: string;
		/** status of resource */
		status?: string;
		/** id of resource */
		resource_id?: number;
		/** question of resource */
		questions?: ZohoSalesIQResourcesimportResourcequestionInput;
		/** related article id of resource */
		associated_article?: number;
		/** question of resource */
		dialing_code?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
		/** answer of resource */
		last_name?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
		/** related article id of resource */
		phone_number?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
		/** question of resource */
		first_name?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
		/** email of contact */
		email?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
		/** salutation of contact */
		salutation?: ZohoSalesIQResourcesimportCleartextampersandRegexInput;
	};
	'resourceLanguages.updateResourceLanguage': {
		/** Unique screen name of the SalesIQ portal. */
		screenname: ZohoSalesIQResourcelanguageScreennameRegexInput;
		/** Unique identifier of the resource language to update. */
		resourcelanguage_id: ZohoSalesIQResourcelanguageResourcelanguageIdRegexInput;
		/** Whether to set this language as the default resource language. */
		default?: boolean;
		/** Status of the resource language (enabled or disabled). */
		status?: string;
	};
	'routingRules.createVisitorRoutingRule': {
		/** Unique brand screen name used to identify the SalesIQ portal context. */
		screenname: ZohoSalesIQVistorroutingScreennameRegexInput;
		/** VisitorRoutingRulesFieldDescription */
		and_criteria?: Array<ZohoSalesIQVistorroutingRestFormatRuleInput>;
		/** VisitorRoutingRulesFieldDescription */
		routing_type?: string;
		/** Trigger name */
		title?: ZohoSalesIQVistorroutingCleartextampersandRegexInput;
		/** VisitorRoutingRulesFieldDescription */
		userset?: Array<ZohoSalesIQVistorroutingRestRoutingUsersetInput>;
		/** VisitorRoutingRulesFieldDescription */
		user_set?: Array<ZohoSalesIQVistorroutingRestRoutingUserSetInput>;
		/** Embed Chat ID */
		app_id?: number;
		/** VisitorRoutingRulesFieldDescription */
		fallback?: ZohoSalesIQVistorroutingFallbackAssigneesInput;
	};
	'routingRules.getVisitorRoutingCommonRule': {
		/** Unique brand screen name used to identify the SalesIQ portal context. */
		screenname: ZohoSalesIQVistorroutingScreennameRegexInput;
	};
	'routingRules.getVisitorRoutingRule': {
		/** Unique identifier of the visitor routing rule resource. */
		resource_id: ZohoSalesIQVistorroutingResourceIdRegexInput;
		/** Unique brand screen name used to identify the SalesIQ portal context. */
		screenname: ZohoSalesIQVistorroutingScreennameRegexInput;
	};
	'routingRules.getVisitorRoutingRules': {
		/** Unique brand screen name used to identify the SalesIQ portal context. */
		screenname: ZohoSalesIQVistorroutingScreennameRegexInput;
	};
	'routingRules.updateVisitorRoutingCommonRule': {
		/** Unique brand screen name used to identify the SalesIQ portal context. */
		screenname: ZohoSalesIQVistorroutingScreennameRegexInput;
		/** VisitorRoutingRulesFieldDescription */
		route_to_all?: ZohoSalesIQVistorroutingRulestatusRegexInput;
	};
	'routingRules.updateVisitorRoutingRule': {
		/** Unique identifier of the visitor routing rule resource. */
		resource_id: ZohoSalesIQVistorroutingResourceIdRegexInput;
		/** Unique brand screen name used to identify the SalesIQ portal context. */
		screenname: ZohoSalesIQVistorroutingScreennameRegexInput;
		/** VisitorRoutingRulesFieldDescription */
		and_criteria?: Array<ZohoSalesIQVistorroutingRestFormatRuleInput>;
		/** VisitorRoutingRulesFieldDescription */
		routing_type?: string;
		/** Position to be changed */
		position?: number;
		/** Trigger name */
		title?: ZohoSalesIQVistorroutingCleartextampersandRegexInput;
		/** VisitorRoutingRulesFieldDescription */
		userset?: Array<ZohoSalesIQVistorroutingRestRoutingUsersetInput>;
		/** VisitorRoutingRulesFieldDescription */
		user_set?: Array<ZohoSalesIQVistorroutingRestRoutingUserSetInput>;
		/** Embed Chat ID */
		app_id?: number;
		/** VisitorRoutingRulesFieldDescription */
		fallback?: ZohoSalesIQVistorroutingFallbackAssigneesInput;
		/** VisitorRoutingRulesFieldDescription */
		enabled?: boolean;
	};
	'routingRules.visitorRoutingRule.delete': {
		/** Unique identifier of the visitor routing rule resource. */
		resource_id: ZohoSalesIQVistorroutingResourceIdRegexInput;
		/** Unique brand screen name used to identify the SalesIQ portal context. */
		screenname: ZohoSalesIQVistorroutingScreennameRegexInput;
	};
	'settings.getPortal': {
		/** The unique screen name identifier of the portal. */
		screenname: ZohoSalesIQGlobalsettingsScreennameInput;
	};
	'settings.resendEmailConfirmation': {
		/** The unique screen name identifier of the portal. */
		screenname: ZohoSalesIQGlobalsettingsScreennameInput;
	};
	'settings.updatePortal': {
		/** The unique screen name identifier of the portal. */
		screenname: ZohoSalesIQGlobalsettingsScreennameInput;
		/** The data_privacy field */
		data_privacy?: ZohoSalesIQGlobalsettingsDataPrivacySettingsInput;
		/** The api_permissions field */
		api_permissions?: ZohoSalesIQGlobalsettingsApiPermissionsSettingsInput;
		/** The visitor_access_controls field */
		visitor_access_controls?: ZohoSalesIQGlobalsettingsVisitorAccessControlsSettingsInput;
		/** The operator_availability field */
		operator_availability?: ZohoSalesIQGlobalsettingsOperatorAvailabilitySettingsInput;
		/** The chat_window field */
		chat_window?: ZohoSalesIQGlobalsettingsChatWindowSettingsInput;
		/** Email address */
		email?: ZohoSalesIQGlobalsettingsEmailSettingsInput;
		/** The visitor_tracking field */
		visitor_tracking?: ZohoSalesIQGlobalsettingsVisitorTrackingSettingsInput;
	};
	'spammers.addComment': {
		/** The unique portal name (screen name) of the SalesIQ portal */
		portal_name: string;
		/** The unique ID of the spammer entry */
		spammer_id: string;
		/** Comment text */
		comment: string;
	};
	'spammers.block': {
		/** The unique portal name (screen name) of the SalesIQ portal */
		portal_name: string;
		/** The module type of the identifier. Currently only 'user' is supported. */
		module: 'user';
		/** Duration to block the spammer in days. 1 = 1 Day, 3 = 3 Days, 7 = 7 Days, -1 = Permanent/Infinity. */
		block_duration: '1' | '3' | '7' | '-1';
		/** Reason for blocking the visitor as a spammer */
		comment: string;
		/** The people/visitor ID to block as a spammer */
		id: string;
	};
	'spammers.blockFromChat': {
		/** The unique portal name (screen name) of the SalesIQ portal */
		portal_name: string;
		/** Duration to block the spammer in days. 1 = 1 Day, 3 = 3 Days, 7 = 7 Days, -1 = Permanent/Infinity. */
		block_duration: '1' | '3' | '7' | '-1';
		/** Reason for blocking the visitor as a spammer */
		comment: string;
		/** Array of conversation IDs from which to block the visitor as spammer */
		conversation_ids: Array<string>;
	};
	'spammers.get': {
		/** The unique portal name (screen name) of the SalesIQ portal */
		portal_name: string;
		/** The unique ID of the spammer entry */
		spammer_id: string;
	};
	'spammers.getActivities': {
		/** The unique portal name (screen name) of the SalesIQ portal */
		portal_name: string;
		/** The unique ID of the spammer entry */
		spammer_id: string;
		/** Pagination index (0-based) */
		index?: number;
		/** Number of activities to return per page */
		limit?: number;
	};
	'spammers.getComment': {
		/** The unique portal name (screen name) of the SalesIQ portal */
		portal_name: string;
		/** The unique ID of the spammer entry */
		spammer_id: string;
		/** The unique ID of the comment */
		comment_id: string;
	};
	'spammers.getHistory': {
		/** The unique portal name (screen name) of the SalesIQ portal */
		portal_name: string;
		/** The module type of the identifier */
		module: 'user';
		/** The people/visitor ID to check spammer history for */
		id: string;
	};
	'spammers.updateComment': {
		/** The unique portal name (screen name) of the SalesIQ portal */
		portal_name: string;
		/** The unique ID of the spammer entry */
		spammer_id: string;
		/** The unique ID of the comment */
		comment_id: string;
		/** Comment text */
		comment: string;
	};
	'spammers.updateStatus': {
		/** The unique portal name (screen name) of the SalesIQ portal */
		portal_name: string;
		/** The unique ID of the spammer entry */
		spammer_id: string;
		/** New status for the spammer entry. Use lowercase values. */
		status?: 'blocked' | 'unblocked' | 'pending';
		/** Approval decision for a pending spammer entry. Use lowercase values. */
		approval_status?: 'approved' | 'rejected';
	};
	'tags.delete.delete': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** Tag ids */
		ids?: ZohoSalesIQTagsTagidlistInput;
	};
	'tags.deleteSpecific.delete': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** unique identifier that represents the tag */
		resource_id: ZohoSalesIQTagsResourceIdRegexInput;
	};
	'tags.disassociateWithC.delete': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** unique identifier that represents the conversation */
		resource_id: ZohoSalesIQTagsResourceIdRegexInput;
		/** unique identifier that represents the tag */
		id?: number;
		/** Tag ids */
		ids?: ZohoSalesIQTagsTagidlistInput;
	};
	'tags.toArchiveSpecific': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** unique identifier that represents the tag */
		resource_id: ZohoSalesIQTagsResourceIdRegexInput;
	};
	'tags.toAssociateWithComp': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** unique identifier that represents the company */
		resource_id: ZohoSalesIQTagsResourceIdRegexInput;
		/** OpenAI generated tag names */
		names?: ZohoSalesIQTagsStringarrayInput;
		/** Color of the tag */
		color?: ZohoSalesIQTagsColorCodeRegexInput;
		/** Tag ids */
		ids?: ZohoSalesIQTagsTagidlistInput;
	};
	'tags.toAssociateWithCont': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** unique identifier that represents the contact */
		resource_id: ZohoSalesIQTagsResourceIdRegexInput;
		/** OpenAI generated tag names */
		names?: ZohoSalesIQTagsStringarrayInput;
		/** Color of the tag */
		color?: ZohoSalesIQTagsColorCodeRegexInput;
		/** Tag ids */
		ids?: ZohoSalesIQTagsTagidlistInput;
	};
	'tags.toAssociateWithConv': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** unique identifier that represents the conversation */
		resource_id: ZohoSalesIQTagsResourceIdRegexInput;
		/** OpenAI generated tag names */
		names?: ZohoSalesIQTagsStringarrayInput;
		/** Color of the tag */
		color?: ZohoSalesIQTagsColorCodeRegexInput;
		/** Tag ids */
		ids?: ZohoSalesIQTagsTagidlistInput;
	};
	'tags.toAssociateWithVisi': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** unique identifier that represents the visitor */
		resource_id: ZohoSalesIQTagsResourceIdRegexInput;
		/** OpenAI generated tag names */
		names?: ZohoSalesIQTagsStringarrayInput;
		/** Color of the tag */
		color?: ZohoSalesIQTagsColorCodeRegexInput;
		/** Tag ids */
		ids?: ZohoSalesIQTagsTagidlistInput;
	};
	'tags.toCreate': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** Hexadecimal color code assigned to the tag */
		color?: string;
		/** Module in which the tag will be used */
		module?: string;
		/** Display name of the tag */
		name?: string;
	};
	'tags.toGet': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** CRC-Hash for available Id's */
		crc?: number;
		/** Type of modules */
		module?: ZohoSalesIQTagsTagsModulesRegexInput;
		/** Sync_time for getting tag details */
		sync_time?: number;
	};
	'tags.toGetForSpecif': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** CRC-Hash for available Id's */
		crc?: number;
		/** unique identifier that represents the conversation */
		resource_id: ZohoSalesIQTagsResourceIdRegexInput;
		/** Sync_time for getting tag details */
		sync_time?: number;
	};
	'tags.toGetForSpecif1': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** CRC-Hash for available Id's */
		crc?: number;
		/** unique identifier that represents the visitor */
		resource_id: ZohoSalesIQTagsResourceIdRegexInput;
		/** Sync_time for getting tag details */
		sync_time?: number;
	};
	'tags.toGetForSpecif2': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** CRC-Hash for available Id's */
		crc?: number;
		/** unique identifier that represents the company */
		resource_id: ZohoSalesIQTagsResourceIdRegexInput;
		/** Sync_time for getting tag details */
		sync_time?: number;
	};
	'tags.toGetForSpecif3': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** CRC-Hash for available Id's */
		crc?: number;
		/** unique identifier that represents the contact */
		resource_id: ZohoSalesIQTagsResourceIdRegexInput;
		/** Sync_time for getting tag details */
		sync_time?: number;
	};
	'tags.toGetNamesFromOpen': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** unique identifier that represents the conversation */
		resource_id: ZohoSalesIQTagsResourceIdRegexInput;
	};
	'tags.toPerformBulkAssociati': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** tag ids */
		tag_ids?: ZohoSalesIQTagsTagidlistInput;
		/** Resource ids */
		ids?: ZohoSalesIQTagsTagidlistInput;
	};
	'tags.toPerformBulkAssociati1': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** tag ids */
		tag_ids?: ZohoSalesIQTagsTagidlistInput;
		/** Resource ids */
		ids?: ZohoSalesIQTagsTagidlistInput;
	};
	'tags.toUpdate': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** unique identifier that represents the tag */
		resource_id: ZohoSalesIQTagsResourceIdRegexInput;
		/** Color of the tag */
		color?: ZohoSalesIQTagsColorCodeRegexInput;
		/** Name of the tag */
		name?: string;
	};
	'tags.toUpdateAssociateDisasso': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** unique identifier that represents the conversation */
		resource_id: ZohoSalesIQTagsResourceIdRegexInput;
		/** OpenAI generated tag names */
		names?: ZohoSalesIQTagsStringarrayInput;
		/** Color of the tag */
		color?: ZohoSalesIQTagsColorCodeRegexInput;
		/** Tag ids */
		ids?: ZohoSalesIQTagsTagidlistInput;
	};
	'tags.toUpdateAssociateDisasso1': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** unique identifier that represents the visitor */
		resource_id: ZohoSalesIQTagsResourceIdRegexInput;
		/** OpenAI generated tag names */
		names?: ZohoSalesIQTagsStringarrayInput;
		/** Color of the tag */
		color?: ZohoSalesIQTagsColorCodeRegexInput;
		/** Tag ids */
		ids?: ZohoSalesIQTagsTagidlistInput;
	};
	'tags.toUpdateAssociateDisasso2': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** unique identifier that represents the company */
		resource_id: ZohoSalesIQTagsResourceIdRegexInput;
		/** OpenAI generated tag names */
		names?: ZohoSalesIQTagsStringarrayInput;
		/** Color of the tag */
		color?: ZohoSalesIQTagsColorCodeRegexInput;
		/** Tag ids */
		ids?: ZohoSalesIQTagsTagidlistInput;
	};
	'tags.toUpdateAssociateDisasso3': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTagsScreenNameRegexInput;
		/** unique identifier that represents the contact */
		resource_id: ZohoSalesIQTagsResourceIdRegexInput;
		/** OpenAI generated tag names */
		names?: ZohoSalesIQTagsStringarrayInput;
		/** Color of the tag */
		color?: ZohoSalesIQTagsColorCodeRegexInput;
		/** Tag ids */
		ids?: ZohoSalesIQTagsTagidlistInput;
	};
	'telegram.connectBotToApp': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTelegramchannelScreenNameRegexInput;
		/** Unique identifier for the app */
		app_id: string;
		/** Bot authentication token for the Telegram bot */
		bot_token: string;
	};
	'telegram.createChannelConfiguration': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTelegramchannelScreenNameRegexInput;
		/** Unique identifier for the app */
		app_id: string;
	};
	'telegram.getChannelConfiguration': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTelegramchannelScreenNameRegexInput;
		/** Unique identifier for the app */
		app_id: string;
	};
	'telegram.updateChannelConfiguration': {
		/** Portal screen name */
		screen_name: ZohoSalesIQTelegramchannelScreenNameRegexInput;
		/** Unique identifier for the app */
		app_id: string;
		/** Channel status indicating whether the Telegram channel is active */
		enabled?: boolean;
		/** Time in seconds after which a missed chat visitor can re-initiate chat */
		missed_chat_closure_time?:
			| '900'
			| '1800'
			| '3600'
			| '21600'
			| '43200'
			| '86400'
			| '172800'
			| '604800'
			| '2629440';
		/** Auto end idle chat configuration */
		chat_inactivity_rules?: {
			/** Indicates whether chat inactivity reminder is enabled */
			remainder_enabled?: boolean;
			/** List of inactivity rules */
			rules?: Array<{
				/** Number of minutes of inactivity before action triggers */
				delay_mins?:
					| 1
					| 2
					| 3
					| 4
					| 5
					| 10
					| 15
					| 20
					| 25
					| 30
					| 45
					| 60
					| 120
					| 180
					| 240
					| 360
					| 720
					| 1440;
				/** Message configuration */
				message?: {
					/** Default message content */
					default?: Array<{
						/** Text content of the message */
						text?: string;
					}>;
				};
				/** Action to take when inactivity threshold is reached */
				action?: 'reply' | 'end';
			}>;
		};
	};
	'tracking.addDoNotTrackComment': {
		/** The unique screen name of the SalesIQ portal */
		screen_name: string;
		/** The unique ID of the Do Not Track entry */
		resource_id: string;
		/** Comment text */
		comment: string;
	};
	'tracking.addDoNotTrackIp': {
		/** The unique screen name of the SalesIQ portal */
		screen_name: string;
		/** Single IP address to add to Do Not Track (IPv4). Use this OR start_ip/end_ip for a range. */
		ip?: string;
		/** Start of IP range. Must be used with end_ip. */
		start_ip?: string;
		/** Reason for adding this IP to the Do Not Track list */
		comment: string;
		/** End of IP range. Required when start_ip is provided. */
		end_ip?: string;
	};
	'tracking.getDoNotTrackActivities': {
		/** The unique screen name of the SalesIQ portal */
		screen_name: string;
		/** The unique ID of the Do Not Track entry */
		resource_id: string;
		/** Pagination index (0-based) */
		index?: number;
		/** Number of activities to return per page */
		limit?: number;
	};
	'tracking.getDoNotTrackComment': {
		/** The unique screen name of the SalesIQ portal */
		screen_name: string;
		/** The unique ID of the Do Not Track entry */
		resource_id: string;
		/** The unique UUID of the comment */
		uuid: string;
	};
	'tracking.getDoNotTrackIp': {
		/** The unique screen name of the SalesIQ portal */
		screen_name: string;
		/** The unique ID of the Do Not Track entry */
		resource_id: string;
	};
	'tracking.updateDoNotTrackComment': {
		/** The unique screen name of the SalesIQ portal */
		screen_name: string;
		/** The unique ID of the Do Not Track entry */
		resource_id: string;
		/** The unique UUID of the comment */
		uuid: string;
		/** Comment text */
		comment: string;
	};
	'tracking.updateDoNotTrackStatus': {
		/** The unique screen name of the SalesIQ portal */
		screen_name: string;
		/** The unique ID of the Do Not Track entry */
		resource_id: string;
		/** Status to set for the Do Not Track entry. */
		status: 'enabled' | 'disabled' | 'blocked' | 'unblocked';
	};
	'trackingPresets.createTrackingPreset': {
		/** Path parameter 'screenname' used by the POST /api/v2/{screenname}/trackingpresets operation. This parameter is required. */
		screenname: ZohoSalesIQTrackingpresetScreennameRegexInput;
		/** Rule set evaluated in ring four. */
		ring_four?: Array<ZohoSalesIQTrackingpresetRestFormatRuleInput>;
		/** Indicates whether this preset is currently applied. */
		applied?: boolean;
		/** Rule set evaluated in ring one. */
		ring_one?: Array<ZohoSalesIQTrackingpresetRestFormatRuleInput>;
		/** Rule set evaluated in ring three. */
		ring_three?: Array<ZohoSalesIQTrackingpresetRestFormatRuleInput>;
		/** preset name */
		name?: string;
		/** preset description */
		description?: string;
		/** Rule set evaluated in ring two. */
		ring_two?: Array<ZohoSalesIQTrackingpresetRestFormatRuleInput>;
		/** Indicates whether this configuration is enabled. */
		enabled?: boolean;
	};
	'trackingPresets.getTrackingPreset': {
		/** Path parameter 'screenname' used by the GET /api/v2/{screenname}/trackingpresets operation. This parameter is required. */
		screenname: ZohoSalesIQTrackingpresetScreennameRegexInput;
	};
	'trackingPresets.trackingPreset.delete': {
		/** Path parameter 'resource_id' used by the DELETE /api/v2/{screenname}/trackingpresets/{resource_id} operation. This parameter is required. */
		resource_id: ZohoSalesIQTrackingpresetResourceIdRegexInput;
		/** Path parameter 'screenname' used by the DELETE /api/v2/{screenname}/trackingpresets/{resource_id} operation. This parameter is required. */
		screenname: ZohoSalesIQTrackingpresetScreennameRegexInput;
	};
	'trackingPresets.updateTrackingPreset': {
		/** Path parameter 'resource_id' used by the PUT /api/v2/{screenname}/trackingpresets/{resource_id} operation. This parameter is required. */
		resource_id: ZohoSalesIQTrackingpresetResourceIdRegexInput;
		/** Path parameter 'screenname' used by the PUT /api/v2/{screenname}/trackingpresets/{resource_id} operation. This parameter is required. */
		screenname: ZohoSalesIQTrackingpresetScreennameRegexInput;
		/** Rule set evaluated in ring four. */
		ring_four?: Array<ZohoSalesIQTrackingpresetRestFormatRuleInput>;
		/** Indicates whether this preset is currently applied. */
		applied?: boolean;
		/** Rule set evaluated in ring one. */
		ring_one?: Array<ZohoSalesIQTrackingpresetRestFormatRuleInput>;
		/** Rule set evaluated in ring three. */
		ring_three?: Array<ZohoSalesIQTrackingpresetRestFormatRuleInput>;
		/** preset name */
		name?: string;
		/** preset description */
		description?: string;
		/** Rule set evaluated in ring two. */
		ring_two?: Array<ZohoSalesIQTrackingpresetRestFormatRuleInput>;
		/** Indicates whether this configuration is enabled. */
		enabled?: boolean;
	};
	'triggers.createRules': {
		/** Portal screen name. */
		screenname: ZohoSalesIQTriggersScreennameRegexInput;
		/** Top-level AND criteria groups. All groups must evaluate to true for the rule to match. */
		and_criteria?: Array<ZohoSalesIQTriggersRestFormatRuleInput>;
		/** Action to perform when the trigger criteria and event are satisfied. */
		action?: ZohoSalesIQTriggersRestTriggerActionInput;
		/** Event context that activates evaluation of this trigger rule. */
		event?: ZohoSalesIQTriggersRestTriggerEventsInput;
		/** Trigger name */
		title?: ZohoSalesIQTriggersCleartextampersandRegexInput;
		/** Embed Chat ID */
		app_id?: number;
	};
	'triggers.getRule': {
		/** Unique trigger rule resource ID. */
		resource_id: ZohoSalesIQTriggersResourceIdRegexInput;
		/** Portal screen name. */
		screenname: ZohoSalesIQTriggersScreennameRegexInput;
	};
	'triggers.getRules': {
		/** Portal screen name. */
		screenname: ZohoSalesIQTriggersScreennameRegexInput;
	};
	'triggers.rule.delete': {
		/** Unique trigger rule resource ID. */
		resource_id: ZohoSalesIQTriggersResourceIdRegexInput;
		/** Portal screen name. */
		screenname: ZohoSalesIQTriggersScreennameRegexInput;
	};
	'triggers.updateRule': {
		/** Unique trigger rule resource ID. */
		resource_id: ZohoSalesIQTriggersResourceIdRegexInput;
		/** Portal screen name. */
		screenname: ZohoSalesIQTriggersScreennameRegexInput;
		/** Top-level AND criteria groups. All groups must evaluate to true for the rule to match. */
		and_criteria?: Array<ZohoSalesIQTriggersRestFormatRuleInput>;
		/** Action to perform when the trigger criteria and event are satisfied. */
		action?: ZohoSalesIQTriggersRestTriggerActionInput;
		/** Position to be changed */
		position?: number;
		/** Event context that activates evaluation of this trigger rule. */
		event?: ZohoSalesIQTriggersRestTriggerEventsInput;
		/** Trigger name */
		title?: ZohoSalesIQTriggersCleartextampersandRegexInput;
		/** Embed Chat ID */
		app_id?: number;
		/** Whether the trigger rule is active. */
		enabled?: boolean;
	};
	'users.createView': {
		/** SalesIQ portal (organization) screen name used to scope the API request. */
		screenname: ZohoSalesIQUsersScreennameRegexInput;
		/** Array of up to 25 filter rule groups. All groups are AND-ed together to form the final filter. Each group contains one or more OR-ed conditions. See rest_format_rule -> rest_condition_group for the condition structure. */
		and_criteria?: Array<ZohoSalesIQUsersRestFormatRuleInput>;
		/** [Optional] Set to true to make this view aggregate records across all brands. Mutually exclusive with app_id. */
		all_apps?: boolean;
		/** Internal view ID - system-assigned on create. Provide this on PUT to confirm the view being updated. Do not set on POST. */
		view_id?: string;
		/** Display name of the view (e.g. 'High-value leads this week'). Shown in the People module view switcher. Required on create. */
		name?: string;
		/** Field to sort the view's result list by. Allowed values: frequency (visit count), time_on_site (total time), last_interaction_time (most recent visit/chat), lead_score (engagement score). */
		sort_by?: string;
		/** Whether this view should be set as the default view for the module. Only one view can be default at a time; setting this to true will unset the previous default. */
		is_default?: boolean;
		/** [Optional] Brand (app) ID to scope this view to a specific brand. When set, the view will only show records from this brand. */
		app_id?: string;
	};
	'users.get': {
		/** System-assigned numeric ID of the user record to retrieve. 1–19 digits. */
		user_id: ZohoSalesIQUsersUserIdRegexInput;
		/** SalesIQ portal (organization) screen name (slug) used to scope all API requests. Lowercase alphanumeric with underscores; must start and end with a letter or digit. */
		screenname: ZohoSalesIQUsersScreennameRegexInput;
	};
	'users.update': {
		/** System-assigned numeric ID of the user record to update. 1–19 digits. */
		user_id: ZohoSalesIQUsersUserIdRegexInput;
		/** SalesIQ portal (organization) screen name (slug) used to scope all API requests. Lowercase alphanumeric with underscores; must start and end with a letter or digit. */
		screenname: ZohoSalesIQUsersScreennameRegexInput;
		/** Updated primary email address. If this matches another record and is_merge_allowed=true, the records will be merged. */
		primary_email_id?: ZohoSalesIQUsersEmailRegexInput;
		/** Updated secondary/alternate phone number as a structured object. */
		secondary_phone?: ZohoSalesIQUsersPeoplePhoneMapInput;
		/** Controls deduplication behaviour. Set to true to allow this record to be merged with another existing record if the updated email or phone matches. Defaults to false. */
		is_merge_allowed?: boolean;
		/** Updated last name of the visitor. */
		last_name?: string;
		/** Updated honorific prefix. Allowed values: Dr, Prof, Mr, Ms, Mrs, None. */
		salutation?: ZohoSalesIQUsersSalutationRegexInput;
		/** Updated secondary/alternate email address. */
		secondary_email_id?: ZohoSalesIQUsersEmailRegexInput;
		/** Updated first name of the visitor. */
		first_name?: string;
		/** Updated primary phone number as a structured object (dialing_code, number, area_code). */
		primary_phone?: ZohoSalesIQUsersPeoplePhoneMapInput;
	};
	'users.updateViews': {
		/** Unique identifier of the saved user view. */
		userviews_id: ZohoSalesIQUsersUserviewsIdRegexInput;
		/** SalesIQ portal (organization) screen name used to scope the API request. */
		screenname: ZohoSalesIQUsersScreennameRegexInput;
		/** Array of up to 25 filter rule groups. All groups are AND-ed together to form the final filter. Each group contains one or more OR-ed conditions. See rest_format_rule -> rest_condition_group for the condition structure. */
		and_criteria?: Array<ZohoSalesIQUsersRestFormatRuleInput>;
		/** [Optional] Set to true to make this view aggregate records across all brands. Mutually exclusive with app_id. */
		all_apps?: boolean;
		/** Internal view ID - system-assigned on create. Provide this on PUT to confirm the view being updated. Do not set on POST. */
		view_id?: string;
		/** Display name of the view (e.g. 'High-value leads this week'). Shown in the People module view switcher. Required on create. */
		name?: string;
		/** Field to sort the view's result list by. Allowed values: frequency (visit count), time_on_site (total time), last_interaction_time (most recent visit/chat), lead_score (engagement score). */
		sort_by?: string;
		/** Whether this view should be set as the default view for the module. Only one view can be default at a time; setting this to true will unset the previous default. */
		is_default?: boolean;
		/** [Optional] Brand (app) ID to scope this view to a specific brand. When set, the view will only show records from this brand. */
		app_id?: string;
	};
	'weChat.connectAccountToApp': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWechatchannelScreenNameRegexInput;
		/** Unique identifier for the app */
		app_id: string;
		/** WeChat Official Account App Secret */
		app_secret: string;
		/** Original ID of the WeChat Official Account */
		original_id: string;
		/** WeChat service token for message verification */
		token: string;
		/** WeChat service AES encryption key */
		key: string;
	};
	'weChat.createChannelConfiguration': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWechatchannelScreenNameRegexInput;
		/** Unique identifier for the app */
		app_id: string;
	};
	'weChat.getChannelConfiguration': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWechatchannelScreenNameRegexInput;
		/** Unique identifier for the app */
		app_id: string;
	};
	'weChat.getServerIpAddresses': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWechatchannelScreenNameRegexInput;
	};
	'weChat.updateChannelConfiguration': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWechatchannelScreenNameRegexInput;
		/** Unique identifier for the app */
		app_id: string;
		/** WeChat Official Account App Secret */
		app_secret?: string;
		/** Original ID of the WeChat Official Account */
		original_id?: string;
		/** WeChat service token for message verification */
		token?: string;
		/** WeChat service AES encryption key */
		key?: string;
		/** List of department IDs to associate with this WeChat channel */
		associated_departments?: Array<string>;
		/** Channel status indicating whether the WeChat channel is active */
		enabled?: boolean;
		/** Time in seconds after which a missed chat visitor can re-initiate chat */
		missed_chat_closure_time?:
			| '900'
			| '1800'
			| '3600'
			| '21600'
			| '43200'
			| '86400'
			| '172800'
			| '604800'
			| '2629440';
		/** Auto end idle chat configuration */
		chat_inactivity_rules?: {
			/** Indicates whether chat inactivity reminder is enabled */
			remainder_enabled?: boolean;
			/** List of inactivity rules */
			rules?: Array<{
				/** Number of minutes of inactivity before action triggers */
				delay_mins?:
					| 1
					| 2
					| 3
					| 4
					| 5
					| 10
					| 15
					| 20
					| 25
					| 30
					| 45
					| 60
					| 120
					| 180
					| 240
					| 360
					| 720
					| 1440;
				/** Message configuration */
				message?: {
					/** Default message content */
					default?: Array<{
						/** Text content of the message */
						text?: string;
					}>;
				};
				/** Action to take when inactivity threshold is reached */
				action?: 'reply' | 'end';
			}>;
		};
	};
	'webpages.create': {
		/** Unique screen name of the SalesIQ portal. */
		screenname: ZohoSalesIQWebpagesScreennameRegexInput;
		/** List of webpages to create. */
		webpages?: Array<{
			/** Title of the webpage. */
			title?: string;
			/** URL of the webpage. */
			url?: string;
		}>;
		/** Category ID to associate with webpages. */
		category_id?: string;
		/** Department ID to associate with webpages. */
		department_id?: string;
		/** Language ID of the webpages. */
		language_id?: string;
		/** Channels where the webpage is available. */
		channels?: Array<string>;
		/** Enabled status of the webpage. */
		status?: string;
		/** Visibility type of the webpage (internal or external). */
		type?: string;
	};
	'webpages.generateTitle': {
		/** Unique screen name of the SalesIQ portal. */
		screenname: ZohoSalesIQWebpagesScreennameRegexInput;
		/** List of webpage URLs for AI title generation. */
		urls?: Array<string>;
	};
	'webpages.get': {
		/** Unique screen name of the SalesIQ portal. */
		screenname: ZohoSalesIQWebpagesScreennameRegexInput;
		/** Unique identifier of the webpage. */
		webpage_id: ZohoSalesIQWebpagesWebpageIdRegexInput;
	};
	'webpages.getSyncStatus': {
		/** Unique screen name of the SalesIQ portal. */
		screenname: ZohoSalesIQWebpagesScreennameRegexInput;
	};
	'webpages.sync': {
		/** Unique screen name of the SalesIQ portal. */
		screenname: ZohoSalesIQWebpagesScreennameRegexInput;
	};
	'webpages.syncSelected': {
		/** Unique screen name of the SalesIQ portal. */
		screenname: ZohoSalesIQWebpagesScreennameRegexInput;
		/** List of webpage IDs to synchronize. */
		webpage_ids?: Array<string>;
	};
	'webpages.update': {
		/** Unique screen name of the SalesIQ portal. */
		screenname: ZohoSalesIQWebpagesScreennameRegexInput;
		/** Unique identifier of the webpage. */
		webpage_id: ZohoSalesIQWebpagesWebpageIdRegexInput;
		/** Title of the webpage. */
		title?: string;
		/** URL of the webpage. */
		url?: string;
		/** Category ID to associate with webpages. */
		category_id?: string;
		/** Department ID to associate with webpages. */
		department_id?: string;
		/** Channels where the webpage is available. */
		channels?: Array<string>;
		/** Enabled status of the webpage. */
		status?: string;
		/** Visibility type of the webpage (internal or external). */
		type?: string;
	};
	'whatsApp.connectPhoneNumberToApp': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWhatsappchannelScreenNameRegexInput;
		/** Unique identifier of the app */
		app_id: string;
		/** Phone number in E.164 format to connect */
		phone_number: string;
		/** WhatsApp Business Account ID */
		waba_id: string;
	};
	'whatsApp.createChannelConfiguration': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWhatsappchannelScreenNameRegexInput;
		/** Unique identifier of the app */
		app_id: string;
		/** Whether to enable the WhatsApp channel */
		enabled?: boolean;
	};
	'whatsApp.createMessageTemplate': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWhatsappchannelScreenNameRegexInput;
		components?: ZohoSalesIQWhatsappchannelWhatsappTemplateComponentsInput;
		/** Template language code */
		language:
			| 'af'
			| 'sq'
			| 'ar'
			| 'az'
			| 'bn'
			| 'bg'
			| 'ca'
			| 'zh_CN'
			| 'zh_HK'
			| 'zh_TW'
			| 'hr'
			| 'cs'
			| 'da'
			| 'nl'
			| 'en'
			| 'en_GB'
			| 'en_US'
			| 'et'
			| 'fil'
			| 'fi'
			| 'fr'
			| 'ka'
			| 'de'
			| 'el'
			| 'gu'
			| 'ha'
			| 'he'
			| 'hi'
			| 'hu'
			| 'id'
			| 'ga'
			| 'it'
			| 'ja'
			| 'kn'
			| 'kk'
			| 'rw_RW'
			| 'ko'
			| 'ky_KG'
			| 'lo'
			| 'lv'
			| 'lt'
			| 'mk'
			| 'ms'
			| 'ml'
			| 'mr'
			| 'nb'
			| 'fa'
			| 'pl'
			| 'pt_BR'
			| 'pt_PT'
			| 'pa'
			| 'ro'
			| 'ru'
			| 'sr'
			| 'sk'
			| 'sl'
			| 'es'
			| 'es_AR'
			| 'es_ES'
			| 'es_MX'
			| 'sw'
			| 'sv'
			| 'ta'
			| 'te'
			| 'th'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'uz'
			| 'vi'
			| 'zu';
		/** Template title/name */
		title: string;
		/** Template category */
		category: 'utility' | 'marketing';
		/** Template message body */
		message: string;
		/** WhatsApp Business Account ID */
		waba_id: string;
		/** Optional media attachment (jpg, jpeg, png, mp4, 3gpp, pdf), max size 20KB */
		attachment?: FileInput;
	};
	'whatsApp.createTemplateTranslation': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWhatsappchannelScreenNameRegexInput;
		/** Unique identifier of the template */
		template_id: string;
		components?: ZohoSalesIQWhatsappchannelWhatsappTemplateComponentsInput;
		/** Translation language code */
		language:
			| 'af'
			| 'sq'
			| 'ar'
			| 'az'
			| 'bn'
			| 'bg'
			| 'ca'
			| 'zh_CN'
			| 'zh_HK'
			| 'zh_TW'
			| 'hr'
			| 'cs'
			| 'da'
			| 'nl'
			| 'en'
			| 'en_GB'
			| 'en_US'
			| 'et'
			| 'fil'
			| 'fi'
			| 'fr'
			| 'ka'
			| 'de'
			| 'el'
			| 'gu'
			| 'ha'
			| 'he'
			| 'hi'
			| 'hu'
			| 'id'
			| 'ga'
			| 'it'
			| 'ja'
			| 'kn'
			| 'kk'
			| 'rw_RW'
			| 'ko'
			| 'ky_KG'
			| 'lo'
			| 'lv'
			| 'lt'
			| 'mk'
			| 'ms'
			| 'ml'
			| 'mr'
			| 'nb'
			| 'fa'
			| 'pl'
			| 'pt_BR'
			| 'pt_PT'
			| 'pa'
			| 'ro'
			| 'ru'
			| 'sr'
			| 'sk'
			| 'sl'
			| 'es'
			| 'es_AR'
			| 'es_ES'
			| 'es_MX'
			| 'sw'
			| 'sv'
			| 'ta'
			| 'te'
			| 'th'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'uz'
			| 'vi'
			| 'zu';
		/** Translated message body */
		message: string;
		/** WhatsApp Business Account ID */
		waba_id: string;
		/** Optional media attachment (jpg, jpeg, png, mp4, 3gpp, pdf), max size 20KB */
		attachment?: FileInput;
	};
	'whatsApp.getChannelConfiguration': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWhatsappchannelScreenNameRegexInput;
		/** Unique identifier of the app */
		app_id: string;
	};
	'whatsApp.getFacebookManagerStatus': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWhatsappchannelScreenNameRegexInput;
	};
	'whatsApp.getMessageTemplate': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWhatsappchannelScreenNameRegexInput;
		/** Unique identifier of the template */
		template_id: string;
	};
	'whatsApp.getTemplateTranslation': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWhatsappchannelScreenNameRegexInput;
		/** Unique identifier of the template */
		template_id: string;
		/** Unique identifier of the translation */
		translation_id: string;
	};
	'whatsApp.getWalletCredits': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWhatsappchannelScreenNameRegexInput;
	};
	'whatsApp.initiatePhoneOtp': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWhatsappchannelScreenNameRegexInput;
		/** Unique identifier of the app */
		app_id: string;
		/** Phone number in E.164 format */
		phone_number: string;
		/** OTP delivery method */
		type?: 'sms' | 'voice';
	};
	'whatsApp.purchaseWalletCredits': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWhatsappchannelScreenNameRegexInput;
		/** Number of credits to purchase on renewal */
		renewal_credit_count?: number;
		/** Credit threshold to trigger auto-renewal */
		renewal_threshold?: number;
		/** Whether to enable automatic credit renewal */
		auto_renewal?: boolean;
	};
	'whatsApp.updateChannelConfiguration': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWhatsappchannelScreenNameRegexInput;
		/** Unique identifier of the app */
		app_id: string;
		chat_inactivity_rules?: ZohoSalesIQWhatsappchannelChatInactivityRulesInput;
		/** Department IDs to associate */
		associated_departments?: Array<string>;
		/** Seconds after which missed chat closes */
		missed_chat_closure_time?: number;
		/** Whether the WhatsApp channel should be enabled */
		enabled?: boolean;
	};
	'whatsApp.updateMessageTemplate': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWhatsappchannelScreenNameRegexInput;
		/** Unique identifier of the template */
		template_id: string;
		/** Whether to enable or disable the template */
		enabled?: boolean;
		/** Template language code */
		language?:
			| 'af'
			| 'sq'
			| 'ar'
			| 'az'
			| 'bn'
			| 'bg'
			| 'ca'
			| 'zh_CN'
			| 'zh_HK'
			| 'zh_TW'
			| 'hr'
			| 'cs'
			| 'da'
			| 'nl'
			| 'en'
			| 'en_GB'
			| 'en_US'
			| 'et'
			| 'fil'
			| 'fi'
			| 'fr'
			| 'ka'
			| 'de'
			| 'el'
			| 'gu'
			| 'ha'
			| 'he'
			| 'hi'
			| 'hu'
			| 'id'
			| 'ga'
			| 'it'
			| 'ja'
			| 'kn'
			| 'kk'
			| 'rw_RW'
			| 'ko'
			| 'ky_KG'
			| 'lo'
			| 'lv'
			| 'lt'
			| 'mk'
			| 'ms'
			| 'ml'
			| 'mr'
			| 'nb'
			| 'fa'
			| 'pl'
			| 'pt_BR'
			| 'pt_PT'
			| 'pa'
			| 'ro'
			| 'ru'
			| 'sr'
			| 'sk'
			| 'sl'
			| 'es'
			| 'es_AR'
			| 'es_ES'
			| 'es_MX'
			| 'sw'
			| 'sv'
			| 'ta'
			| 'te'
			| 'th'
			| 'tr'
			| 'uk'
			| 'ur'
			| 'uz'
			| 'vi'
			| 'zu';
		/** Template title/name */
		title?: string;
		/** Template message body */
		message?: string;
		components?: ZohoSalesIQWhatsappchannelWhatsappTemplateComponentsInput;
		/** Optional media attachment (jpg, jpeg, png, mp4, 3gpp, pdf), max size 20KB */
		attachment?: FileInput;
	};
	'whatsApp.updateTemplateTranslation': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWhatsappchannelScreenNameRegexInput;
		/** Unique identifier of the template */
		template_id: string;
		/** Unique identifier of the translation */
		translation_id: string;
		components?: ZohoSalesIQWhatsappchannelWhatsappTemplateComponentsInput;
		/** Updated translated message body */
		message?: string;
		/** Optional media attachment (jpg, jpeg, png, mp4, 3gpp, pdf), max size 20KB */
		attachment?: FileInput;
	};
	'whatsApp.verifyPhoneNumberOtp': {
		/** Portal screen name */
		screen_name: ZohoSalesIQWhatsappchannelScreenNameRegexInput;
		/** Unique identifier of the app */
		app_id: string;
		/** Phone number in E.164 format */
		phone_number: string;
		/** 6-digit OTP code to verify */
		value?: string;
	};
};

export type ZohoSalesIQOperationOutputs = {
	'aiBots.getAnswerbot': {
		object?: string | null;
		url?: string | null;
		data?: {
			working_hours?: Array<string> | null;
			app?: {
				name?: string | null;
				enabled?: boolean | null;
				id?: string | null;
			} | null;
			handoff_enabled?: boolean | null;
			chat_inactivity_rules?: {
				enabled?: boolean | null;
				rules?: {
					'1'?: {
						delay_mins?: number | null;
						followup_actions?: {
							th?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							ka?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							nb?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							zh?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							ar?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							ms?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							pt?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							sv?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							default?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							de?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							pl?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							sl?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							da?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							sk?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							ga?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							vi?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							ja?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							cs?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							fr?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							it?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							ru?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							fi?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							ro?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							ca?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							id?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							uk?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							fil?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							hy?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							es?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							hu?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							hr?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							en?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							el?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							ko?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							bg?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							no?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							tr?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							hi?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							nl?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
							he?: Array<{
								status?: boolean | null;
								text?: string | null;
								id?: string | null;
							}> | null;
						} | null;
						message?: {
							ko?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							id?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							th?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							fr?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							hy?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							ka?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							vi?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							hu?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							de?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							hr?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							da?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							sv?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							ar?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							hi?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							zh?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							he?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							cs?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							sl?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							sk?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							es?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							ja?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							no?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							el?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							pt?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							nl?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							ca?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							default?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							ru?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							it?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							pl?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							nb?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							ro?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							ga?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							tr?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
						} | null;
						action?: string | null;
					} | null;
					'2'?: {
						delay_mins?: number | null;
						message?: {
							ko?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							id?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							ms?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							th?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							fr?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							hy?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							ka?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							vi?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							hu?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							de?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							hr?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							da?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							sv?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							ar?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							hi?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							zh?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							he?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							cs?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							sl?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							sk?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							es?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							ja?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							no?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							el?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							pt?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							nl?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							ca?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							default?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							ru?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							it?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							pl?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							nb?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							ro?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							ga?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
							tr?: {
								replies?: Array<{
									text?: string | null;
								}> | null;
							} | null;
						} | null;
						action?: string | null;
					} | null;
				} | null;
			} | null;
			modified_by?: string | null;
			resource_engine?: string | null;
			image_url?: string | null;
			enabled?: boolean | null;
			handoff_configs?: {
				ja?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				tr?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				ko?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				el?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				no?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				nl?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				hi?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				he?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				cs?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				th?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				it?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				fr?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				zh?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				ru?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				nb?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				ka?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				ro?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				ar?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				id?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				sv?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				ca?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				ms?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				pt?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				default?: {
					available_ack?: Array<string> | null;
					text?: string | null;
					ack?: string | null;
				} | null;
				pl?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				hy?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				sl?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				sk?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				de?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				hu?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				vi?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				es?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				da?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				hr?: {
					text?: string | null;
					ack?: string | null;
				} | null;
				ga?: {
					text?: string | null;
					ack?: string | null;
				} | null;
			} | null;
			resources?: {
				smalltalks?: {
					package_name?: string | null;
					enabled?: boolean | null;
					package_id?: string | null;
				} | null;
				webpages?: boolean | null;
				articles?: boolean | null;
				faqs?: boolean | null;
			} | null;
			triggering_events?: {
				message_type?: string | null;
				enabled?: boolean | null;
				type?: string | null;
				message?: string | null;
				time?: string | null;
			} | null;
			is_draft?: boolean | null;
			name?: string | null;
			language_code?: string | null;
			description?: string | null;
			department_ids?: Array<string> | null;
			prompt_message?: string | null;
			primary_language?: string | null;
			waiting_messages?: Array<string> | null;
			handoff_type?: string | null;
			selected_audience_set?: string | null;
			supported_languages?: Array<string> | null;
			modified_at?: string | null;
			image_fkey?: string | null;
			image_id?: string | null;
			response_config?: {
				non_businesshours?: {
					followup_actions?: Array<string> | null;
					text?: string | null;
				} | null;
				match?: {
					reference_label?: string | null;
					followup_actions?: Array<string> | null;
					show_references?: boolean | null;
					streaming_response?: boolean | null;
					suggestion_limit?: number | null;
					text?: string | null;
				} | null;
				followup_actions?: {
					connect_operator?: {
						response?: string | null;
						text?: string | null;
					} | null;
					end_chat?: {
						response?: string | null;
						text?: string | null;
					} | null;
					continue_bot?: {
						response?: string | null;
						text?: string | null;
					} | null;
					leave_message?: {
						response?: string | null;
						text?: string | null;
					} | null;
				} | null;
				operator_busy?: {
					followup_actions?: Array<string> | null;
					text?: string | null;
				} | null;
				no_match?: {
					resource_suggestion?: {
						enabled?: boolean | null;
						text?: string | null;
					} | null;
					followup_actions?: Array<string> | null;
					suggestion_limit?: number | null;
					text?: string | null;
				} | null;
				system_failure?: {
					followup_actions?: Array<string> | null;
					text?: string | null;
				} | null;
			} | null;
			feedback?: {
				negative_feedback?: {
					enabled?: boolean | null;
				} | null;
				positive_feedback?: {
					enabled?: boolean | null;
				} | null;
				collect_feedback?: boolean | null;
			} | null;
			handoff_to_follow_businesshour?: boolean | null;
			id?: string | null;
			resource_departments?: Array<string> | null;
			trigger_handler?: {
				default?: {
					replies?: Array<{
						text?: string | null;
					}> | null;
				} | null;
			} | null;
			custom_handoff?: {
				enabled?: boolean | null;
				text?: string | null;
			} | null;
			stats?: {
				chat_duration?: string | null;
				last_used?: string | null;
				chats_resolved?: string | null;
				chats_transferred?: string | null;
				chats_attended?: string | null;
			} | null;
			typing_delay?: string | null;
			global_tags?: {
				enabled?: boolean | null;
			} | null;
			departments?: Array<{
				enabled?: boolean | null;
				department_status?: boolean | null;
				name?: string | null;
				id?: string | null;
			}> | null;
			channels?: Array<string> | null;
			audience_sets?: {
				'0'?: {
					and_criteria?: Array<{
						or_criteria?: Array<{
							comparator?: string | null;
							values?: Array<string> | null;
							field_name?: string | null;
						}> | null;
					}> | null;
					title?: string | null;
				} | null;
			} | null;
			ai_engine?: string | null;
			use_resources?: boolean | null;
		} | null;
	};
	'aiBots.previewAnswerbotMessagehandler': {
		url?: string | null;
		object?: string | null;
		data?: {
			msglist?: Array<{
				msgid?: string | null;
				time?: string | null;
				meta?: {
					suggestions?: Array<{
						text?: string | null;
						id?: string | null;
					}> | null;
					feedback?: boolean | null;
					version?: number | null;
					typing_delay?: number | null;
				} | null;
				msg?: string | null;
				mtype?: number | null;
			}> | null;
			action?: string | null;
		} | null;
	};
	'articleCategories.createArticleCategory': {
		url?: string | null;
		object?: string | null;
		data?: {
			order?: number | null;
			articles_modified_time?: string | null;
			enabled?: boolean | null;
			department_id?: string | null;
			name_translations?: {
				'498152000000002105'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002104'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002103'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002102'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002101'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002089'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002100'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002088'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002087'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002086'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002085'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002084'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002083'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002082'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002081'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002080'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002099'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002098'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002097'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002096'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002095'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002094'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002093'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002092'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002091'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002090'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002079'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002078'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002077'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002076'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002075'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002074'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002073'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002072'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
			} | null;
			id?: string | null;
		} | null;
	};
	'articleCategories.getArticleCategory': {
		url?: string | null;
		object?: string | null;
		data?: {
			order?: number | null;
			articles_modified_time?: string | null;
			enabled?: boolean | null;
			department_id?: string | null;
			name_translations?: {
				'498152000000002105'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002104'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002103'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002102'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002101'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002089'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002100'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002088'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002087'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002086'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002085'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002084'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002083'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002082'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002081'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002080'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002099'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002098'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002097'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002096'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002095'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002094'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002093'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002092'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002091'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002090'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002079'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002078'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002077'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002076'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002075'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002074'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002073'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002072'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
			} | null;
			id?: string | null;
		} | null;
	};
	'articleCategories.updateArticleCategory': {
		url?: string | null;
		object?: string | null;
		data?: {
			order?: number | null;
			articles_modified_time?: string | null;
			enabled?: boolean | null;
			department_id?: string | null;
			name_translations?: {
				'498152000000002105'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002104'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002103'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002102'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002101'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002089'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002100'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002088'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002087'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002086'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002085'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002084'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002083'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002082'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002081'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002080'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002099'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002098'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002097'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002096'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002095'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002094'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002093'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002092'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002091'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002090'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002079'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002078'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002077'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002076'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002075'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002074'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002073'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002072'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
			} | null;
			id?: string | null;
		} | null;
	};
	'articleLanguages.updateArticleLanguage':
		| {
				object?: string | null;
				url?: string | null;
				data?: {
					modified_time?: string | null;
					id?: string | null;
					code?: string | null;
					status?: string | null;
					created_by?: {
						email?: string | null;
						display_name?: string | null;
						type?: string | null;
						image_url?: string | null;
						id?: string | null;
					} | null;
					modified_by?: {
						email?: string | null;
						display_name?: string | null;
						type?: string | null;
						image_url?: string | null;
						id?: string | null;
					} | null;
					created_time?: string | null;
					default?: boolean | null;
					articles_count?: {
						user?: number | null;
						total?: number | null;
					} | null;
				} | null;
		  }
		| {
				/** ZohoSalesIQ accepted the call; it answered with no body. */ success: true;
		  };
	'articles.create':
		| {
				url?: string | null;
				object?: string | null;
				data?: {
					channels?: Array<string> | null;
					modifier?: {
						name?: string | null;
						email?: string | null;
						display_name?: string | null;
						type?: string | null;
						image_url?: string | null;
						id?: string | null;
					} | null;
					writer_url?: string | null;
					published_title?: string | null;
					type?: string | null;
					modified_time?: string | null;
					public_url?: string | null;
					enabled?: boolean | null;
					creator?: {
						name?: string | null;
						email?: string | null;
						display_name?: string | null;
						type?: string | null;
						image_url?: string | null;
						id?: string | null;
					} | null;
					id?: string | null;
					department_id?: string | null;
					language?: {
						code?: string | null;
						id?: string | null;
					} | null;
					category?: {
						name?: string | null;
						id?: string | null;
					} | null;
					content?: string | null;
					drafted_time?: string | null;
					published_time?: string | null;
					published?: boolean | null;
					created_time?: string | null;
					stats?: {
						viewed?: string | null;
						used?: string | null;
						liked?: string | null;
						disliked?: string | null;
					} | null;
					title?: string | null;
					titles?: Array<{
						default?: boolean | null;
						title_id?: string | null;
						title?: string | null;
					}> | null;
				} | null;
		  }
		| {
				/** ZohoSalesIQ accepted the call; it answered with no body. */ success: true;
		  };
	'articles.createTranslation': {
		url?: string | null;
		object?: string | null;
		data?: Array<{
			modified_time?: string | null;
			id?: string | null;
			translation_status?: string | null;
			modifier?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			drafted_time?: string | null;
			language?: {
				code?: string | null;
				id?: string | null;
			} | null;
			stats?: {
				viewed?: number | null;
				used?: number | null;
				liked?: number | null;
				disliked?: number | null;
			} | null;
			enabled?: boolean | null;
			published?: boolean | null;
			title?: string | null;
			created_time?: string | null;
		}> | null;
	};
	'articles.createTranslationTitles': {
		url?: string | null;
		object?: string | null;
		data?: {
			channels?: Array<string> | null;
			modifier?: {
				name?: string | null;
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			writer_url?: string | null;
			type?: string | null;
			modified_time?: string | null;
			public_url?: string | null;
			enabled?: boolean | null;
			creator?: {
				name?: string | null;
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			language_variants?: Array<{
				code?: string | null;
				id?: string | null;
			}> | null;
			id?: string | null;
			department_id?: string | null;
			language?: {
				code?: string | null;
				id?: string | null;
			} | null;
			category?: {
				name?: string | null;
				id?: string | null;
			} | null;
			drafted_time?: string | null;
			master_language?: {
				code?: string | null;
				id?: string | null;
			} | null;
			published_time?: string | null;
			published?: boolean | null;
			created_time?: string | null;
			stats?: {
				viewed?: string | null;
				used?: string | null;
				liked?: string | null;
				disliked?: string | null;
			} | null;
			title?: string | null;
			titles?: Array<{
				default?: boolean | null;
				title_id?: string | null;
				title?: string | null;
			}> | null;
		} | null;
	};
	'articles.delete': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'articles.deleteMany': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'articles.get': {
		url?: string | null;
		object?: string | null;
		data?: {
			channels?: Array<string> | null;
			modifier?: {
				name?: string | null;
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			writer_url?: string | null;
			type?: string | null;
			modified_time?: string | null;
			followups?: Array<string> | null;
			public_url?: string | null;
			enabled?: boolean | null;
			creator?: {
				name?: string | null;
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			language_variants?: Array<{
				code?: string | null;
				id?: string | null;
			}> | null;
			id?: string | null;
			department_id?: string | null;
			language?: {
				code?: string | null;
				id?: string | null;
			} | null;
			category?: {
				name?: string | null;
				id?: string | null;
			} | null;
			content?: string | null;
			drafted_time?: string | null;
			published_content?: string | null;
			master_language?: {
				code?: string | null;
				id?: string | null;
			} | null;
			published_time?: string | null;
			published?: boolean | null;
			created_time?: string | null;
			stats?: {
				viewed?: string | null;
				used?: string | null;
				liked?: string | null;
				disliked?: string | null;
			} | null;
			attachments?: Array<string> | null;
			title?: string | null;
			titles?: Array<{
				default?: boolean | null;
				title_id?: string | null;
				title?: string | null;
			}> | null;
		} | null;
	};
	'articles.list': {
		url?: string | null;
		object?: string | null;
		data?: Array<{
			channels?: Array<string> | null;
			modifier?: {
				name?: string | null;
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			writer_url?: string | null;
			published_title?: string | null;
			type?: string | null;
			modified_time?: string | null;
			followups?: Array<string> | null;
			public_url?: string | null;
			enabled?: boolean | null;
			creator?: {
				name?: string | null;
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			id?: string | null;
			department_id?: string | null;
			language?: {
				code?: string | null;
				id?: string | null;
			} | null;
			category?: {
				name?: string | null;
				id?: string | null;
			} | null;
			drafted_time?: string | null;
			published_time?: string | null;
			published?: boolean | null;
			created_time?: string | null;
			stats?: {
				viewed?: string | null;
				used?: string | null;
				liked?: string | null;
				disliked?: string | null;
			} | null;
			attachments?: Array<string> | null;
			title?: string | null;
			titles?: Array<{
				default?: boolean | null;
				title_id?: string | null;
				title?: string | null;
			}> | null;
		}> | null;
		sync_time?: string | null;
	};
	'articles.updateTranslation': {
		url?: string | null;
		object?: string | null;
		data?: {
			channels?: Array<string> | null;
			modifier?: {
				name?: string | null;
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			writer_url?: string | null;
			type?: string | null;
			modified_time?: string | null;
			public_url?: string | null;
			enabled?: boolean | null;
			creator?: {
				name?: string | null;
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			language_variants?: Array<{
				code?: string | null;
				id?: string | null;
			}> | null;
			id?: string | null;
			department_id?: string | null;
			language?: {
				code?: string | null;
				id?: string | null;
			} | null;
			category?: {
				name?: string | null;
				id?: string | null;
			} | null;
			content?: string | null;
			drafted_time?: string | null;
			published_content?: string | null;
			master_language?: {
				code?: string | null;
				id?: string | null;
			} | null;
			published_time?: string | null;
			published?: boolean | null;
			created_time?: string | null;
			stats?: {
				viewed?: string | null;
				used?: string | null;
				liked?: string | null;
				disliked?: string | null;
			} | null;
			title?: string | null;
			titles?: Array<{
				default?: boolean | null;
				title_id?: string | null;
				title?: string | null;
			}> | null;
		} | null;
	};
	'articles.updateTranslations': {
		url?: string | null;
		object?: string | null;
		data?: Array<{
			modified_time?: string | null;
			id?: string | null;
			modifier?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			drafted_time?: string | null;
			language?: {
				code?: string | null;
				id?: string | null;
			} | null;
			stats?: {
				viewed?: number | null;
				used?: number | null;
				liked?: number | null;
				disliked?: number | null;
			} | null;
			titles?: Array<{
				default?: boolean | null;
				title_id?: string | null;
				title?: string | null;
			}> | null;
			enabled?: boolean | null;
			published?: boolean | null;
			published_time?: string | null;
			title?: string | null;
			created_time?: string | null;
		}> | null;
	};
	'blockedIps.addBlockedIpComment': {
		/** API endpoint URL */
		url?: string | null;
		/** Response object type */
		object?: string | null;
		/** Response data */
		data?: {
			/** Operator who created the comment */
			createdBy?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Timestamp when the comment was created (epoch ms) */
			createdTime?: string | null;
			/** Timestamp when the comment was last modified (epoch ms) */
			modifiedTime?: string | null;
			/** ID of the parent entry */
			parentID?: string | null;
			/** Operator who last modified the comment */
			modifiedBy?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Comment text content */
			comment?: string | null;
			/** Unique identifier of the blocked IP entry */
			id?: string | null;
		} | null;
	};
	'blockedIps.blockIp': {
		/** API endpoint URL */
		url?: string | null;
		/** Response object type */
		object?: string | null;
		/** Response data */
		data?: {
			/** Timestamp when the record was created (epoch ms) */
			created_time?: string | null;
			/** Timestamp when the record was last modified (epoch ms) */
			modified_time?: string | null;
			/** Timestamp when the IP was blocked (epoch ms) */
			blocked_time?: string | null;
			/** Number of comments */
			comments_count?: number | null;
			/** Operator who blocked the IP */
			blocked_by?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Blocked IP address or range */
			ip?: string | null;
			/** Operator who last modified the record */
			modifier?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Unique identifier of the blocked IP entry */
			id?: string | null;
			/** Approval expiry timestamp */
			approval_expiry?: string | null;
			/** Block expiry timestamp (epoch ms) or -1 for permanent */
			blocking_duration?: string | null;
			/** Current status of the entry */
			status?: string | null;
		} | null;
	};
	'blockedIps.getBlockedIp': {
		/** API endpoint URL */
		url?: string | null;
		/** Response object type */
		object?: string | null;
		/** Response data */
		data?: {
			/** Timestamp when the record was created (epoch ms) */
			created_time?: string | null;
			/** Timestamp when the record was last modified (epoch ms) */
			modified_time?: string | null;
			/** Timestamp when the IP was blocked (epoch ms) */
			blocked_time?: string | null;
			/** Number of comments */
			comments_count?: number | null;
			/** Operator who blocked the IP */
			blocked_by?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Blocked IP address or range */
			ip?: string | null;
			/** Operator who last modified the record */
			modifier?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Unique identifier of the blocked IP entry */
			id?: string | null;
			/** Approval expiry timestamp */
			approval_expiry?: string | null;
			/** Block expiry timestamp (epoch ms) or -1 for permanent */
			blocking_duration?: string | null;
			/** Current status of the entry */
			status?: string | null;
		} | null;
	};
	'blockedIps.getBlockedIpActivities': {
		/** API endpoint URL */
		url?: string | null;
		/** Response object type */
		object?: string | null;
		/** Response data */
		data?: {
			/** Whether more activities are available */
			has_more?: boolean | null;
			/** Total number of activities */
			total_activities?: number | null;
			/** List of activity entries */
			activities?: Array<{
				type?: string | null;
				info?: {
					event_info?: {
						id?: string | null;
						comment?: string | null;
					} | null;
					event_by?: {
						email?: string | null;
						display_name?: string | null;
						type?: string | null;
						image_url?: string | null;
						id?: string | null;
					} | null;
				} | null;
				time?: string | null;
				id?: string | null;
			}> | null;
		} | null;
	};
	'blockedIps.getBlockedIpComment': {
		/** API endpoint URL */
		url?: string | null;
		/** Response object type */
		object?: string | null;
		/** Response data */
		data?: {
			/** Operator who created the comment */
			createdBy?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Timestamp when the comment was created (epoch ms) */
			createdTime?: string | null;
			/** Timestamp when the comment was last modified (epoch ms) */
			modifiedTime?: string | null;
			/** ID of the parent entry */
			parentID?: string | null;
			/** Operator who last modified the comment */
			modifiedBy?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Comment text content */
			comment?: string | null;
			/** Unique identifier of the blocked IP entry */
			id?: string | null;
		} | null;
	};
	'blockedIps.updateBlockedIpComment': {
		/** API endpoint URL */
		url?: string | null;
		/** Response object type */
		object?: string | null;
		/** Response data */
		data?: {
			/** Version history of the comment */
			versions?: Array<{
				time?: string | null;
				comment?: string | null;
			}> | null;
			/** Operator who created the comment */
			createdBy?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Timestamp when the comment was created (epoch ms) */
			createdTime?: string | null;
			/** Timestamp when the comment was last modified (epoch ms) */
			modifiedTime?: string | null;
			/** ID of the parent entry */
			parentID?: string | null;
			/** Operator who last modified the comment */
			modifiedBy?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Comment text content */
			comment?: string | null;
			/** Unique identifier of the blocked IP entry */
			id?: string | null;
		} | null;
	};
	'blockedIps.updateBlockedIpStatus': {
		/** API endpoint URL */
		url?: string | null;
		/** Response object type */
		object?: string | null;
		/** Response data */
		data?: {
			/** Timestamp when the record was created (epoch ms) */
			created_time?: string | null;
			/** Timestamp when the record was last modified (epoch ms) */
			modified_time?: string | null;
			/** Timestamp when the IP was blocked (epoch ms) */
			blocked_time?: string | null;
			/** Number of comments */
			comments_count?: number | null;
			/** Operator who blocked the IP */
			blocked_by?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Blocked IP address or range */
			ip?: string | null;
			/** Operator who last modified the record */
			modifier?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Unique identifier of the blocked IP entry */
			id?: string | null;
			/** Approval expiry timestamp */
			approval_expiry?: string | null;
			/** Block expiry timestamp (epoch ms) or -1 for permanent */
			blocking_duration?: string | null;
			/** Current status of the entry */
			status?: string | null;
		} | null;
	};
	'bots.create': ZohoSalesIQZobotBotDetailResponse;
	'bots.generateWebhookKey': ZohoSalesIQZobotBotKeyResponse;
	'bots.get': ZohoSalesIQZobotBotDetailResponse;
	'bots.getContextHandler': {
		/** API endpoint path that produced this response. */
		url?: string | null;
		/** Top-level response object type. */
		object?: string | null;
		/** Draft state and any unpublished `context_handler` configurations for the bot. */
		data?: {
			/** Unpublished `context_handler` configurations pending publish. */
			unpublishedhandlers?: Array<ZohoSalesIQZobotContextHandler> | null;
			/** Whether any draft changes exist for this handler. */
			drafted?: boolean | null;
		} | null;
	};
	'bots.getExecutionLogConversation': ZohoSalesIQZobotBotExecutionLogDetailsResponse;
	'bots.getExecutionLogData': ZohoSalesIQZobotBotExecutionLogDataResponse;
	'bots.getFailureHandler': {
		/** API endpoint path that produced this response. */
		url?: string | null;
		/** Top-level response object type. */
		object?: string | null;
		/** Draft state and any unpublished `failure_handler` configurations for the bot. */
		data?: {
			/** Unpublished `failure_handler` configurations pending publish. */
			unpublishedhandlers?: Array<ZohoSalesIQZobotFailureHandler> | null;
			/** Whether any draft changes exist for this handler. */
			drafted?: boolean | null;
		} | null;
	};
	'bots.getMessageHandler': {
		/** API endpoint path that produced this response. */
		url?: string | null;
		/** Top-level response object type. */
		object?: string | null;
		/** Draft state and any unpublished `message_handler` configurations for the bot. */
		data?: {
			/** Unpublished `message_handler` configurations pending publish. */
			unpublishedhandlers?: Array<ZohoSalesIQZobotMessageHandler> | null;
			/** Whether any draft changes exist for this handler. */
			drafted?: boolean | null;
		} | null;
	};
	'bots.getPreviewExecutionLogData': ZohoSalesIQZobotBotExecutionLogDataResponse;
	'bots.getTriggerHandler': {
		/** API endpoint path that produced this response. */
		url?: string | null;
		/** Top-level response object type. */
		object?: string | null;
		/** Draft state and any unpublished `trigger_handler` configurations for the bot. */
		data?: {
			/** Unpublished `trigger_handler` configurations pending publish. */
			unpublishedhandlers?: Array<ZohoSalesIQZobotTriggerHandler> | null;
			/** Whether any draft changes exist for this handler. */
			drafted?: boolean | null;
		} | null;
	};
	'bots.invokeMessageHandler': ZohoSalesIQZobotBotExecutionResponse;
	'bots.invokeTriggerHandler': ZohoSalesIQZobotBotExecutionResponse;
	'bots.list': ZohoSalesIQZobotBotListResponse;
	'bots.update': ZohoSalesIQZobotBotDetailResponse;
	'bots.updateHandlers': ZohoSalesIQZobotSuccessResponse;
	'bots.uploadPreviewFile': ZohoSalesIQZobotBotFileUploadResponse;
	'calls.get': {
		/** Canonical URL of this call resource. */
		url?: string | null;
		/** Resource type identifier, typically 'calls'. */
		object?: string | null;
		/** Detailed information for the requested call. */
		data?: {
			/** Unique identifier of the call. */
			id?: string | null;
			/** Lifecycle status of the call (initiated, ended, missed, etc.). */
			status?: string | null;
			/** Media type of the call, such as audio or video. */
			type?: string | null;
			/** Initiator details for the call. */
			initiated_by?: {
				/** Role of the initiator (visitor or operator). */
				type?: string | null;
			} | null;
			/** Entity that ended the call, if applicable. */
			ended_by?: {
				/** Role of the participant who ended the call. */
				type?: string | null;
				/** Identifier of the participant who ended the call. */
				id?: string | null;
			} | null;
			/** Last participant who attended the call. */
			last_attender?: {
				/** Role of the last attender. */
				type?: string | null;
				/** Identifier of the last attender. */
				id?: string | null;
			} | null;
			/** Timestamp (epoch ms) when the call was created. */
			created_time?: string | null;
			/** Timestamp (epoch ms) when the call was picked up. */
			pickup_time?: string | null;
			/** Timestamp (epoch ms) when media connection was established. */
			connected_time?: string | null;
			/** Timestamp (epoch ms) when the call ended. */
			ended_time?: string | null;
			/** Indicates whether a voicemail is available for this call. */
			voice_message_available?: boolean | null;
			/** Indicates whether a call recording is available. */
			recording_available?: boolean | null;
			/** Indicates whether a generated summary is available. */
			summary_available?: boolean | null;
			/** Indicates whether a transcript is available. */
			transcript_available?: boolean | null;
			/** List of participants involved in the call. */
			participants?: Array<{
				/** Unique identifier of the participant. */
				id?: string | null;
				/** Participant status within the call (joined, end, etc.). */
				status?: string | null;
				/** Display name of the participant. */
				name?: string | null;
				/** Role of the participant (owner, guest, operator, visitor). */
				participant_type?: string | null;
				/** Email address of the participant, when available. */
				email?: string | null;
			}> | null;
			/** Latest attachment or recording associated with the call. */
			attachment?: {
				/** Attachment message payload containing file details. */
				message?: {
					/** Metadata for the attached media file. */
					file?: {
						/** Origin of the recording (e.g., rtcp). */
						source?: string | null;
						/** File name of the attachment. */
						name?: string | null;
						/** Relative URL to download or stream the file. */
						url?: string | null;
						/** Length of the recording in milliseconds. */
						duration?: string | null;
						/** Type of recording (audio or video). */
						recording_type?: string | null;
						/** Identifier of the attachment record. */
						attachment_id?: number | null;
						/** Sequence index of the attachment within the call. */
						index?: string | null;
						/** Attachment category (recording, message, etc.). */
						att_type?: string | null;
						/** MIME type of the attachment. */
						type?: string | null;
						/** Message identifier associated with the attachment. */
						mid?: string | null;
						/** File size in kilobytes. */
						size?: string | null;
					} | null;
				} | null;
				/** Timestamp (epoch ms) when the attachment was recorded or added. */
				time?: string | null;
				/** Timestamp (epoch ms) of the last message in the conversation. */
				last_message_time?: string | null;
				/** Identifier of the attachment message. */
				id?: string | null;
			} | null;
			/** Department associated with the call. */
			department?: {
				/** Department identifier. */
				id?: string | null;
				/** Display name of the department. */
				name?: string | null;
			} | null;
			/** Conversation context associated with the call. */
			conversation?: {
				/** Conversation identifier. */
				id?: string | null;
				/** Current status of the conversation. */
				status?: string | null;
				/** Conversation channel type (chat, call, etc.). */
				type?: string | null;
				/** Timestamp (epoch ms) when the conversation started. */
				in_time?: string | null;
				/** External or human-readable reference for the conversation. */
				reference_id?: string | null;
			} | null;
			/** Brand or app associated with the call. */
			brand?: {
				/** Brand identifier. */
				id?: string | null;
				/** Display name of the brand. */
				name?: string | null;
			} | null;
		} | null;
	};
	'calls.list': {
		/** Canonical URL of this call collection. */
		url?: string | null;
		/** Resource type identifier, typically 'list'. */
		object?: string | null;
		/** Array of call records returned for the account. */
		data?: Array<{
			/** Unique identifier of the call. */
			id?: string | null;
			/** Lifecycle status of the call (initiated, ended, cancelled, missed, rejected, etc.). */
			status?: string | null;
			/** Media type of the call, such as audio, video, or screen_share. */
			type?: string | null;
			/** Initiator details for the call. */
			initiated_by?: {
				/** Role of the initiator (visitor or operator). */
				type?: string | null;
				/** Identifier of the participant who initiated the call. */
				id?: string | null;
			} | null;
			/** Entity that ended the call, if applicable. */
			ended_by?: {
				/** Role of the participant who ended the call. */
				type?: string | null;
				/** Identifier of the participant who ended the call. */
				id?: string | null;
			} | null;
			/** Last participant who attended the call. */
			last_attender?: {
				/** Role of the last attender. */
				type?: string | null;
				/** Identifier of the last attender. */
				id?: string | null;
			} | null;
			/** Timestamp (epoch ms) when the call was created. */
			created_time?: string | null;
			/** Timestamp (epoch ms) when the call was picked up. */
			pickup_time?: string | null;
			/** Timestamp (epoch ms) when media connection was established. */
			connected_time?: string | null;
			/** Timestamp (epoch ms) when the call ended. */
			ended_time?: string | null;
			/** Timestamp (epoch ms) when the call was cancelled, if applicable. */
			cancelled_time?: string | null;
			/** Timestamp (epoch ms) when the call was marked as missed, if applicable. */
			missed_time?: string | null;
			/** Timestamp (epoch ms) when the call was rejected, if applicable. */
			rejected_time?: string | null;
			/** Indicates whether a voicemail is available for this call. */
			voice_message_available?: boolean | null;
			/** Indicates whether a call recording is available. */
			recording_available?: boolean | null;
			/** Indicates whether a generated summary is available. */
			summary_available?: boolean | null;
			/** Indicates whether a transcript is available. */
			transcript_available?: boolean | null;
			/** Conversation context associated with the call. */
			conversation?: {
				/** Conversation identifier. */
				id?: string | null;
			} | null;
			/** Department associated with the call. */
			department?: {
				/** Department identifier. */
				id?: string | null;
			} | null;
			/** Brand or app associated with the call. */
			brand?: {
				/** Brand identifier. */
				id?: string | null;
			} | null;
		}> | null;
		/** Flag indicating whether additional pages of data are available. */
		more_data_available?: boolean | null;
	};
	'chatMonitors.create': {
		/** Resource type identifier for the returned entity (e.g., 'list' for collections or 'chatmonitors' for a single resource) */
		object?: string | null;
		/** Canonical API endpoint path that produced this response, relative to the server base URL */
		url?: string | null;
		/** Chat monitor rule object containing the complete configuration, enabled status, monitoring statistics, and unique identifier */
		data?: {
			/** Boolean flag indicating whether this chat monitor rule is currently active and will match incoming conversations */
			enabled?: boolean | null;
			/** Aggregate monitoring statistics for this chat monitor rule, including counts of chats monitored and joined */
			stats?: {
				/** Total number of monitored conversations that the supervisor actively joined as a participant */
				chats_joined?: string | null;
				/** Total number of conversations passively observed by this chat monitor rule since its creation */
				chats_monitored?: string | null;
				/** Epoch timestamp (in milliseconds) of the most recent conversation observed by this monitor; '0' if no conversations have been monitored yet */
				last_monitored_time?: string | null;
			} | null;
			/** Configuration details of the monitoring rule, including the match type, target value, and allowed conversation types */
			monitoring?: {
				/** List of conversation types that this monitor rule applies to, restricting observation to specific channel types */
				conversation_type?: Array<string> | null;
				/** Email address of the visitor whose conversations are being monitored by this rule */
				visitor_email?: string | null;
				/** Category of the monitoring rule that determines the match field; one of 'operator', 'visitor_ip', or 'visitor_email' */
				type?: string | null;
			} | null;
			/** Unique numeric identifier assigned to this chat monitor entry, used for retrieval, update, and deletion operations */
			id?: string | null;
		} | null;
	};
	'chatMonitors.delete': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'chatMonitors.get': {
		/** Resource type identifier for the returned entity (e.g., 'list' for collections or 'chatmonitors' for a single resource) */
		object?: string | null;
		/** Canonical API endpoint path that produced this response, relative to the server base URL */
		url?: string | null;
		/** Chat monitor rule object containing the complete configuration, enabled status, monitoring statistics, and unique identifier */
		data?: {
			/** Boolean flag indicating whether this chat monitor rule is currently active and will match incoming conversations */
			enabled?: boolean | null;
			/** Aggregate monitoring statistics for this chat monitor rule, including counts of chats monitored and joined */
			stats?: {
				/** Total number of monitored conversations that the supervisor actively joined as a participant */
				chats_joined?: string | null;
				/** Total number of conversations passively observed by this chat monitor rule since its creation */
				chats_monitored?: string | null;
				/** Epoch timestamp (in milliseconds) of the most recent conversation observed by this monitor; '0' if no conversations have been monitored yet */
				last_monitored_time?: string | null;
			} | null;
			/** Configuration details of the monitoring rule, including the match type, target value, and allowed conversation types */
			monitoring?: {
				/** List of conversation types that this monitor rule applies to, restricting observation to specific channel types */
				conversation_type?: Array<string> | null;
				/** Email address of the visitor whose conversations are being monitored by this rule */
				visitor_email?: string | null;
				/** Category of the monitoring rule that determines the match field; one of 'operator', 'visitor_ip', or 'visitor_email' */
				type?: string | null;
			} | null;
			/** Unique numeric identifier assigned to this chat monitor entry, used for retrieval, update, and deletion operations */
			id?: string | null;
		} | null;
	};
	'chatMonitors.list': {
		/** Resource type identifier for the returned entity (e.g., 'list' for collections or 'chatmonitors' for a single resource) */
		object?: string | null;
		/** Canonical API endpoint path that produced this response, relative to the server base URL */
		url?: string | null;
		/** Total number of chat monitor records available across all pages, irrespective of the current page size */
		total?: number | null;
		/** Array of chat monitor rule objects, each containing the monitor configuration, enabled status, monitoring statistics, and unique identifier */
		data?: Array<{
			/** Boolean flag indicating whether this chat monitor rule is currently active and will match incoming conversations */
			enabled?: boolean | null;
			/** Aggregate monitoring statistics for this chat monitor rule, including counts of chats monitored and joined */
			stats?: {
				/** Total number of monitored conversations that the supervisor actively joined as a participant */
				chats_joined?: string | null;
				/** Total number of conversations passively observed by this chat monitor rule since its creation */
				chats_monitored?: string | null;
				/** Epoch timestamp (in milliseconds) of the most recent conversation observed by this monitor; '0' if no conversations have been monitored yet */
				last_monitored_time?: string | null;
			} | null;
			/** Configuration details of the monitoring rule, including the match type, target value, and allowed conversation types */
			monitoring?: {
				/** Display name of the operator whose conversations are being monitored by this rule */
				operator_name?: string | null;
				/** List of conversation types that this monitor rule applies to, restricting observation to specific channel types */
				conversation_type?: Array<string> | null;
				/** Unique numeric identifier of the operator whose conversations are being monitored */
				operator_id?: string | null;
				/** Email address of the operator whose conversations are being monitored */
				operator_email?: string | null;
				/** Category of the monitoring rule that determines the match field; one of 'operator', 'visitor_ip', or 'visitor_email' */
				type?: string | null;
			} | null;
			/** Unique numeric identifier assigned to this chat monitor entry, used for retrieval, update, and deletion operations */
			id?: string | null;
		}> | null;
	};
	'chatMonitors.update': {
		/** Resource type identifier for the returned entity (e.g., 'list' for collections or 'chatmonitors' for a single resource) */
		object?: string | null;
		/** Canonical API endpoint path that produced this response, relative to the server base URL */
		url?: string | null;
		/** Chat monitor rule object containing the complete configuration, enabled status, monitoring statistics, and unique identifier */
		data?: {
			/** Boolean flag indicating whether this chat monitor rule is currently active and will match incoming conversations */
			enabled?: boolean | null;
			/** Aggregate monitoring statistics for this chat monitor rule, including counts of chats monitored and joined */
			stats?: {
				/** Total number of monitored conversations that the supervisor actively joined as a participant */
				chats_joined?: string | null;
				/** Total number of conversations passively observed by this chat monitor rule since its creation */
				chats_monitored?: string | null;
				/** Epoch timestamp (in milliseconds) of the most recent conversation observed by this monitor; '0' if no conversations have been monitored yet */
				last_monitored_time?: string | null;
			} | null;
			/** Configuration details of the monitoring rule, including the match type, target value, and allowed conversation types */
			monitoring?: {
				/** List of conversation types that this monitor rule applies to, restricting observation to specific channel types */
				conversation_type?: Array<string> | null;
				/** Email address of the visitor whose conversations are being monitored by this rule */
				visitor_email?: string | null;
				/** Category of the monitoring rule that determines the match field; one of 'operator', 'visitor_ip', or 'visitor_email' */
				type?: string | null;
			} | null;
			/** Unique numeric identifier assigned to this chat monitor entry, used for retrieval, update, and deletion operations */
			id?: string | null;
		} | null;
	};
	'companies.createCompany': ZohoSalesIQCompaniesCompanyDetailResponse;
	'companies.get': ZohoSalesIQCompaniesCompanyDetailResponse;
	'companies.updateCompany': ZohoSalesIQCompaniesUpdateCompanyByIDResponse200;
	'contacts.createNew': ZohoSalesIQContactsCreateNewContactsResponse200;
	'contacts.createView': ZohoSalesIQContactsViewResponse200;
	'contacts.get': ZohoSalesIQContactsGetContactByIDResponse200;
	'contacts.update': ZohoSalesIQContactsUpdateContactByIDResponse200;
	'contacts.updateView': ZohoSalesIQContactsViewResponse200;
	'conversationTags.associateConversationTags': {
		/** API endpoint URL that processed the request */
		url?: string | null;
		/** Response object type identifier (e.g., 'tag_ids_list') */
		object?: string | null;
		/** Response data payload containing tag operation results */
		data?: {
			/** Array of tag IDs that failed to be associated or disassociated */
			failed_tag_ids?: Array<string> | null;
			/** Array of tag objects currently associated with the conversation after the operation */
			associated_tags?: Array<{
				/** Operator who last modified the tag association */
				modifier?: {
					/** Display name of the operator who last modified the tag */
					name?: string | null;
					/** Unique numeric identifier of the operator who last modified the tag */
					id?: string | null;
				} | null;
				/** Current status of the tag (e.g., 'unarchived' or 'archived') */
				status?: string | null;
				/** Hexadecimal color code assigned to the tag for visual identification (e.g., '#00a34a') */
				color?: string | null;
				/** Display name of the tag */
				name?: string | null;
				/** Module the tag belongs to (e.g., 'conversations') */
				module?: string | null;
				/** Whether the tag has been archived and is no longer actively available */
				archived?: boolean | null;
				/** Epoch timestamp (in milliseconds) when the tag association was last modified */
				modified_time?: string | null;
				/** Unique numeric identifier of the tag */
				id?: string | null;
			}> | null;
		} | null;
	};
	'conversationTags.conversationTags.delete': {
		/** API endpoint URL that processed the request */
		url?: string | null;
		/** Response object type identifier (e.g., 'tag_ids_list') */
		object?: string | null;
		/** Response data payload containing tag operation results */
		data?: {
			/** Array of tag IDs that failed to be associated or disassociated */
			failed_tag_ids?: Array<string> | null;
			/** Array of tag objects currently associated with the conversation after the operation */
			associated_tags?: Array<{
				/** Operator who last modified the tag association */
				modifier?: {
					/** Display name of the operator who last modified the tag */
					name?: string | null;
					/** Unique numeric identifier of the operator who last modified the tag */
					id?: string | null;
				} | null;
				/** Current status of the tag (e.g., 'unarchived' or 'archived') */
				status?: string | null;
				/** Hexadecimal color code assigned to the tag for visual identification (e.g., '#00a34a') */
				color?: string | null;
				/** Display name of the tag */
				name?: string | null;
				/** Module the tag belongs to (e.g., 'conversations') */
				module?: string | null;
				/** Whether the tag has been archived and is no longer actively available */
				archived?: boolean | null;
				/** Epoch timestamp (in milliseconds) when the tag association was last modified */
				modified_time?: string | null;
				/** Unique numeric identifier of the tag */
				id?: string | null;
			}> | null;
		} | null;
	};
	'conversationTags.getConversationTags': {
		/** API endpoint URL that processed the request */
		url?: string | null;
		/** Response object type identifier (e.g., 'tag_ids_list') */
		object?: string | null;
		/** Response data payload containing the conversation tags and sync information */
		data?: {
			/** CRC hash value representing the current state of the tag list for cache validation */
			crc?: string | null;
			/** Epoch timestamp (in milliseconds) of the last synchronization for incremental updates */
			sync_time?: string | null;
			/** Array of tag objects associated with the conversation */
			tags?: Array<{
				/** Operator who last modified the tag association */
				modifier?: {
					/** Display name of the operator who last modified the tag */
					name?: string | null;
					/** Unique numeric identifier of the operator who last modified the tag */
					id?: string | null;
				} | null;
				/** Current status of the tag (e.g., 'unarchived' or 'archived') */
				status?: string | null;
				/** Hexadecimal color code assigned to the tag for visual identification (e.g., '#00a34a') */
				color?: string | null;
				/** Display name of the tag */
				name?: string | null;
				/** Module the tag belongs to (e.g., 'conversations') */
				module?: string | null;
				/** Whether the tag has been archived and is no longer actively available */
				archived?: boolean | null;
				/** Epoch timestamp (in milliseconds) when the tag association was last modified */
				modified_time?: string | null;
				/** Unique numeric identifier of the tag */
				id?: string | null;
			}> | null;
		} | null;
	};
	'conversationTags.updateConversationTags': {
		/** API endpoint URL that processed the request */
		url?: string | null;
		/** Response object type identifier (e.g., 'tag_ids_list') */
		object?: string | null;
		/** Response data payload containing tag operation results */
		data?: {
			/** Array of tag IDs that failed to be associated or disassociated */
			failed_tag_ids?: Array<string> | null;
			/** Array of tag objects currently associated with the conversation after the operation */
			associated_tags?: Array<{
				/** Operator who last modified the tag association */
				modifier?: {
					/** Display name of the operator who last modified the tag */
					name?: string | null;
					/** Unique numeric identifier of the operator who last modified the tag */
					id?: string | null;
				} | null;
				/** Current status of the tag (e.g., 'unarchived' or 'archived') */
				status?: string | null;
				/** Hexadecimal color code assigned to the tag for visual identification (e.g., '#00a34a') */
				color?: string | null;
				/** Display name of the tag */
				name?: string | null;
				/** Module the tag belongs to (e.g., 'conversations') */
				module?: string | null;
				/** Whether the tag has been archived and is no longer actively available */
				archived?: boolean | null;
				/** Epoch timestamp (in milliseconds) when the tag association was last modified */
				modified_time?: string | null;
				/** Unique numeric identifier of the tag */
				id?: string | null;
			}> | null;
		} | null;
	};
	'conversations.assignMissed': {
		/** The API endpoint URL */
		url?: string | null;
		/** Response object type */
		object?: string | null;
		/** Response data containing success and/or failure results */
		data?: {
			/** List of successfully processed conversations */
			success_data?: Array<{
				/** Reference ID */
				reference_id?: string | null;
				/** Owner details */
				owner?: {
					/** Image key */
					image_key?: string | null;
					/** Whether screen share is enabled */
					screenshare_enabled?: boolean | null;
					/** Email address */
					email?: string | null;
					/** Name */
					name?: string | null;
					/** Whether the owner is a bot */
					is_bot?: boolean | null;
					/** Whether call is enabled */
					call_enabled?: boolean | null;
					/** Owner ID */
					id?: string | null;
				} | null;
				/** Chat ID */
				chat_id?: string | null;
				/** Reason the chat was missed */
				missed_reason?: string | null;
				/** Attender details */
				attender?: {
					/** Image key */
					image_key?: string | null;
					/** Whether screen share is enabled */
					screenshare_enabled?: boolean | null;
					/** Email address */
					email?: string | null;
					/** Name */
					name?: string | null;
					/** Whether the attender is a bot */
					is_bot?: boolean | null;
					/** Whether call is enabled */
					call_enabled?: boolean | null;
					/** Attender ID */
					id?: string | null;
				} | null;
				/** Conversation type */
				type?: string | null;
				/** List of participants */
				participants?: Array<{
					/** Image key */
					image_key?: string | null;
					/** Whether screen share is enabled */
					screenshare_enabled?: boolean | null;
					/** Email address */
					email?: string | null;
					/** Name */
					name?: string | null;
					/** Whether the participant is a bot */
					is_bot?: boolean | null;
					/** Whether call is enabled */
					call_enabled?: boolean | null;
					/** Participant ID */
					id?: string | null;
				}> | null;
				/** Whether there are unread chats */
				unread_chats?: boolean | null;
				/** Timestamp when the conversation was missed */
				missed_time?: string | null;
				/** Status code */
				status_code?: number | null;
				/** Chat status details */
				chat_status?: {
					/** State key */
					state_key?: string | null;
					/** Status code */
					status_code?: number | null;
					/** State number */
					state?: number | null;
					/** Status ID */
					id?: string | null;
					/** Status label */
					label?: string | null;
					/** Status key */
					status_key?: string | null;
				} | null;
				/** Initial question from the visitor */
				question?: string | null;
				/** Whether notes exist */
				notes?: boolean | null;
				/** Application name */
				app_name?: string | null;
				/** Conversation start timestamp */
				start_time?: string | null;
				/** Conversation ID */
				id?: string | null;
				/** Last message information */
				last_message_info?: {
					/** Sequence ID */
					sequence_id?: string | null;
					/** Sender details */
					sender?: {
						/** Sender name */
						name?: string | null;
						/** Sender type */
						type?: string | null;
						/** Sender ID */
						id?: string | null;
					} | null;
					/** Message type */
					type?: string | null;
					/** Message content */
					message?: {
						/** Text message content */
						text?: string | null;
						/** Info message content */
						message?: string | null;
						/** Message timestamp */
						time?: string | null;
						/** Message mode */
						mode?: string | null;
					} | null;
					/** Message timestamp */
					time?: string | null;
					/** Message ID */
					id?: string | null;
				} | null;
				/** Last modified timestamp */
				last_modified_time?: string | null;
				/** Language of the conversation */
				language?: string | null;
				/** Conversation status label */
				status?: string | null;
				/** Application ID */
				app_id?: string | null;
				/** Department details */
				department?: {
					/** Department name */
					name?: string | null;
					/** Department ID */
					id?: string | null;
				} | null;
				/** Visitor details */
				visitor?: {
					/** Visitor display name */
					name?: string | null;
					/** Country code */
					country_code?: string | null;
					/** Channel information */
					channel_details?: {
						/** Channel type */
						channel?: string | null;
						/** Source URL */
						source?: string | null;
					} | null;
					/** List of supported operations */
					supported_operations?: Array<string> | null;
					/** First name */
					first_name?: string | null;
					/** IP address */
					ip?: string | null;
					/** Salutation */
					salutation?: string | null;
					/** Email address */
					email?: string | null;
					/** Visitor type */
					type?: string | null;
					/** Channel name */
					channel_name?: string | null;
					/** User ID */
					user_id?: string | null;
					/** Last name */
					last_name?: string | null;
				} | null;
			}> | null;
			/** Map of conversation IDs to error details */
			failure_data?: Record<
				string,
				{
					/** Error code */
					code?: number | null;
					/** Error message */
					message?: string | null;
				}
			> | null;
		} | null;
	};
	'conversations.blockIpFrom': {
		/** The API endpoint URL that was called for this request */
		url?: string | null;
		/** The type of resource object returned in the response */
		object?: string | null;
		/** The response data payload containing the conversation details */
		data?: {
			/** The modified time value */
			modified_time?: string | null;
			/** Unique identifier of the resource */
			id?: string | null;
			/** The no of comments value */
			no_of_comments?: number | null;
			/** The app value */
			app?: {
				/** The enabled value */
				enabled?: boolean | null;
				/** The display name value */
				display_name?: string | null;
				/** The image url value */
				image_url?: string | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** The modifier value */
			modifier?: {
				/** Email address of the operator */
				email?: string | null;
				/** The display name value */
				display_name?: string | null;
				/** Type classification of the resource (e.g., chat, lead, operator) */
				type?: string | null;
				/** The image url value */
				image_url?: string | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** The associated with all apps value */
			associated_with_all_apps?: boolean | null;
			/** The is auto picked value */
			is_auto_picked?: boolean | null;
			/** Human-readable status label of the conversation (e.g., Connected, Closed, Waiting) */
			status?: string | null;
			/** The comments value */
			comments?: Array<{
				/** The conversation id value */
				conversation_id?: string | null;
				/** The commenter value */
				commenter?: {
					/** Email address of the operator */
					email?: string | null;
					/** The display name value */
					display_name?: string | null;
					/** Type classification of the resource (e.g., chat, lead, operator) */
					type?: string | null;
					/** The image url value */
					image_url?: string | null;
					/** Unique identifier of the resource */
					id?: string | null;
				} | null;
				/** The comment id value */
				comment_id?: string | null;
				/** The comment type value */
				comment_type?: number | null;
				/** The activities value */
				activities?: Array<string> | null;
				/** Epoch timestamp (in milliseconds) when the event occurred */
				time?: string | null;
				/** The text value */
				text?: string | null;
			}> | null;
			/** IP address of the visitor */
			ip?: string | null;
			/** The blocker value */
			blocker?: {
				/** Email address of the operator */
				email?: string | null;
				/** The display name value */
				display_name?: string | null;
				/** Type classification of the resource (e.g., chat, lead, operator) */
				type?: string | null;
				/** The image url value */
				image_url?: string | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
		} | null;
	};
	'conversations.bulkTagAssociate': {
		/** The API endpoint URL that was called for this request */
		url?: string | null;
		/** The type of resource object returned in the response */
		object?: string | null;
		/** The response data payload containing the conversation details */
		data?: {
			/** The conversations value */
			conversations?: Array<{
				/** The tags value */
				tags?: Array<{
					/** The modifier value */
					modifier?: {
						/** Display name of the operator or entity */
						name?: string | null;
						/** Unique identifier of the resource */
						id?: string | null;
					} | null;
					/** Human-readable status label of the conversation (e.g., Connected, Closed, Waiting) */
					status?: string | null;
					/** The color value */
					color?: string | null;
					/** Display name of the operator or entity */
					name?: string | null;
					/** The module value */
					module?: string | null;
					/** The archived value */
					archived?: boolean | null;
					/** The modified time value */
					modified_time?: string | null;
					/** Unique identifier of the resource */
					id?: string | null;
				}> | null;
				/** Unique identifier of the resource */
				id?: string | null;
			}> | null;
		} | null;
	};
	'conversations.close': {
		/** The API endpoint URL that was called for this request */
		url?: string | null;
		/** The type of resource object returned in the response */
		object?: string | null;
		/** The response data payload containing the conversation details */
		data?: {
			/** Internal reference number assigned to the conversation */
			reference_id?: string | null;
			/** The operator who owns or initiated the conversation */
			owner?: {
				/** Unique key identifying the operator's profile image */
				image_key?: string | null;
				/** Whether screen sharing is enabled for this operator */
				screenshare_enabled?: boolean | null;
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator or entity */
				name?: string | null;
				/** Whether this operator is a bot (true) or human (false) */
				is_bot?: boolean | null;
				/** Whether voice/video calling is enabled for this operator */
				call_enabled?: boolean | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** The ended by value */
			ended_by?: {
				/** Display name of the operator or entity */
				name?: string | null;
				/** Type classification of the resource (e.g., chat, lead, operator) */
				type?: string | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** Unique identifier for the chat session */
			chat_id?: string | null;
			/** The operator currently attending and responding in the conversation */
			attender?: {
				/** Unique key identifying the operator's profile image */
				image_key?: string | null;
				/** Whether screen sharing is enabled for this operator */
				screenshare_enabled?: boolean | null;
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator or entity */
				name?: string | null;
				/** Whether this operator is a bot (true) or human (false) */
				is_bot?: boolean | null;
				/** Whether voice/video calling is enabled for this operator */
				call_enabled?: boolean | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** Type classification of the resource (e.g., chat, lead, operator) */
			type?: string | null;
			/** List of operators currently participating in the conversation */
			participants?: Array<{
				/** Unique key identifying the operator's profile image */
				image_key?: string | null;
				/** Whether screen sharing is enabled for this operator */
				screenshare_enabled?: boolean | null;
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator or entity */
				name?: string | null;
				/** Whether this operator is a bot (true) or human (false) */
				is_bot?: boolean | null;
				/** Whether voice/video calling is enabled for this operator */
				call_enabled?: boolean | null;
				/** Unique identifier of the resource */
				id?: string | null;
			}> | null;
			/** Whether there are unread messages in the conversation */
			unread_chats?: boolean | null;
			/** Numeric status code representing the conversation state */
			status_code?: number | null;
			/** Detailed status information about the conversation state */
			chat_status?: {
				/** Machine-readable key representing the conversation state (e.g., connected, waiting) */
				state_key?: string | null;
				/** Numeric status code representing the conversation state */
				status_code?: number | null;
				/** Numeric state identifier for the conversation lifecycle stage */
				state?: number | null;
				/** Unique identifier of the resource */
				id?: string | null;
				/** Human-readable label for the conversation status */
				label?: string | null;
				/** Machine-readable key for the overall status category (e.g., open, closed) */
				status_key?: string | null;
			} | null;
			/** Total duration of the chat session in milliseconds */
			chat_duration?: string | null;
			/** The initial question or message that started the conversation */
			question?: string | null;
			/** Whether notes exist for this conversation */
			notes?: boolean | null;
			/** Epoch timestamp (in milliseconds) when the conversation ended */
			end_time?: string | null;
			/** The first response time value */
			first_response_time?: string | null;
			/** Epoch timestamp (in milliseconds) when the conversation was first attended by an operator */
			attended_time?: string | null;
			/** Epoch timestamp (in milliseconds) when the conversation was initiated */
			start_time?: string | null;
			/** Unique identifier of the resource */
			id?: string | null;
			/** Epoch timestamp (in milliseconds) of the last modification to the conversation */
			last_modified_time?: string | null;
			/** Details about the most recent message in the conversation */
			last_message_info?: {
				/** Sequential message number within the conversation thread */
				sequence_id?: string | null;
				/** Information about the sender of the message */
				sender?: {
					/** Display name of the operator or entity */
					name?: string | null;
					/** Type classification of the resource (e.g., chat, lead, operator) */
					type?: string | null;
					/** Unique identifier of the resource */
					id?: string | null;
				} | null;
				/** Type classification of the resource (e.g., chat, lead, operator) */
				type?: string | null;
				/** Content and metadata of the message */
				message?: {
					/** The operator who performed the action described in the message */
					operation_user?: {
						/** Display name of the operator or entity */
						name?: string | null;
						/** The image file key value */
						image_file_key?: string | null;
						/** Unique identifier of the resource */
						id?: string | null;
					} | null;
					/** The department associated with the conversation */
					department?: {
						/** Display name of the operator or entity */
						name?: string | null;
						/** Unique identifier of the resource */
						id?: string | null;
					} | null;
					/** Content and metadata of the message */
					message?: string | null;
					/** Epoch timestamp (in milliseconds) when the event occurred */
					time?: string | null;
					/** The operator currently attending and responding in the conversation */
					attender?: {
						/** Short bio or description text for the operator */
						aboutme?: string | null;
						/** The image fkey value */
						image_fkey?: string | null;
						/** The dname value */
						dname?: string | null;
						/** The lsuid value */
						lsuid?: string | null;
					} | null;
					/** The operation mode or action type (e.g., chatmonitorjoin, deletemember) */
					mode?: string | null;
				} | null;
				/** Epoch timestamp (in milliseconds) when the event occurred */
				time?: string | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** Language code of the conversation (e.g., en, fr, de) */
			language?: string | null;
			/** Human-readable status label of the conversation (e.g., Connected, Closed, Waiting) */
			status?: string | null;
			/** Unique identifier of the SalesIQ embed/application */
			app_id?: string | null;
			/** The department associated with the conversation */
			department?: {
				/** Display name of the operator or entity */
				name?: string | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** Information about the visitor (customer) in the conversation */
			visitor?: {
				/** The uuid value */
				uuid?: string | null;
				/** Display name of the operator or entity */
				name?: string | null;
				/** Unique identifier of the resource */
				id?: string | null;
				/** ISO country code of the visitor's location */
				country_code?: string | null;
				/** Details about the communication channel used by the visitor */
				channel_details?: {
					/** The communication channel type (e.g., website, whatsapp, telegram) */
					channel?: string | null;
					/** The source URL or origin from which the visitor initiated the conversation */
					source?: string | null;
				} | null;
				/** List of operations supported for this visitor's channel (e.g., file_share, audio_call) */
				supported_operations?: Array<string> | null;
				/** First name of the visitor */
				first_name?: string | null;
				/** IP address of the visitor */
				ip?: string | null;
				/** Salutation or honorific of the visitor (e.g., Mr, Mrs, None) */
				salutation?: string | null;
				/** Type classification of the resource (e.g., chat, lead, operator) */
				type?: string | null;
				/** The status while end value */
				status_while_end?: string | null;
				/** Name of the communication channel (e.g., website) */
				channel_name?: string | null;
				/** Last name of the visitor */
				last_name?: string | null;
			} | null;
		} | null;
	};
	'conversations.closeMissed': {
		/** The API endpoint URL */
		url?: string | null;
		/** Response object type */
		object?: string | null;
		/** Array of result objects keyed by conversation ID */
		data?: Array<Record<string, Record<string, ZohoSalesIQJsonValue>>> | null;
	};
	'conversations.convertCallToChat': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.deleteMany': {
		/** The API endpoint URL that was called. */
		url?: string | null;
		/** The type of resource returned (e.g., 'conversations'). */
		object?: string | null;
		/** An array containing the results of the delete operation. Empty when all deletions succeed. */
		data?: Array<string> | null;
	};
	'conversations.emailTranscript': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.export': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.exportList': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.getTranslatedMessages': {
		/** API endpoint URL that processed the translation request */
		url?: string | null;
		/** Response data type indicator (e.g., 'List') */
		object?: string | null;
		/** Array of translated message result objects */
		data?: Array<{
			/** Original message text before translation */
			original_message?: string | null;
			/** Detected or translated language code of the message */
			language?: string | null;
		}> | null;
	};
	'conversations.initiateProactive': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.inviteOperatorTo': {
		/** The API endpoint URL that was called for this request */
		url?: string | null;
		/** The type of resource object returned in the response */
		object?: string | null;
		/** The response data payload containing the conversation details */
		data?: {
			/** Internal reference number assigned to the conversation */
			reference_id?: string | null;
			/** The operator who owns or initiated the conversation */
			owner?: {
				/** Unique key identifying the operator's profile image */
				image_key?: string | null;
				/** Whether screen sharing is enabled for this operator */
				screenshare_enabled?: boolean | null;
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator or entity */
				name?: string | null;
				/** Whether this operator is a bot (true) or human (false) */
				is_bot?: boolean | null;
				/** Whether voice/video calling is enabled for this operator */
				call_enabled?: boolean | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** Unique identifier for the chat session */
			chat_id?: string | null;
			/** The operator currently attending and responding in the conversation */
			attender?: {
				/** Unique key identifying the operator's profile image */
				image_key?: string | null;
				/** Whether screen sharing is enabled for this operator */
				screenshare_enabled?: boolean | null;
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator or entity */
				name?: string | null;
				/** Whether this operator is a bot (true) or human (false) */
				is_bot?: boolean | null;
				/** Whether voice/video calling is enabled for this operator */
				call_enabled?: boolean | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** Type classification of the resource (e.g., chat, lead, operator) */
			type?: string | null;
			/** List of operators currently participating in the conversation */
			participants?: Array<{
				/** Unique key identifying the operator's profile image */
				image_key?: string | null;
				/** Whether screen sharing is enabled for this operator */
				screenshare_enabled?: boolean | null;
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator or entity */
				name?: string | null;
				/** Whether this operator is a bot (true) or human (false) */
				is_bot?: boolean | null;
				/** Whether voice/video calling is enabled for this operator */
				call_enabled?: boolean | null;
				/** Unique identifier of the resource */
				id?: string | null;
			}> | null;
			/** Whether there are unread messages in the conversation */
			unread_chats?: boolean | null;
			/** Numeric status code representing the conversation state */
			status_code?: number | null;
			/** Detailed status information about the conversation state */
			chat_status?: {
				/** Machine-readable key representing the conversation state (e.g., connected, waiting) */
				state_key?: string | null;
				/** Numeric status code representing the conversation state */
				status_code?: number | null;
				/** Numeric state identifier for the conversation lifecycle stage */
				state?: number | null;
				/** Unique identifier of the resource */
				id?: string | null;
				/** Human-readable label for the conversation status */
				label?: string | null;
				/** Machine-readable key for the overall status category (e.g., open, closed) */
				status_key?: string | null;
			} | null;
			/** The initial question or message that started the conversation */
			question?: string | null;
			/** Epoch timestamp (in milliseconds) when the conversation was first attended by an operator */
			attended_time?: string | null;
			/** Epoch timestamp (in milliseconds) when the conversation was initiated */
			start_time?: string | null;
			/** Unique identifier of the resource */
			id?: string | null;
			/** Epoch timestamp (in milliseconds) of the last modification to the conversation */
			last_modified_time?: string | null;
			/** Language code of the conversation (e.g., en, fr, de) */
			language?: string | null;
			/** Human-readable status label of the conversation (e.g., Connected, Closed, Waiting) */
			status?: string | null;
			/** Unique identifier of the SalesIQ embed/application */
			app_id?: string | null;
			/** The department associated with the conversation */
			department?: {
				/** Display name of the operator or entity */
				name?: string | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** Information about the visitor (customer) in the conversation */
			visitor?: {
				/** Display name of the operator or entity */
				name?: string | null;
				/** Unique identifier of the resource */
				id?: string | null;
				/** ISO country code of the visitor's location */
				country_code?: string | null;
				/** Details about the communication channel used by the visitor */
				channel_details?: {
					/** The communication channel type (e.g., website, whatsapp, telegram) */
					channel?: string | null;
					/** The source URL or origin from which the visitor initiated the conversation */
					source?: string | null;
				} | null;
				/** List of operations supported for this visitor's channel (e.g., file_share, audio_call) */
				supported_operations?: Array<string> | null;
				/** First name of the visitor */
				first_name?: string | null;
				/** IP address of the visitor */
				ip?: string | null;
				/** Salutation or honorific of the visitor (e.g., Mr, Mrs, None) */
				salutation?: string | null;
				/** Type classification of the resource (e.g., chat, lead, operator) */
				type?: string | null;
				/** Name of the communication channel (e.g., website) */
				channel_name?: string | null;
				/** Unique identifier for the visitor's user session */
				user_id?: string | null;
				/** Last name of the visitor */
				last_name?: string | null;
			} | null;
		} | null;
	};
	'conversations.reassign': {
		/** The API endpoint URL that was called for this request */
		url?: string | null;
		/** The type of resource object returned in the response */
		object?: string | null;
		/** The response data payload containing the conversation details */
		data?: {
			/** Internal reference number assigned to the conversation */
			reference_id?: string | null;
			/** The operator who owns or initiated the conversation */
			owner?: {
				/** Unique key identifying the operator's profile image */
				image_key?: string | null;
				/** Whether screen sharing is enabled for this operator */
				screenshare_enabled?: boolean | null;
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator or entity */
				name?: string | null;
				/** Whether this operator is a bot (true) or human (false) */
				is_bot?: boolean | null;
				/** Whether voice/video calling is enabled for this operator */
				call_enabled?: boolean | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** Unique identifier for the chat session */
			chat_id?: string | null;
			/** The operator currently attending and responding in the conversation */
			attender?: {
				/** Unique key identifying the operator's profile image */
				image_key?: string | null;
				/** Whether screen sharing is enabled for this operator */
				screenshare_enabled?: boolean | null;
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator or entity */
				name?: string | null;
				/** Whether this operator is a bot (true) or human (false) */
				is_bot?: boolean | null;
				/** Whether voice/video calling is enabled for this operator */
				call_enabled?: boolean | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** Type classification of the resource (e.g., chat, lead, operator) */
			type?: string | null;
			/** List of operators currently participating in the conversation */
			participants?: Array<{
				/** Unique key identifying the operator's profile image */
				image_key?: string | null;
				/** Whether screen sharing is enabled for this operator */
				screenshare_enabled?: boolean | null;
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator or entity */
				name?: string | null;
				/** Whether this operator is a bot (true) or human (false) */
				is_bot?: boolean | null;
				/** Whether voice/video calling is enabled for this operator */
				call_enabled?: boolean | null;
				/** Unique identifier of the resource */
				id?: string | null;
			}> | null;
			/** Whether there are unread messages in the conversation */
			unread_chats?: boolean | null;
			/** Numeric status code representing the conversation state */
			status_code?: number | null;
			/** Detailed status information about the conversation state */
			chat_status?: {
				/** Machine-readable key representing the conversation state (e.g., connected, waiting) */
				state_key?: string | null;
				/** Numeric status code representing the conversation state */
				status_code?: number | null;
				/** Numeric state identifier for the conversation lifecycle stage */
				state?: number | null;
				/** Unique identifier of the resource */
				id?: string | null;
				/** Human-readable label for the conversation status */
				label?: string | null;
				/** Machine-readable key for the overall status category (e.g., open, closed) */
				status_key?: string | null;
			} | null;
			/** Total duration of the chat session in milliseconds */
			chat_duration?: string | null;
			/** The initial question or message that started the conversation */
			question?: string | null;
			/** Epoch timestamp (in milliseconds) when the conversation ended */
			end_time?: string | null;
			/** Epoch timestamp (in milliseconds) when the conversation was first attended by an operator */
			attended_time?: string | null;
			/** Epoch timestamp (in milliseconds) when the conversation was initiated */
			start_time?: string | null;
			/** Unique identifier of the resource */
			id?: string | null;
			/** Epoch timestamp (in milliseconds) of the last modification to the conversation */
			last_modified_time?: string | null;
			/** Language code of the conversation (e.g., en, fr, de) */
			language?: string | null;
			/** Human-readable status label of the conversation (e.g., Connected, Closed, Waiting) */
			status?: string | null;
			/** Unique identifier of the SalesIQ embed/application */
			app_id?: string | null;
			/** The department associated with the conversation */
			department?: {
				/** Display name of the operator or entity */
				name?: string | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** Information about the visitor (customer) in the conversation */
			visitor?: {
				/** Display name of the operator or entity */
				name?: string | null;
				/** Unique identifier of the resource */
				id?: string | null;
				/** ISO country code of the visitor's location */
				country_code?: string | null;
				/** Details about the communication channel used by the visitor */
				channel_details?: {
					/** The communication channel type (e.g., website, whatsapp, telegram) */
					channel?: string | null;
					/** The source URL or origin from which the visitor initiated the conversation */
					source?: string | null;
				} | null;
				/** List of operations supported for this visitor's channel (e.g., file_share, audio_call) */
				supported_operations?: Array<string> | null;
				/** First name of the visitor */
				first_name?: string | null;
				/** IP address of the visitor */
				ip?: string | null;
				/** Salutation or honorific of the visitor (e.g., Mr, Mrs, None) */
				salutation?: string | null;
				/** Type classification of the resource (e.g., chat, lead, operator) */
				type?: string | null;
				/** Name of the communication channel (e.g., website) */
				channel_name?: string | null;
				/** Unique identifier for the visitor's user session */
				user_id?: string | null;
				/** Last name of the visitor */
				last_name?: string | null;
			} | null;
		} | null;
	};
	'conversations.reopen': {
		/** The API endpoint URL that was called for this request */
		url?: string | null;
		/** The type of resource object returned in the response */
		object?: string | null;
		/** The response data payload containing the conversation details */
		data?: {
			/** Internal reference number assigned to the conversation */
			reference_id?: string | null;
			/** The operator who owns or initiated the conversation */
			owner?: {
				/** Unique key identifying the operator's profile image */
				image_key?: string | null;
				/** Whether screen sharing is enabled for this operator */
				screenshare_enabled?: boolean | null;
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator or entity */
				name?: string | null;
				/** Whether this operator is a bot (true) or human (false) */
				is_bot?: boolean | null;
				/** Whether voice/video calling is enabled for this operator */
				call_enabled?: boolean | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** Unique identifier for the chat session */
			chat_id?: string | null;
			/** The operator currently attending and responding in the conversation */
			attender?: {
				/** Unique key identifying the operator's profile image */
				image_key?: string | null;
				/** Whether screen sharing is enabled for this operator */
				screenshare_enabled?: boolean | null;
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator or entity */
				name?: string | null;
				/** Whether this operator is a bot (true) or human (false) */
				is_bot?: boolean | null;
				/** Whether voice/video calling is enabled for this operator */
				call_enabled?: boolean | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** Type classification of the resource (e.g., chat, lead, operator) */
			type?: string | null;
			/** List of operators currently participating in the conversation */
			participants?: Array<{
				/** Unique key identifying the operator's profile image */
				image_key?: string | null;
				/** Whether screen sharing is enabled for this operator */
				screenshare_enabled?: boolean | null;
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator or entity */
				name?: string | null;
				/** Whether this operator is a bot (true) or human (false) */
				is_bot?: boolean | null;
				/** Whether voice/video calling is enabled for this operator */
				call_enabled?: boolean | null;
				/** Unique identifier of the resource */
				id?: string | null;
			}> | null;
			/** Whether there are unread messages in the conversation */
			unread_chats?: boolean | null;
			/** Numeric status code representing the conversation state */
			status_code?: number | null;
			/** Detailed status information about the conversation state */
			chat_status?: {
				/** Machine-readable key representing the conversation state (e.g., connected, waiting) */
				state_key?: string | null;
				/** Numeric status code representing the conversation state */
				status_code?: number | null;
				/** Numeric state identifier for the conversation lifecycle stage */
				state?: number | null;
				/** Unique identifier of the resource */
				id?: string | null;
				/** Human-readable label for the conversation status */
				label?: string | null;
				/** Machine-readable key for the overall status category (e.g., open, closed) */
				status_key?: string | null;
			} | null;
			/** The initial question or message that started the conversation */
			question?: string | null;
			/** Epoch timestamp (in milliseconds) when the conversation was first attended by an operator */
			attended_time?: string | null;
			/** Epoch timestamp (in milliseconds) when the conversation was initiated */
			start_time?: string | null;
			/** Unique identifier of the resource */
			id?: string | null;
			/** Epoch timestamp (in milliseconds) of the last modification to the conversation */
			last_modified_time?: string | null;
			/** Human-readable status label of the conversation (e.g., Connected, Closed, Waiting) */
			status?: string | null;
			/** Unique identifier of the SalesIQ embed/application */
			app_id?: string | null;
			/** The department associated with the conversation */
			department?: {
				/** Display name of the operator or entity */
				name?: string | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** The reopen value */
			reopen?: boolean | null;
			/** Information about the visitor (customer) in the conversation */
			visitor?: {
				/** The uuid value */
				uuid?: string | null;
				/** Display name of the operator or entity */
				name?: string | null;
				/** Unique identifier of the resource */
				id?: string | null;
				/** Details about the communication channel used by the visitor */
				channel_details?: {
					/** The communication channel type (e.g., website, whatsapp, telegram) */
					channel?: string | null;
					/** The source URL or origin from which the visitor initiated the conversation */
					source?: string | null;
				} | null;
				/** List of operations supported for this visitor's channel (e.g., file_share, audio_call) */
				supported_operations?: Array<string> | null;
				/** First name of the visitor */
				first_name?: string | null;
				/** Salutation or honorific of the visitor (e.g., Mr, Mrs, None) */
				salutation?: string | null;
				/** Email address of the operator */
				email?: string | null;
				/** Type classification of the resource (e.g., chat, lead, operator) */
				type?: string | null;
				/** Name of the communication channel (e.g., website) */
				channel_name?: string | null;
				/** Unique identifier for the visitor's user session */
				user_id?: string | null;
				/** Last name of the visitor */
				last_name?: string | null;
			} | null;
		} | null;
	};
	'conversations.scheduleClose': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.shareFile': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'conversations.translateMessages': {
		/** API endpoint URL that processed the translation request */
		url?: string | null;
		/** Response data type indicator (e.g., 'List') */
		object?: string | null;
		/** Array of translated message result objects */
		data?: Array<{
			/** Original message text before translation */
			original_message?: string | null;
			/** Detected or translated language code of the message */
			language?: string | null;
		}> | null;
	};
	'conversations.updateCustomInfo': {
		/** The API endpoint URL that was called. */
		url?: string | null;
		/** The type of the response object. */
		object?: string | null;
		/** Response data payload. */
		data?: {
			/** Owner (operator) details for the conversation. */
			owner?: {
				/** Profile image key of the conversation owner. */
				image_key?: string | null;
				/** Whether screen sharing is enabled for the owner. */
				screenshare_enabled?: boolean | null;
				/** Email address of the conversation owner. */
				email?: string | null;
				/** Display name of the conversation owner. */
				name?: string | null;
				/** Whether the owner is a bot. */
				is_bot?: boolean | null;
				/** Whether call is enabled for the owner. */
				call_enabled?: boolean | null;
				/** Unique ID of the conversation owner. */
				id?: string | null;
			} | null;
			/** Whether there are unread messages in the conversation. */
			unread_chats?: boolean | null;
			/** Detailed chat status information. */
			chat_status?: {
				/** State key identifier (e.g., connected, end, missed). */
				state_key?: string | null;
				/** Numeric status code. */
				status_code?: number | null;
				/** Numeric state value. */
				state?: number | null;
				/** Status ID. */
				id?: string | null;
				/** Human-readable status label (e.g., Connected, Closed). */
				label?: string | null;
				/** Status key identifier (e.g., open, closed). */
				status_key?: string | null;
			} | null;
			/** Timestamp (epoch ms) of the last modification to the conversation. */
			last_modified_time?: string | null;
			/** Initial question or message from the visitor. */
			question?: string | null;
			/** Sequential reference number of the conversation. */
			reference_id?: string | null;
			/** Unique chat session identifier. */
			chat_id?: string | null;
			/** Timestamp (epoch ms) when the conversation started. */
			start_time?: string | null;
			/** Timestamp (epoch ms) when the conversation was first attended. */
			attended_time?: string | null;
			/** Whether the conversation has been reopened. */
			reopen?: boolean | null;
			/** Custom visitor information key-value pairs. */
			customer_info?: {
				/** State. */
				State?: string | null;
				/** City. */
				City?: string | null;
				/** Test. */
				test?: string | null;
			} | null;
			/** Unique identifier. */
			id?: string | null;
			/** Visitor details associated with the conversation. */
			visitor?: {
				/** Display name of the visitor. */
				name?: string | null;
				/** Unique visitor ID. */
				id?: string | null;
				/** ISO country code of the visitor (e.g., GB, US). */
				country_code?: string | null;
				/** Whether the visitor is subscribed to newsletters. */
				subscribe?: string | null;
				/** Channel details. */
				channel_details?: {
					/** Channel type (e.g., website). */
					channel?: string | null;
					/** Source URL where the conversation originated. */
					source?: string | null;
				} | null;
				/** List of operations supported for this visitor (e.g., file_share, audio_call). */
				supported_operations?: Array<string> | null;
				/** First name of the visitor. */
				first_name?: string | null;
				/** IP address of the visitor. */
				ip?: string | null;
				/** Phone number of the visitor. */
				phone?: string | null;
				/** Salutation of the visitor (e.g., Dr, Prof, Mr, Ms, Mrs, None). */
				salutation?: string | null;
				/** Email address of the visitor. */
				email?: string | null;
				/** Visitor type (e.g., lead, contact). */
				type?: string | null;
				/** Channel name through which the conversation originated (e.g., website). */
				channel_name?: string | null;
				/** Unique user identifier for the visitor. */
				user_id?: string | null;
				/** Last name of the visitor. */
				last_name?: string | null;
			} | null;
			/** Department details associated with the conversation. */
			department?: {
				/** Name of the department. */
				name?: string | null;
				/** Unique department ID. */
				id?: string | null;
			} | null;
			/** Application or portal ID associated with the conversation. */
			app_id?: string | null;
			/** Attender (agent) details who handled or is handling the conversation. */
			attender?: {
				/** Profile image key of the attender. */
				image_key?: string | null;
				/** Whether screen sharing is enabled for the attender. */
				screenshare_enabled?: boolean | null;
				/** Email address of the attender. */
				email?: string | null;
				/** Display name of the attender. */
				name?: string | null;
				/** Whether the attender is a bot. */
				is_bot?: boolean | null;
				/** Whether call is enabled for the attender. */
				call_enabled?: boolean | null;
				/** Unique ID of the attender. */
				id?: string | null;
			} | null;
			/** Information about the last message in the conversation. */
			last_message_info?: {
				/** Sequence number of the message. */
				sequence_id?: string | null;
				/** Sender details of the message. */
				sender?: {
					/** Name of the message sender. */
					name?: string | null;
					/** Sender type (e.g., visitor, operator). */
					type?: string | null;
					/** Unique ID of the message sender. */
					id?: string | null;
				} | null;
				/** Message type (e.g., text, info). */
				type?: string | null;
				/** Message content details. */
				message?: {
					/** Plain text content of the message. */
					text?: string | null;
				} | null;
				/** Timestamp (epoch ms) of the last message. */
				time?: string | null;
				/** ID of the last read message in the conversation. */
				last_read_message_id?: string | null;
				/** Unique message ID. */
				id?: string | null;
			} | null;
			/** List of operators or agents participating in the conversation. */
			participants?: Array<{
				/** Profile image key of the operator or agent. */
				image_key?: string | null;
				/** Whether screen sharing is enabled for this user. */
				screenshare_enabled?: boolean | null;
				/** Email address. */
				email?: string | null;
				/** Display name. */
				name?: string | null;
				/** Whether this user is a bot. */
				is_bot?: boolean | null;
				/** Whether voice/video call is enabled for this user. */
				call_enabled?: boolean | null;
				/** Unique identifier. */
				id?: string | null;
			}> | null;
		} | null;
	};
	'conversations.updateVisitorIn': {
		/** The API endpoint URL that was called. */
		url?: string | null;
		/** The type of the response object. */
		object?: string | null;
		/** Response data payload. */
		data?: {
			/** Owner (operator) details for the conversation. */
			owner?: {
				/** Profile image key of the conversation owner. */
				image_key?: string | null;
				/** Whether screen sharing is enabled for the owner. */
				screenshare_enabled?: boolean | null;
				/** Email address of the conversation owner. */
				email?: string | null;
				/** Display name of the conversation owner. */
				name?: string | null;
				/** Whether the owner is a bot. */
				is_bot?: boolean | null;
				/** Whether call is enabled for the owner. */
				call_enabled?: boolean | null;
				/** Unique ID of the conversation owner. */
				id?: string | null;
			} | null;
			/** Whether there are unread messages in the conversation. */
			unread_chats?: boolean | null;
			/** Detailed chat status information. */
			chat_status?: {
				/** State key identifier (e.g., connected, end, missed). */
				state_key?: string | null;
				/** Numeric status code. */
				status_code?: number | null;
				/** Numeric state value. */
				state?: number | null;
				/** Status ID. */
				id?: string | null;
				/** Human-readable status label (e.g., Connected, Closed). */
				label?: string | null;
				/** Status key identifier (e.g., open, closed). */
				status_key?: string | null;
			} | null;
			/** Timestamp (epoch ms) of the last modification to the conversation. */
			last_modified_time?: string | null;
			/** Initial question or message from the visitor. */
			question?: string | null;
			/** Sequential reference number of the conversation. */
			reference_id?: string | null;
			/** Unique chat session identifier. */
			chat_id?: string | null;
			/** Timestamp (epoch ms) when the conversation started. */
			start_time?: string | null;
			/** Timestamp (epoch ms) when the conversation was first attended. */
			attended_time?: string | null;
			/** Whether the conversation has been reopened. */
			reopen?: boolean | null;
			/** Unique identifier. */
			id?: string | null;
			/** Visitor details associated with the conversation. */
			visitor?: {
				/** Display name of the visitor. */
				name?: string | null;
				/** Unique visitor ID. */
				id?: string | null;
				/** ISO country code of the visitor (e.g., GB, US). */
				country_code?: string | null;
				/** Whether the visitor is subscribed to newsletters. */
				subscribe?: string | null;
				/** Channel details. */
				channel_details?: {
					/** Channel type (e.g., website). */
					channel?: string | null;
					/** Source URL where the conversation originated. */
					source?: string | null;
				} | null;
				/** List of operations supported for this visitor (e.g., file_share, audio_call). */
				supported_operations?: Array<string> | null;
				/** First name of the visitor. */
				first_name?: string | null;
				/** IP address of the visitor. */
				ip?: string | null;
				/** Phone number of the visitor. */
				phone?: string | null;
				/** Salutation of the visitor (e.g., Dr, Prof, Mr, Ms, Mrs, None). */
				salutation?: string | null;
				/** Email address of the visitor. */
				email?: string | null;
				/** Visitor type (e.g., lead, contact). */
				type?: string | null;
				/** Channel name through which the conversation originated (e.g., website). */
				channel_name?: string | null;
				/** Unique user identifier for the visitor. */
				user_id?: string | null;
				/** Last name of the visitor. */
				last_name?: string | null;
			} | null;
			/** Department details associated with the conversation. */
			department?: {
				/** Name of the department. */
				name?: string | null;
				/** Unique department ID. */
				id?: string | null;
			} | null;
			/** Application or portal ID associated with the conversation. */
			app_id?: string | null;
			/** Attender (agent) details who handled or is handling the conversation. */
			attender?: {
				/** Profile image key of the attender. */
				image_key?: string | null;
				/** Whether screen sharing is enabled for the attender. */
				screenshare_enabled?: boolean | null;
				/** Email address of the attender. */
				email?: string | null;
				/** Display name of the attender. */
				name?: string | null;
				/** Whether the attender is a bot. */
				is_bot?: boolean | null;
				/** Whether call is enabled for the attender. */
				call_enabled?: boolean | null;
				/** Unique ID of the attender. */
				id?: string | null;
			} | null;
			/** Information about the last message in the conversation. */
			last_message_info?: {
				/** Sequence number of the message. */
				sequence_id?: string | null;
				/** Sender details of the message. */
				sender?: {
					/** Name of the message sender. */
					name?: string | null;
					/** Sender type (e.g., visitor, operator). */
					type?: string | null;
					/** Unique ID of the message sender. */
					id?: string | null;
				} | null;
				/** Message type (e.g., text, info). */
				type?: string | null;
				/** Message content details. */
				message?: {
					/** Plain text content of the message. */
					text?: string | null;
				} | null;
				/** Timestamp (epoch ms) of the last message. */
				time?: string | null;
				/** Unique message ID. */
				id?: string | null;
			} | null;
			/** List of operators or agents participating in the conversation. */
			participants?: Array<{
				/** Profile image key of the operator or agent. */
				image_key?: string | null;
				/** Whether screen sharing is enabled for this user. */
				screenshare_enabled?: boolean | null;
				/** Email address. */
				email?: string | null;
				/** Display name. */
				name?: string | null;
				/** Whether this user is a bot. */
				is_bot?: boolean | null;
				/** Whether voice/video call is enabled for this user. */
				call_enabled?: boolean | null;
				/** Unique identifier. */
				id?: string | null;
			}> | null;
		} | null;
	};
	'departments.addOperatorsTo': ZohoSalesIQDepartmentsDepartmentDetailResponse;
	'departments.create': ZohoSalesIQDepartmentsDepartmentDetailResponse;
	'departments.delete': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'departments.disable': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'departments.enable': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'departments.get': ZohoSalesIQDepartmentsDepartmentDetailResponse;
	'departments.getPresence': ZohoSalesIQDepartmentsDepartmentPresenceResponse;
	'departments.list': ZohoSalesIQDepartmentsDepartmentListResponse;
	'departments.operators.remove': ZohoSalesIQDepartmentsSuccessResponse;
	'departments.update': ZohoSalesIQDepartmentsDepartmentDetailResponse;
	'emailTemplates.createEmailTemplate': ZohoSalesIQEmailtemplatesEmailTemplateDetailResponse;
	'emailTemplates.getEmailTemplate': ZohoSalesIQEmailtemplatesEmailTemplateDetailResponse;
	'emailTemplates.updateEmailTemplate': ZohoSalesIQEmailtemplatesEmailTemplateDetailResponse;
	'faq.addTranslationFollowup':
		| {
				url?: string | null;
				object?: string | null;
				data?: {
					created_time?: string | null;
					creator?: {
						id?: string | null;
					} | null;
					modifier?: {
						id?: string | null;
					} | null;
					resource_type?: string | null;
					display_order?: number | null;
					id?: string | null;
					article?: {
						department_id?: string | null;
						language?: {
							code?: string | null;
							id?: string | null;
						} | null;
						id?: string | null;
						title?: string | null;
						type?: string | null;
						enabled?: boolean | null;
					} | null;
				} | null;
		  }
		| {
				/** ZohoSalesIQ accepted the call; it answered with no body. */ success: true;
		  };
	'faq.create':
		| {
				url?: string | null;
				object?: string | null;
				data?: {
					channels?: Array<string> | null;
					modifier?: {
						email?: string | null;
						display_name?: string | null;
						type?: string | null;
						image_url?: string | null;
						id?: string | null;
					} | null;
					user_access?: string | null;
					type?: string | null;
					version?: string | null;
					drafted_answer?: string | null;
					default_question?: string | null;
					enabled?: boolean | null;
					language_variants?: Array<{
						code?: string | null;
						id?: string | null;
					}> | null;
					response_type?: string | null;
					answer?: string | null;
					id?: string | null;
					department_id?: string | null;
					last_modified_time?: string | null;
					category?: {
						name?: string | null;
						id?: string | null;
					} | null;
					language?: {
						code?: string | null;
						id?: string | null;
					} | null;
					drafted_time?: string | null;
					published_time?: string | null;
					published?: boolean | null;
					created_time?: string | null;
					stats?: {
						viewed?: string | null;
						last_used_time?: string | null;
						used?: string | null;
						liked?: string | null;
						disliked?: string | null;
					} | null;
					questions?: Array<{
						question?: string | null;
						default?: boolean | null;
						id?: string | null;
					}> | null;
				} | null;
		  }
		| {
				/** ZohoSalesIQ accepted the call; it answered with no body. */ success: true;
		  };
	'faq.createTranslationQuestion':
		| {
				data?: Array<{
					question?: string | null;
					default?: boolean | null;
					id?: string | null;
				}> | null;
		  }
		| {
				/** ZohoSalesIQ accepted the call; it answered with no body. */ success: true;
		  };
	'faq.deleteMany': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'faq.downloadTranslationAttachment': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'faq.getFaqdetails': {
		url?: string | null;
		object?: string | null;
		data?: {
			channels?: Array<string> | null;
			modifier?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			user_access?: string | null;
			type?: string | null;
			version?: string | null;
			drafted_answer?: string | null;
			default_question?: string | null;
			followups?: Array<string> | null;
			enabled?: boolean | null;
			language_variants?: Array<{
				code?: string | null;
				id?: string | null;
			}> | null;
			response_type?: string | null;
			answer?: string | null;
			id?: string | null;
			department_id?: string | null;
			last_modified_time?: string | null;
			category?: {
				name?: string | null;
				id?: string | null;
			} | null;
			language?: {
				code?: string | null;
				id?: string | null;
			} | null;
			drafted_time?: string | null;
			published_time?: string | null;
			published?: boolean | null;
			created_time?: string | null;
			stats?: {
				viewed?: string | null;
				last_used_time?: string | null;
				used?: string | null;
				liked?: string | null;
				disliked?: string | null;
			} | null;
			attachments?: Array<string> | null;
			questions?: Array<{
				question?: string | null;
				default?: boolean | null;
				id?: string | null;
			}> | null;
		} | null;
	};
	'faq.updateTranslation':
		| {
				url?: string | null;
				object?: string | null;
				data?: {
					channels?: Array<string> | null;
					modifier?: {
						email?: string | null;
						display_name?: string | null;
						type?: string | null;
						image_url?: string | null;
						id?: string | null;
					} | null;
					user_access?: string | null;
					type?: string | null;
					version?: string | null;
					drafted_answer?: string | null;
					default_question?: string | null;
					enabled?: boolean | null;
					language_variants?: Array<{
						code?: string | null;
						id?: string | null;
					}> | null;
					response_type?: string | null;
					answer?: string | null;
					id?: string | null;
					department_id?: string | null;
					last_modified_time?: string | null;
					category?: {
						name?: string | null;
						id?: string | null;
					} | null;
					language?: {
						code?: string | null;
						id?: string | null;
					} | null;
					drafted_time?: string | null;
					published_time?: string | null;
					published?: boolean | null;
					created_time?: string | null;
					stats?: {
						viewed?: string | null;
						last_used_time?: string | null;
						used?: string | null;
						liked?: string | null;
						disliked?: string | null;
					} | null;
					questions?: Array<{
						question?: string | null;
						default?: boolean | null;
						id?: string | null;
					}> | null;
				} | null;
		  }
		| {
				/** ZohoSalesIQ accepted the call; it answered with no body. */ success: true;
		  };
	'faq.uploadTranslationAttachment': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'faqCategories.createFaqCategory': {
		url?: string | null;
		object?: string | null;
		data?: {
			id?: string | null;
			name_translations?: {
				'498152000000002029'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002028'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002027'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002026'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002025'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002024'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002023'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002022'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002021'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002020'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002039'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002038'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002037'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002036'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002035'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002034'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002033'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002032'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002031'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002030'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002019'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002018'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002048'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002017'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002047'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002016'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002046'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002015'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002045'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002044'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002043'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002042'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002041'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
				'498152000000002040'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
			} | null;
			creator?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			order?: number | null;
			modifier?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			last_modified_time?: string | null;
			enabled?: boolean | null;
			department_id?: string | null;
			created_time?: string | null;
		} | null;
	};
	'faqCategories.getFaqCategory': {
		url?: string | null;
		object?: string | null;
		data?: {
			id?: string | null;
			name_translations?: {
				'498152000000002016'?: {
					name?: string | null;
					language_code?: string | null;
				} | null;
			} | null;
			children?: Array<{
				id?: string | null;
				name_translations?: {
					'498152000000002016'?: {
						name?: string | null;
						language_code?: string | null;
					} | null;
				} | null;
				modifier?: {
					email?: string | null;
					display_name?: string | null;
					type?: string | null;
					image_url?: string | null;
					id?: string | null;
				} | null;
				creator?: {
					email?: string | null;
					display_name?: string | null;
					type?: string | null;
					image_url?: string | null;
					id?: string | null;
				} | null;
				order?: number | null;
				parent_category_id?: string | null;
				last_modified_time?: string | null;
				faq_count?: number | null;
				enabled?: boolean | null;
				created_time?: string | null;
			}> | null;
			modifier?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			creator?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			order?: number | null;
			last_modified_time?: string | null;
			enabled?: boolean | null;
			department_id?: string | null;
			created_time?: string | null;
			children_count?: number | null;
		} | null;
	};
	'faqCategories.updateFaqCategory':
		| {
				url?: string | null;
				object?: string | null;
				data?: {
					id?: string | null;
					name_translations?: {
						'498152000000002029'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002028'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002027'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002026'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002025'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002024'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002023'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002022'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002021'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002020'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002039'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002038'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002037'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002036'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002035'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002034'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002033'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002032'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002031'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002030'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002019'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002018'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002048'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002017'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002047'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002016'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002046'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002015'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002045'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002044'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002043'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002042'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002041'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
						'498152000000002040'?: {
							name?: string | null;
							language_code?: string | null;
						} | null;
					} | null;
					creator?: {
						email?: string | null;
						display_name?: string | null;
						type?: string | null;
						image_url?: string | null;
						id?: string | null;
					} | null;
					order?: number | null;
					modifier?: {
						email?: string | null;
						display_name?: string | null;
						type?: string | null;
						image_url?: string | null;
						id?: string | null;
					} | null;
					last_modified_time?: string | null;
					enabled?: boolean | null;
					department_id?: string | null;
					created_time?: string | null;
				} | null;
		  }
		| {
				/** ZohoSalesIQ accepted the call; it answered with no body. */ success: true;
		  };
	'faqLanguages.getFaqLanguages': {
		object?: string | null;
		url?: string | null;
		total?: number | null;
		data?: Array<{
			modified_time?: string | null;
			id?: string | null;
			code?: string | null;
			status?: string | null;
			created_by?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			modified_by?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			faqs_count?: {
				user?: number | null;
				total?: number | null;
			} | null;
			created_time?: string | null;
			default?: boolean | null;
		}> | null;
	};
	'faqLanguages.updateFaqLanguage':
		| {
				object?: string | null;
				url?: string | null;
				data?: {
					modified_time?: string | null;
					id?: string | null;
					code?: string | null;
					status?: string | null;
					created_by?: {
						email?: string | null;
						display_name?: string | null;
						type?: string | null;
						image_url?: string | null;
						id?: string | null;
					} | null;
					modified_by?: {
						email?: string | null;
						display_name?: string | null;
						type?: string | null;
						image_url?: string | null;
						id?: string | null;
					} | null;
					faqs_count?: {
						user?: number | null;
						total?: number | null;
					} | null;
					created_time?: string | null;
					default?: boolean | null;
				} | null;
		  }
		| {
				/** ZohoSalesIQ accepted the call; it answered with no body. */ success: true;
		  };
	'feedback.exportsFeedbacks': FileOutput;
	'feedback.get': {
		/** Canonical API endpoint path that produced this response, relative to the server base URL */
		url?: string | null;
		/** Resource type identifier for the returned entity (e.g., 'feedback' for a single entry or 'feedback_list' for a collection) */
		object?: string | null;
		/** Feedback entry object containing the full rating, visitor, conversation, and attender details */
		data?: {
			/** Unique numeric identifier of this feedback entry */
			id?: string | null;
			/** Operator who handled the conversation for which this feedback was submitted */
			attender?: {
				/** Email address of the attending operator */
				email?: string | null;
				/** Display name of the attending operator shown in the SalesIQ console */
				display_name?: string | null;
				/** Role type of the attender (e.g., 'operator' for a human agent) */
				type?: string | null;
				/** Relative URL path to the attender's profile image; append to the server base URL for the full path */
				image_url?: string | null;
				/** Unique numeric identifier of the attending operator */
				id?: string | null;
			} | null;
			/** Rating information submitted by the visitor for this feedback entry */
			rating?: {
				/** Rating scale type used for this feedback (e.g., 'smiley' for emoji-based reactions or 'star' for numeric star ratings) */
				type?: string | null;
				/** Submitted rating value corresponding to the rating type (e.g., 'sad', 'neutral', 'happy' for smiley; '1'-'5' for star) */
				value?: string | null;
			} | null;
			/** Number of chatlets (micro-interactions or message units) exchanged during the conversation thread */
			chatlet_count?: string | null;
			/** Legacy feedback information retained from version 1 of the feedback system for backward compatibility */
			feedback_v1?: {
				/** Legacy feedback type identifier (e.g., 'no_feedback' when not provided, 'text' when a comment exists) */
				type?: string | null;
				/** Legacy feedback text value; empty string when no feedback comment was given */
				value?: string | null;
			} | null;
			/** Visitor who participated in the conversation and optionally submitted feedback */
			visitor?: {
				/** Last name of the visitor; may default to an auto-generated identifier if not provided */
				last_name?: string | null;
				/** Full display name of the visitor as shown in the SalesIQ console */
				name?: string | null;
				/** First name of the visitor; may be empty if not explicitly provided */
				first_name?: string | null;
				/** Array of operation names representing the permitted actions available on this visitor record */
				supported_operations?: Array<string> | null;
				/** Visitor's salutation or honorific prefix (e.g., 'Mr', 'Ms', 'None' if unset) */
				salutation?: string | null;
			} | null;
			/** Conversation metadata associated with this feedback entry */
			conversation?: {
				/** Initial question or message that started the conversation */
				question?: string | null;
				/** Epoch timestamp (in milliseconds) when the conversation or thread ended */
				end_time?: string | null;
				/** Epoch timestamp (in milliseconds) when the conversation or thread started */
				start_time?: string | null;
				/** Sequential reference number assigned to the conversation for human-readable identification */
				reference_id?: string | null;
				/** Indicates whether operator notes are attached to this conversation (boolean or string 'true'/'false') */
				notes_available?: string | null;
				/** Conversation channel type (e.g., 'chat' for text-based messaging, 'call' for voice/video) */
				mode?: string | null;
				/** Unique numeric identifier of the conversation */
				id?: string | null;
			} | null;
			/** Unique numeric identifier of the SalesIQ brand (embed/widget) through which the conversation occurred */
			app_id?: string | null;
			/** Thread sequence number within the conversation that this feedback entry applies to */
			thread_id?: string | null;
			/** Epoch timestamp (in milliseconds) when this feedback entry was created */
			created_time?: string | null;
			/** Unique numeric identifier of the department that handled the conversation */
			department_id?: string | null;
		} | null;
	};
	'feedback.getFeedBackChat': {
		/** Canonical API endpoint path that produced this response, relative to the server base URL */
		url?: string | null;
		/** Resource type identifier for the returned entity (e.g., 'feedback' for a single entry or 'feedback_list' for a collection) */
		object?: string | null;
		/** Object containing the list of feedback entries and aggregate happiness ratings for the conversation */
		data?: {
			/** Array of feedback entries submitted for the threads of this conversation, ordered by thread sequence */
			feedback_list?: Array<{
				/** Free-text comment or note submitted by the visitor along with the rating; empty string if no comment was provided */
				feedback?: string | null;
				/** Epoch timestamp (in milliseconds) when the conversation or thread ended */
				end_time?: string | null;
				/** Rating information submitted by the visitor for this feedback entry */
				rating?: {
					/** Rating scale type used for this feedback (e.g., 'smiley' for emoji-based reactions or 'star' for numeric star ratings) */
					type?: string | null;
					/** Submitted rating value corresponding to the rating type (e.g., 'sad', 'neutral', 'happy' for smiley; '1'-'5' for star) */
					value?: string | null;
				} | null;
				/** Operator who handled the conversation for which this feedback was submitted */
				attender?: {
					/** Email address of the attending operator */
					email?: string | null;
					/** Display name of the attending operator shown in the SalesIQ console */
					display_name?: string | null;
					/** Role type of the attender (e.g., 'operator' for a human agent) */
					type?: string | null;
					/** Relative URL path to the attender's profile image; append to the server base URL for the full path */
					image_url?: string | null;
					/** Unique numeric identifier of the attending operator */
					id?: string | null;
				} | null;
				/** Unique numeric identifier of this feedback entry (alternate form of the feedback ID) */
				fb_id?: string | null;
				/** Number of chatlets (micro-interactions or message units) exchanged during the conversation thread */
				chatlet_count?: number | null;
				/** Epoch timestamp (in milliseconds) when the conversation or thread started */
				start_time?: string | null;
				/** Conversation metadata associated with this feedback entry */
				conversation?: {
					/** Conversation channel type (e.g., 'chat' for text-based messaging, 'call' for voice/video) */
					mode?: string | null;
				} | null;
				/** Internal chat session identifier combining portal and session information for system tracking */
				chat_id?: string | null;
				/** Unique numeric identifier of the department that handled the conversation */
				department_id?: string | null;
				/** Unique numeric identifier of the operator who attended the conversation */
				attender_id?: string | null;
			}> | null;
			/** Aggregate rating statistics summarizing all feedback entries collected for this conversation */
			happiness_ratings?: {
				/** Star-based rating breakdown showing the count of feedback entries received for each star level from 1 to 5 */
				stars?: {
					/** Number of feedback entries that received a 1-star rating */
					'1'?: number | null;
					/** Number of feedback entries that received a 2-star rating */
					'2'?: number | null;
					/** Number of feedback entries that received a 3-star rating */
					'3'?: number | null;
					/** Number of feedback entries that received a 4-star rating */
					'4'?: number | null;
					/** Number of feedback entries that received a 5-star rating */
					'5'?: number | null;
				} | null;
				/** Emoji-based reaction breakdown showing the count of feedback entries for each reaction type */
				reactions?: {
					/** Number of feedback entries with a 'sad' (negative) reaction */
					sad?: number | null;
					/** Number of feedback entries with a 'neutral' reaction */
					neutral?: number | null;
					/** Number of feedback entries with a 'happy' (positive) reaction */
					happy?: number | null;
				} | null;
			} | null;
		} | null;
	};
	'feedback.listFeedbacks': {
		/** Canonical API endpoint path that produced this response, relative to the server base URL */
		url?: string | null;
		/** Resource type identifier for the returned entity (e.g., 'feedback' for a single entry or 'feedback_list' for a collection) */
		object?: string | null;
		/** Array of feedback entry objects, each containing rating, visitor, conversation, and attender information */
		data?: Array<{
			/** Free-text comment or note submitted by the visitor along with the rating; empty string if no comment was provided */
			feedback?: string | null;
			/** Epoch timestamp (in milliseconds) when the conversation or thread ended */
			end_time?: string | null;
			/** Rating information submitted by the visitor for this feedback entry */
			rating?: {
				/** Rating scale type used for this feedback (e.g., 'smiley' for emoji-based reactions or 'star' for numeric star ratings) */
				type?: string | null;
				/** Submitted rating value corresponding to the rating type (e.g., 'sad', 'neutral', 'happy' for smiley; '1'-'5' for star) */
				value?: string | null;
			} | null;
			/** Initial question or message that started the conversation */
			question?: string | null;
			/** Operator who handled the conversation for which this feedback was submitted */
			attender?: {
				/** Email address of the attending operator */
				email?: string | null;
				/** Display name of the attending operator shown in the SalesIQ console */
				display_name?: string | null;
				/** Role type of the attender (e.g., 'operator' for a human agent) */
				type?: string | null;
				/** Relative URL path to the attender's profile image; append to the server base URL for the full path */
				image_url?: string | null;
				/** Unique numeric identifier of the attending operator */
				id?: string | null;
			} | null;
			/** Indicates whether operator notes are attached to this conversation (boolean or string 'true'/'false') */
			notes_available?: boolean | null;
			/** Epoch timestamp (in milliseconds) when the conversation or thread started */
			start_time?: string | null;
			/** Visitor who participated in the conversation and optionally submitted feedback */
			visitor?: {
				/** Last name of the visitor; may default to an auto-generated identifier if not provided */
				last_name?: string | null;
				/** Full display name of the visitor as shown in the SalesIQ console */
				name?: string | null;
				/** First name of the visitor; may be empty if not explicitly provided */
				first_name?: string | null;
				/** Array of operation names representing the permitted actions available on this visitor record */
				supported_operations?: Array<string> | null;
				/** Visitor's salutation or honorific prefix (e.g., 'Mr', 'Ms', 'None' if unset) */
				salutation?: string | null;
				/** IP address of the visitor at the time the conversation took place */
				ip?: string | null;
			} | null;
			/** Conversation metadata associated with this feedback entry */
			conversation?: {
				/** Sequential reference number assigned to the conversation for human-readable identification */
				reference_id?: string | null;
				/** Conversation channel type (e.g., 'chat' for text-based messaging, 'call' for voice/video) */
				mode?: string | null;
				/** Unique numeric identifier of the conversation */
				id?: string | null;
			} | null;
			/** Unique numeric identifier of the department that handled the conversation */
			department_id?: string | null;
			/** Epoch timestamp (in milliseconds) when this feedback entry was created */
			created_time?: string | null;
			/** Sequential reference number assigned to the conversation for human-readable identification */
			reference_id?: string | null;
			/** Unique numeric identifier of the operator who attended the conversation */
			attender_id?: string | null;
		}> | null;
		/** Boolean flag indicating whether additional pages of results exist beyond the current response */
		more_data_available?: boolean | null;
	};
	'integrations.addTicket': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.associateTicket': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.authenticate': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.get': ZohoSalesIQIntegrationsIntegrationDetailResponse;
	'integrations.getAccounts': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.getAppFields': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.getAppUsers': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.getAppointment': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.getConversation': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.getConversationData': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.getDepartments': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.getTicket': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.getWorkspaces': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.updateApp': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.updateBrandOrgMapping': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.updateConfig': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.updateConversationAction': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.updateConversationSubAction': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.updateDepartment': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.updateMailingList': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.updateOperator': ZohoSalesIQIntegrationsSuccessResponse;
	'integrations.updateTicket': ZohoSalesIQIntegrationsSuccessResponse;
	'leads.createCustomView': ZohoSalesIQLeadsViewResponse200;
	'leads.createNew': ZohoSalesIQLeadsCreateNewLeadResponse200;
	'leads.get': ZohoSalesIQLeadsGetLeadsByIDResponse200;
	'leads.update': ZohoSalesIQLeadsUpdateLeadByIDResponse200;
	'leads.updateViews': ZohoSalesIQLeadsViewResponse200;
	'line.connectAccountToApp': {
		/** API endpoint URL used to create the Line channel connection */
		url?: string | null;
		/** Type of object returned in the response */
		object?: string | null;
		data?: ZohoSalesIQLinechannelLineChannelData | null;
	};
	'line.createChannelConfiguration': {
		/** API endpoint URL used to create the Line channel */
		url?: string | null;
		/** Type of object returned in the response */
		object?: string | null;
		/** Details of the newly created Line channel entry */
		data?: {
			/** User who created or last modified the Line channel entry */
			modifier?: {
				/** Name of the user */
				name?: string | null;
				/** Unique identifier of the user */
				id?: string | null;
			} | null;
			/** Indicates whether the Line channel is enabled */
			enabled?: boolean | null;
			/** Duration in seconds after which a missed chat is automatically closed */
			missed_chat_closure_time?: string | null;
			/** User who created the Line channel entry */
			creator?: {
				/** Name of the creator */
				name?: string | null;
				/** Unique identifier of the creator */
				id?: string | null;
			} | null;
			/** List of components enabled for this Line channel */
			components?: Array<string> | null;
			/** Timestamp indicating when the Line channel was created */
			created_time?: string | null;
			/** App to which this Line channel belongs */
			app?: {
				/** Name of the app */
				name?: string | null;
				/** Unique identifier of the app */
				id?: string | null;
			} | null;
			/** Timestamp indicating when the Line channel was last modified */
			modified_time?: string | null;
		} | null;
	};
	'line.getChannelConfiguration': {
		/** API endpoint URL used to retrieve the Line channel */
		url?: string | null;
		/** Type of object returned in the response */
		object?: string | null;
		/** Full Line channel configuration associated with the app */
		data?: {
			/** Timestamp indicating when the Line channel was last modified */
			modified_time?: string | null;
			/** List of department IDs associated with this Line channel */
			associated_departments?: Array<string> | null;
			/** Duration in seconds after which a missed chat is automatically closed */
			missed_chat_closure_time?: string | null;
			/** Specific details of the connected Line channel account */
			channel_details?: {
				/** Response mode configured for the Line channel */
				response_mode?: string | null;
				/** Display name of the connected Line channel account */
				line_name?: string | null;
				/** Unique Line account identifier */
				line_id?: string | null;
				/** Bot ID associated with the Line channel */
				bot_id?: string | null;
				/** Indicates whether the webhook URL is currently active */
				is_webhookurl_active?: boolean | null;
				/** Line channel secret key */
				line_secret?: string | null;
			} | null;
			/** App to which this Line channel belongs */
			app?: {
				/** Name of the app */
				name?: string | null;
				/** Unique identifier of the app */
				id?: string | null;
			} | null;
			/** User who created the Line channel entry */
			creator?: {
				/** Name of the creator */
				name?: string | null;
				/** Unique identifier of the creator */
				id?: string | null;
			} | null;
			/** User who last modified the Line channel entry */
			modifier?: {
				/** Name of the modifier */
				name?: string | null;
				/** Unique identifier of the modifier */
				id?: string | null;
			} | null;
			/** Configuration rules for handling chat inactivity */
			chat_inactivity_rules?: {
				/** Indicates whether inactivity reminder is enabled */
				remainder_enabled?: boolean | null;
				/** List of inactivity rules */
				rules?: Array<{
					/** Number of minutes of inactivity before triggering the action */
					delay_mins?: number | null;
					/** Message to send when the inactivity rule is triggered */
					message?: {
						/** Default message content */
						default?: Array<{
							/** Text content of the message segment */
							text?: string | null;
						}> | null;
					} | null;
					/** Action to perform when the inactivity rule is triggered */
					action?: string | null;
				}> | null;
			} | null;
			/** List of components enabled for this Line channel */
			components?: Array<string> | null;
			/** Indicates whether the Line channel is enabled */
			enabled?: boolean | null;
			/** Timestamp indicating when the Line channel was originally created */
			created_time?: string | null;
		} | null;
	};
	'line.updateChannelConfiguration': {
		/** API endpoint URL used to update the Line channel */
		url?: string | null;
		/** Type of object returned in the response */
		object?: string | null;
		data?: ZohoSalesIQLinechannelLineChannelData | null;
	};
	'messages.downloadConversationAttachment': FileOutput;
	'messages.editInConversation': {
		/** The API endpoint URL that was called for this request */
		url?: string | null;
		/** The type of resource object returned in the response */
		object?: string | null;
		/** The response data payload */
		data?: {
			/** Sequential message number within the conversation */
			sequence_id?: string | null;
			/** The original message this message is a reply to */
			reply_to?: {
				/** Sequential message number within the conversation */
				sequence_id?: string | null;
				/** Information about the sender of the message */
				sender?: {
					/** Display name of the entity */
					name?: string | null;
					/** Type classification of the resource */
					type?: string | null;
					/** Unique identifier of the resource */
					id?: string | null;
				} | null;
				/** Type classification of the resource */
				type?: string | null;
				/** Content and metadata of the message */
				message?: {
					/** Plain text content of the message */
					text?: string | null;
				} | null;
				/** Epoch timestamp (ms) when the event occurred */
				time?: string | null;
				/** Epoch timestamp of the previous message in the conversation */
				last_message_time?: string | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** Information about the sender of the message */
			sender?: {
				/** Display name of the entity */
				name?: string | null;
				/** Type classification of the resource */
				type?: string | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** Type classification of the resource */
			type?: string | null;
			/** Content and metadata of the message */
			message?: {
				/** Plain text content of the message */
				text?: string | null;
			} | null;
			/** Epoch timestamp (ms) when the event occurred */
			time?: string | null;
			/** Epoch timestamp of the previous message in the conversation */
			last_message_time?: string | null;
			/** Unique identifier of the resource */
			id?: string | null;
		} | null;
	};
	'messages.getConversation': {
		/** The API endpoint URL that was called for this request */
		url?: string | null;
		/** The type of resource object returned (e.g., list) */
		object?: string | null;
		/** Array of message objects in the conversation */
		data?: Array<{
			/** Unique identifier of the message */
			id?: string | null;
			/** Epoch timestamp (in milliseconds) when the message was sent */
			time?: string | null;
			/** Information about the sender of the message */
			sender?: {
				/** Display name of the sender */
				name?: string | null;
				/** Type of sender (e.g., visitor, operator) */
				type?: string | null;
				/** Unique identifier of the sender */
				id?: string | null;
			} | null;
			/** Sequential message number within the conversation thread */
			sequence_id?: string | null;
			/** Type of message (e.g., text, info) */
			type?: string | null;
			/** Epoch timestamp of the previous message in the conversation */
			last_message_time?: string | null;
			/** Additional metadata associated with the message */
			meta?: {
				/** Whether this message is the initial question that started the conversation */
				is_question?: boolean | null;
			} | null;
			/** Content and structure of the message */
			message?: {
				/** Plain text content of the message */
				text?: string | null;
				/** List of sub-messages used for bot forms, input cards, and multi-step interactions */
				msglist?: Array<{
					/** Epoch timestamp when this message list entry was created */
					mtime?: string | null;
					/** Identifier of the sender for this entry (e.g., visitor UUID) */
					sender?: string | null;
					/** Metadata for this message list entry */
					meta?: {
						/** Whether this input field can be skipped by the visitor */
						skippable?: boolean | null;
						/** Name of the form field being collected */
						field_name?: string | null;
						/** Expected input format (e.g., text, email) */
						format?: string | null;
						/** Input card configuration for collecting visitor data */
						input_card?: {
							/** Visibility setting for the input card (e.g., online) */
							visibility?: string | null;
							/** List of selectable options for the input card */
							options?: Array<string> | null;
							/** Maximum character length allowed for the input */
							maxlength?: number | null;
							/** Type of visitor data to collect (e.g., visitor_last_name, visitor_email) */
							type?: string | null;
							/** Placeholder text displayed in the input field */
							placeholder?: string | null;
						} | null;
						/** Data representing the visitor's response to an input card */
						card_data?: {
							/** Type of response (e.g., skip) */
							type?: string | null;
							/** Value of the visitor's response */
							value?: string | null;
						} | null;
					} | null;
					/** Display name associated with this message list entry */
					dname?: string | null;
					/** Text content of this message list entry */
					msg?: string | null;
				}> | null;
				/** Type of form being presented (e.g., conversation) */
				form_type?: string | null;
				/** Title of the form or message group */
				title?: string | null;
			} | null;
			/** Whether this message has been read by the operator */
			is_read?: boolean | null;
			/** The original message this message is a reply to */
			reply_to?: {
				/** Sequence number of the original message being replied to */
				sequence_id?: string | null;
				/** Sender of the original message */
				sender?: {
					/** Display name of the original sender */
					name?: string | null;
					/** Type of the original sender (e.g., visitor, operator) */
					type?: string | null;
					/** Unique identifier of the original sender */
					id?: string | null;
				} | null;
				/** Type of the original message (e.g., text) */
				type?: string | null;
				/** Content of the original message */
				message?: {
					/** Text content of the original message */
					text?: string | null;
				} | null;
				/** Epoch timestamp of the original message */
				time?: string | null;
				/** Epoch timestamp of the message before the original */
				last_message_time?: string | null;
				/** Unique identifier of the original message */
				id?: string | null;
			} | null;
		}> | null;
		/** Whether additional messages are available beyond the current page */
		more_data_available?: boolean | null;
	};
	'messages.getSpecific': {
		/** The API endpoint URL that was called for this request */
		url?: string | null;
		/** The type of resource object returned in the response */
		object?: string | null;
		/** The response data payload */
		data?: {
			/** Sequential message number within the conversation */
			sequence_id?: string | null;
			/** Information about the sender of the message */
			sender?: {
				/** Display name of the entity */
				name?: string | null;
				/** Type classification of the resource */
				type?: string | null;
				/** Unique identifier of the resource */
				id?: string | null;
			} | null;
			/** Type classification of the resource */
			type?: string | null;
			/** Content and metadata of the message */
			message?: {
				/** Plain text content of the message */
				text?: string | null;
			} | null;
			/** Epoch timestamp (ms) when the event occurred */
			time?: string | null;
			/** Epoch timestamp of the previous message in the conversation */
			last_message_time?: string | null;
			/** Unique identifier of the resource */
			id?: string | null;
		} | null;
	};
	'messages.inConversation.delete': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'messages.markAsRead': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'messages.markAsReadBulk': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'messages.replyTo': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'messages.resend': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'messages.sendInConversation': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'notes.addConversations': {
		/** The API endpoint URL that was called. */
		url?: string | null;
		/** The type of the response object. */
		object?: string | null;
		/** Response data payload. */
		data?: {
			/** Unique identifier of the note. This value is used as the noteid path parameter in get-note-by-id and delete-note-by-id endpoints. Corresponds to the created_time epoch value. */
			id?: string | null;
			/** Details of the operator who created the note. */
			creator?: {
				/** Name of the operator who created the note. */
				name?: string | null;
				/** Unique identifier of the operator who created the note. */
				id?: string | null;
			} | null;
			/** Text content of the note. */
			note?: string | null;
			/** Timestamp (epoch ms) when the note was created. */
			created_time?: string | null;
			/** Details of the linked chat message. */
			chat_message?: {
				/** Sequence number of the message in the conversation. */
				sequence_id?: string | null;
				/** Sender details of the message. */
				sender?: {
					/** Name of the message sender. */
					name?: string | null;
					/** Sender type (e.g., operator, visitor). */
					type?: string | null;
					/** Unique identifier of the message sender. */
					id?: string | null;
				} | null;
				/** Type of the chat message (e.g., text). */
				type?: string | null;
				/** Error message. */
				message?: {
					/** Plain text content of the chat message. */
					text?: string | null;
				} | null;
				/** Timestamp (epoch ms) of the chat message. */
				time?: string | null;
				/** Timestamp (epoch ms) of the previous message. */
				last_message_time?: string | null;
				/** Unique identifier of the chat message. */
				id?: string | null;
			} | null;
		} | null;
	};
	'notes.conversations.delete': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'notes.getConversations': {
		/** The API endpoint URL that was called. */
		url?: string | null;
		/** The type of the response object. */
		object?: string | null;
		/** Response data payload. */
		data?: {
			/** Text content of the note. */
			note?: string | null;
			/** Type of note action performed (e.g., note_added). */
			type?: string | null;
			/** Details of the operator who created the note. */
			creator?: {
				/** Name of the operator who created the note. */
				name?: string | null;
				/** Unique identifier of the operator who created the note. */
				id?: string | null;
			} | null;
			/** Whether the current user has permission to edit this note. */
			hasEditAccess?: boolean | null;
			/** Timestamp (epoch ms) when the note was created. */
			created_time?: string | null;
			/** Human-readable description of the note action (e.g., 'Note added by ...'). */
			action?: string | null;
		} | null;
	};
	'notes.listConversations': {
		/** API endpoint URL for the notes request */
		url?: string | null;
		/** Type of the parent resource */
		object?: string | null;
		/** List of conversation notes */
		data?: Array<{
			/** Unique identifier of the note. This value is used as the noteid path parameter in get-note-by-id and delete-note-by-id endpoints. Corresponds to the created_time epoch value. */
			id?: string | null;
			/** Details of the operator who last modified the note */
			modified_by?: {
				/** Name of the operator who modified the note */
				name?: string | null;
				/** Timestamp of the last modification in milliseconds */
				time?: string | null;
				/** Unique identifier of the operator who modified the note */
				id?: string | null;
			} | null;
			/** Content of the note */
			note?: string | null;
			/** Type of note action performed */
			type?: string | null;
			/** Details of the operator who created the note */
			creator?: {
				/** Name of the operator who created the note */
				name?: string | null;
				/** Unique identifier of the operator who created the note */
				id?: string | null;
			} | null;
			/** Whether the current user has permission to edit this note */
			hasEditAccess?: boolean | null;
			/** Timestamp of note creation in milliseconds */
			created_time?: string | null;
			/** Human-readable description of the note action */
			action?: string | null;
			/** Associated chat message details when the note is linked to a message */
			chat_message?: {
				/** Sequence number of the message in the conversation */
				sequence_id?: string | null;
				/** Details of the message sender */
				sender?: {
					/** Name of the message sender */
					name?: string | null;
					/** Type of the sender such as operator or visitor */
					type?: string | null;
					/** Unique identifier of the message sender */
					id?: string | null;
				} | null;
				/** Type of the chat message such as text */
				type?: string | null;
				/** Content of the chat message */
				message?: {
					/** Text content of the chat message */
					text?: string | null;
				} | null;
				/** Timestamp of the chat message in milliseconds */
				time?: string | null;
				/** Timestamp of the last message before this one in milliseconds */
				last_message_time?: string | null;
				/** Unique identifier of the chat message */
				id?: string | null;
			} | null;
		}> | null;
		/** Indicates whether more notes are available for pagination */
		more_data_available?: boolean | null;
	};
	'notes.updateConversations': {
		/** The API endpoint URL that was called. */
		url?: string | null;
		/** The type of the response object. */
		object?: string | null;
		/** Response data payload. */
		data?: {
			/** Details of the operator who last modified the note. */
			modified_by?: {
				/** Name of the operator who last modified the note. */
				name?: string | null;
				/** Timestamp (epoch ms) of the last modification. */
				time?: string | null;
				/** Unique identifier of the operator who modified the note. */
				id?: string | null;
			} | null;
			/** Text content of the note. */
			note?: string | null;
			/** Type of note action performed (e.g., note_added). */
			type?: string | null;
			/** Details of the operator who created the note. */
			creator?: {
				/** Name of the operator who created the note. */
				name?: string | null;
				/** Unique identifier of the operator who created the note. */
				id?: string | null;
			} | null;
			/** Whether the current user has permission to edit this note. */
			hasEditAccess?: boolean | null;
			/** Timestamp (epoch ms) when the note was created. */
			created_time?: string | null;
			/** Human-readable description of the note action (e.g., 'Note added by ...'). */
			action?: string | null;
		} | null;
	};
	'operators.addDepartmentsTo': ZohoSalesIQOperatorsOperatorDetailResponse;
	'operators.create': ZohoSalesIQOperatorsOperatorCreateResponse;
	'operators.delete': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'operators.departments.remove': ZohoSalesIQOperatorsSuccessResponse;
	'operators.disable': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'operators.enable': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'operators.get': ZohoSalesIQOperatorsOperatorDetailResponse;
	'operators.getStatus': ZohoSalesIQOperatorsOperatorStatusResponse;
	'operators.list': ZohoSalesIQOperatorsOperatorListResponse;
	'operators.me': ZohoSalesIQOperatorsOperatorDetailResponse;
	'operators.update': ZohoSalesIQOperatorsOperatorDetailResponse;
	'operators.updateStatus': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'participants.acceptTransferRequestInconversation': {
		/** The url value */
		url?: string | null;
		/** The object value */
		object?: string | null;
		/** The data value */
		data?: {
			/** The reference_id value */
			reference_id?: string | null;
			/** The owner value */
			owner?: {
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The chat_id value */
			chat_id?: string | null;
			/** The attender value */
			attender?: {
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The type value */
			type?: string | null;
			/** The participants value */
			participants?: Array<{
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			}> | null;
			/** The unread_chats value */
			unread_chats?: boolean | null;
			/** The status_code value */
			status_code?: number | null;
			/** The chat_status value */
			chat_status?: {
				/** The state_key value */
				state_key?: string | null;
				/** The status_code value */
				status_code?: number | null;
				/** The state value */
				state?: number | null;
				/** The id value */
				id?: string | null;
				/** The label value */
				label?: string | null;
				/** The status_key value */
				status_key?: string | null;
			} | null;
			/** The chat_duration value */
			chat_duration?: string | null;
			/** The question value */
			question?: string | null;
			/** The end_time value */
			end_time?: string | null;
			/** The attended_time value */
			attended_time?: string | null;
			/** The start_time value */
			start_time?: string | null;
			/** The id value */
			id?: string | null;
			/** The last_modified_time value */
			last_modified_time?: string | null;
			/** The last_message_info value */
			last_message_info?: {
				/** The sequence_id value */
				sequence_id?: string | null;
				/** The sender value */
				sender?: {
					/** The name value */
					name?: string | null;
					/** The type value */
					type?: string | null;
					/** The id value */
					id?: string | null;
				} | null;
				/** The type value */
				type?: string | null;
				/** The message value */
				message?: {
					/** The user_list value */
					user_list?: {
						/** The 464277000000002002 value */
						'464277000000002002'?: string | null;
					} | null;
					/** The operation_user value */
					operation_user?: {
						/** The name value */
						name?: string | null;
						/** The id value */
						id?: string | null;
					} | null;
					/** The mode value */
					mode?: string | null;
				} | null;
				/** The time value */
				time?: string | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The language value */
			language?: string | null;
			/** The status value */
			status?: string | null;
			/** The app_id value */
			app_id?: string | null;
			/** The department value */
			department?: {
				/** The name value */
				name?: string | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The visitor value */
			visitor?: {
				/** The state value */
				state?: string | null;
				/** The name value */
				name?: string | null;
				/** The id value */
				id?: string | null;
				/** The country value */
				country?: string | null;
				/** The country_code value */
				country_code?: string | null;
				/** The channel_details value */
				channel_details?: {
					/** The channel value */
					channel?: string | null;
					/** The source value */
					source?: string | null;
				} | null;
				/** The city value */
				city?: string | null;
				/** The supported_operations value */
				supported_operations?: Array<string> | null;
				/** The first_name value */
				first_name?: string | null;
				/** The ip value */
				ip?: string | null;
				/** The salutation value */
				salutation?: string | null;
				/** The type value */
				type?: string | null;
				/** The channel_name value */
				channel_name?: string | null;
				/** The user_id value */
				user_id?: string | null;
				/** The last_name value */
				last_name?: string | null;
			} | null;
		} | null;
	};
	'participants.activeWhishperModeInConversation': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'participants.addOperatorInConversation': {
		/** The url value */
		url?: string | null;
		/** The object value */
		object?: string | null;
		/** The data value */
		data?: {
			/** The reference_id value */
			reference_id?: string | null;
			/** The supervisors value */
			supervisors?: Array<{
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			}> | null;
			/** The owner value */
			owner?: {
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The chat_id value */
			chat_id?: string | null;
			/** The attender value */
			attender?: {
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The type value */
			type?: string | null;
			/** The participants value */
			participants?: Array<{
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			}> | null;
			/** The unread_chats value */
			unread_chats?: boolean | null;
			/** The status_code value */
			status_code?: number | null;
			/** The chat_status value */
			chat_status?: {
				/** The state_key value */
				state_key?: string | null;
				/** The status_code value */
				status_code?: number | null;
				/** The state value */
				state?: number | null;
				/** The id value */
				id?: string | null;
				/** The label value */
				label?: string | null;
				/** The status_key value */
				status_key?: string | null;
			} | null;
			/** The chat_duration value */
			chat_duration?: string | null;
			/** The question value */
			question?: string | null;
			/** The end_time value */
			end_time?: string | null;
			/** The attended_time value */
			attended_time?: string | null;
			/** The start_time value */
			start_time?: string | null;
			/** The id value */
			id?: string | null;
			/** The last_modified_time value */
			last_modified_time?: string | null;
			/** The last_message_info value */
			last_message_info?: {
				/** The sequence_id value */
				sequence_id?: string | null;
				/** The sender value */
				sender?: {
					/** The name value */
					name?: string | null;
					/** The type value */
					type?: string | null;
					/** The id value */
					id?: string | null;
				} | null;
				/** The type value */
				type?: string | null;
				/** The message value */
				message?: {
					/** The monitor value */
					monitor?: boolean | null;
					/** The user_list value */
					user_list?: {
						/** The name value */
						name?: string | null;
						/** The id value */
						id?: string | null;
					} | null;
					/** The operation_user value */
					operation_user?: {
						/** The name value */
						name?: string | null;
						/** The id value */
						id?: string | null;
					} | null;
					/** The mode value */
					mode?: string | null;
				} | null;
				/** The time value */
				time?: string | null;
				/** The last_read_message_id value */
				last_read_message_id?: string | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The language value */
			language?: string | null;
			/** The status value */
			status?: string | null;
			/** The app_id value */
			app_id?: string | null;
			/** The department value */
			department?: {
				/** The name value */
				name?: string | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The visitor value */
			visitor?: {
				/** The name value */
				name?: string | null;
				/** The id value */
				id?: string | null;
				/** The country_code value */
				country_code?: string | null;
				/** The channel_details value */
				channel_details?: {
					/** The channel value */
					channel?: string | null;
					/** The source value */
					source?: string | null;
				} | null;
				/** The supported_operations value */
				supported_operations?: Array<string> | null;
				/** The first_name value */
				first_name?: string | null;
				/** The ip value */
				ip?: string | null;
				/** The salutation value */
				salutation?: string | null;
				/** The type value */
				type?: string | null;
				/** The channel_name value */
				channel_name?: string | null;
				/** The user_id value */
				user_id?: string | null;
				/** The last_name value */
				last_name?: string | null;
			} | null;
		} | null;
	};
	'participants.joinInConversation': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'participants.operatorInConversation.delete': {
		/** The url value */
		url?: string | null;
		/** The object value */
		object?: string | null;
		/** The data value */
		data?: {
			/** The reference_id value */
			reference_id?: string | null;
			/** The supervisors value */
			supervisors?: Array<{
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			}> | null;
			/** The owner value */
			owner?: {
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The chat_id value */
			chat_id?: string | null;
			/** The attender value */
			attender?: {
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The type value */
			type?: string | null;
			/** The participants value */
			participants?: Array<{
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			}> | null;
			/** The unread_chats value */
			unread_chats?: boolean | null;
			/** The status_code value */
			status_code?: number | null;
			/** The chat_status value */
			chat_status?: {
				/** The state_key value */
				state_key?: string | null;
				/** The status_code value */
				status_code?: number | null;
				/** The state value */
				state?: number | null;
				/** The id value */
				id?: string | null;
				/** The label value */
				label?: string | null;
				/** The status_key value */
				status_key?: string | null;
			} | null;
			/** The chat_duration value */
			chat_duration?: string | null;
			/** The question value */
			question?: string | null;
			/** The end_time value */
			end_time?: string | null;
			/** The attended_time value */
			attended_time?: string | null;
			/** The start_time value */
			start_time?: string | null;
			/** The id value */
			id?: string | null;
			/** The last_modified_time value */
			last_modified_time?: string | null;
			/** The last_message_info value */
			last_message_info?: {
				/** The sequence_id value */
				sequence_id?: string | null;
				/** The sender value */
				sender?: {
					/** The name value */
					name?: string | null;
					/** The type value */
					type?: string | null;
					/** The id value */
					id?: string | null;
				} | null;
				/** The type value */
				type?: string | null;
				/** The message value */
				message?: {
					/** The chid value */
					chid?: string | null;
					/** The operation_user value */
					operation_user?: {
						/** The name value */
						name?: string | null;
						/** The id value */
						id?: string | null;
					} | null;
					/** The time value */
					time?: string | null;
					/** The mode value */
					mode?: string | null;
				} | null;
				/** The time value */
				time?: string | null;
				/** The last_read_message_id value */
				last_read_message_id?: string | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The language value */
			language?: string | null;
			/** The status value */
			status?: string | null;
			/** The app_id value */
			app_id?: string | null;
			/** The department value */
			department?: {
				/** The name value */
				name?: string | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The visitor value */
			visitor?: {
				/** The name value */
				name?: string | null;
				/** The id value */
				id?: string | null;
				/** The country_code value */
				country_code?: string | null;
				/** The channel_details value */
				channel_details?: {
					/** The channel value */
					channel?: string | null;
					/** The source value */
					source?: string | null;
				} | null;
				/** The supported_operations value */
				supported_operations?: Array<string> | null;
				/** The first_name value */
				first_name?: string | null;
				/** The ip value */
				ip?: string | null;
				/** The salutation value */
				salutation?: string | null;
				/** The type value */
				type?: string | null;
				/** The channel_name value */
				channel_name?: string | null;
				/** The user_id value */
				user_id?: string | null;
				/** The last_name value */
				last_name?: string | null;
			} | null;
		} | null;
	};
	'participants.pickupConversation': {
		/** The url value */
		url?: string | null;
		/** The object value */
		object?: string | null;
		/** The data value */
		data?: {
			/** The reference_id value */
			reference_id?: string | null;
			/** The owner value */
			owner?: {
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The chat_id value */
			chat_id?: string | null;
			/** The attender value */
			attender?: {
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The type value */
			type?: string | null;
			/** The participants value */
			participants?: Array<{
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			}> | null;
			/** The unread_chats value */
			unread_chats?: boolean | null;
			/** The status_code value */
			status_code?: number | null;
			/** The chat_status value */
			chat_status?: {
				/** The state_key value */
				state_key?: string | null;
				/** The status_code value */
				status_code?: number | null;
				/** The state value */
				state?: number | null;
				/** The id value */
				id?: string | null;
				/** The label value */
				label?: string | null;
				/** The status_key value */
				status_key?: string | null;
			} | null;
			/** The question value */
			question?: string | null;
			/** The notes value */
			notes?: boolean | null;
			/** The attended_time value */
			attended_time?: string | null;
			/** The start_time value */
			start_time?: string | null;
			/** The id value */
			id?: string | null;
			/** The last_modified_time value */
			last_modified_time?: string | null;
			/** The language value */
			language?: string | null;
			/** The status value */
			status?: string | null;
			/** The app_id value */
			app_id?: string | null;
			/** The department value */
			department?: {
				/** The name value */
				name?: string | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The visitor value */
			visitor?: {
				/** The state value */
				state?: string | null;
				/** The name value */
				name?: string | null;
				/** The id value */
				id?: string | null;
				/** The country value */
				country?: string | null;
				/** The country_code value */
				country_code?: string | null;
				/** The channel_details value */
				channel_details?: {
					/** The channel value */
					channel?: string | null;
					/** The source value */
					source?: string | null;
				} | null;
				/** The city value */
				city?: string | null;
				/** The supported_operations value */
				supported_operations?: Array<string> | null;
				/** The first_name value */
				first_name?: string | null;
				/** The ip value */
				ip?: string | null;
				/** The salutation value */
				salutation?: string | null;
				/** The type value */
				type?: string | null;
				/** The channel_name value */
				channel_name?: string | null;
				/** The user_id value */
				user_id?: string | null;
				/** The last_name value */
				last_name?: string | null;
			} | null;
		} | null;
	};
	'participants.rejectTrasferRequestInConversation': {
		/** The url value */
		url?: string | null;
		/** The object value */
		object?: string | null;
		/** The data value */
		data?: {
			/** The reference_id value */
			reference_id?: string | null;
			/** The owner value */
			owner?: {
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The chat_id value */
			chat_id?: string | null;
			/** The attender value */
			attender?: {
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The type value */
			type?: string | null;
			/** The participants value */
			participants?: Array<{
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			}> | null;
			/** The unread_chats value */
			unread_chats?: boolean | null;
			/** The status_code value */
			status_code?: number | null;
			/** The chat_status value */
			chat_status?: {
				/** The state_key value */
				state_key?: string | null;
				/** The status_code value */
				status_code?: number | null;
				/** The state value */
				state?: number | null;
				/** The id value */
				id?: string | null;
				/** The label value */
				label?: string | null;
				/** The status_key value */
				status_key?: string | null;
			} | null;
			/** The chat_duration value */
			chat_duration?: string | null;
			/** The question value */
			question?: string | null;
			/** The end_time value */
			end_time?: string | null;
			/** The attended_time value */
			attended_time?: string | null;
			/** The start_time value */
			start_time?: string | null;
			/** The id value */
			id?: string | null;
			/** The last_modified_time value */
			last_modified_time?: string | null;
			/** The last_message_info value */
			last_message_info?: {
				/** The sequence_id value */
				sequence_id?: string | null;
				/** The sender value */
				sender?: {
					/** The name value */
					name?: string | null;
					/** The type value */
					type?: string | null;
					/** The id value */
					id?: string | null;
				} | null;
				/** The type value */
				type?: string | null;
				/** The message value */
				message?: {
					/** The hide_info_tovisitor value */
					hide_info_tovisitor?: boolean | null;
					/** The operation_user value */
					operation_user?: {
						/** The name value */
						name?: string | null;
						/** The image_file_key value */
						image_file_key?: string | null;
						/** The id value */
						id?: string | null;
					} | null;
					/** The is_auto_accept value */
					is_auto_accept?: boolean | null;
					/** The department value */
					department?: {
						/** The name value */
						name?: string | null;
						/** The id value */
						id?: string | null;
					} | null;
					/** The message value */
					message?: string | null;
					/** The components value */
					components?: string | null;
					/** The time value */
					time?: string | null;
					/** The mode value */
					mode?: string | null;
				} | null;
				/** The time value */
				time?: string | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The language value */
			language?: string | null;
			/** The status value */
			status?: string | null;
			/** The app_id value */
			app_id?: string | null;
			/** The department value */
			department?: {
				/** The name value */
				name?: string | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The visitor value */
			visitor?: {
				/** The name value */
				name?: string | null;
				/** The id value */
				id?: string | null;
				/** The country_code value */
				country_code?: string | null;
				/** The channel_details value */
				channel_details?: {
					/** The channel value */
					channel?: string | null;
					/** The source value */
					source?: string | null;
				} | null;
				/** The supported_operations value */
				supported_operations?: Array<string> | null;
				/** The first_name value */
				first_name?: string | null;
				/** The ip value */
				ip?: string | null;
				/** The salutation value */
				salutation?: string | null;
				/** The type value */
				type?: string | null;
				/** The channel_name value */
				channel_name?: string | null;
				/** The user_id value */
				user_id?: string | null;
				/** The last_name value */
				last_name?: string | null;
			} | null;
		} | null;
	};
	'participants.takeoverBotConversation': {
		/** The url value */
		url?: string | null;
		/** The object value */
		object?: string | null;
		/** The data value */
		data?: {
			/** The reference_id value */
			reference_id?: string | null;
			/** The owner value */
			owner?: {
				/** The image_key value */
				image_key?: string | null;
				/** The aboutme value */
				aboutme?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The chat_id value */
			chat_id?: string | null;
			/** The attender value */
			attender?: {
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The type value */
			type?: string | null;
			/** The participants value */
			participants?: Array<{
				/** The image_key value */
				image_key?: string | null;
				/** The screenshare_enabled value */
				screenshare_enabled?: boolean | null;
				/** The email value */
				email?: string | null;
				/** The name value */
				name?: string | null;
				/** The is_bot value */
				is_bot?: boolean | null;
				/** The call_enabled value */
				call_enabled?: boolean | null;
				/** The id value */
				id?: string | null;
			}> | null;
			/** The unread_chats value */
			unread_chats?: boolean | null;
			/** The status_code value */
			status_code?: number | null;
			/** The chat_status value */
			chat_status?: {
				/** The state_key value */
				state_key?: string | null;
				/** The status_code value */
				status_code?: number | null;
				/** The state value */
				state?: number | null;
				/** The id value */
				id?: string | null;
				/** The label value */
				label?: string | null;
				/** The status_key value */
				status_key?: string | null;
			} | null;
			/** The uvid value */
			uvid?: string | null;
			/** The question value */
			question?: string | null;
			/** The attended_time value */
			attended_time?: string | null;
			/** The start_time value */
			start_time?: string | null;
			/** The id value */
			id?: string | null;
			/** The last_modified_time value */
			last_modified_time?: string | null;
			/** The last_message_info value */
			last_message_info?: {
				/** The sequence_id value */
				sequence_id?: string | null;
				/** The sender value */
				sender?: {
					/** The name value */
					name?: string | null;
					/** The type value */
					type?: string | null;
					/** The id value */
					id?: string | null;
				} | null;
				/** The type value */
				type?: string | null;
				/** The message value */
				message?: {
					/** The uvid value */
					uvid?: string | null;
					/** The VISITORDATA value */
					VISITORDATA?: {
						/** The chats value */
						chats?: string | null;
					} | null;
					/** The msgsize value */
					msgsize?: number | null;
					/** The sender value */
					sender?: string | null;
					/** The changelist value */
					changelist?: Array<string> | null;
					/** The message value */
					message?: string | null;
					/** The changeset value */
					changeset?: string | null;
				} | null;
				/** The time value */
				time?: string | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The language value */
			language?: string | null;
			/** The status value */
			status?: string | null;
			/** The app_id value */
			app_id?: string | null;
			/** The department value */
			department?: {
				/** The name value */
				name?: string | null;
				/** The id value */
				id?: string | null;
			} | null;
			/** The customer_info value */
			customer_info?: {
				/** The suggestion_selected value */
				suggestion_selected?: string | null;
			} | null;
			/** The visitor value */
			visitor?: {
				/** The name value */
				name?: string | null;
				/** The id value */
				id?: string | null;
				/** The country_code value */
				country_code?: string | null;
				/** The channel_details value */
				channel_details?: {
					/** The channel value */
					channel?: string | null;
					/** The source value */
					source?: string | null;
				} | null;
				/** The supported_operations value */
				supported_operations?: Array<string> | null;
				/** The first_name value */
				first_name?: string | null;
				/** The ip value */
				ip?: string | null;
				/** The salutation value */
				salutation?: string | null;
				/** The type value */
				type?: string | null;
				/** The channel_name value */
				channel_name?: string | null;
				/** The user_id value */
				user_id?: string | null;
				/** The last_name value */
				last_name?: string | null;
			} | null;
		} | null;
	};
	'participants.transferConversation': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'plugs.create': ZohoSalesIQPlugsPlugDetailResponse;
	'plugs.generateExecutionKey': ZohoSalesIQPlugsPlugExecutionKeyResponse;
	'plugs.generateWebhookKey': ZohoSalesIQPlugsPlugExecutorsResponse;
	'plugs.get': ZohoSalesIQPlugsPlugDetailResponse;
	'plugs.getExecutors': ZohoSalesIQPlugsPlugExecutorsResponse;
	'plugs.update': ZohoSalesIQPlugsPlugDetailResponse;
	'plugs.updateExecutors': ZohoSalesIQPlugsPlugExecutorsResponse;
	'portals.create': ZohoSalesIQPortalsPortalDetailResponse;
	'portals.get': ZohoSalesIQPortalsPortalDetailResponse;
	'portals.getProfile': ZohoSalesIQPortalsPortalDetailResponse;
	'portals.join': ZohoSalesIQPortalsSuccessResponse;
	'portals.list': ZohoSalesIQPortalsPortalListResponse;
	'portals.toggle': ZohoSalesIQPortalsSuccessResponse;
	'portals.update': ZohoSalesIQPortalsPortalDetailResponse;
	'portals.updateOwner': ZohoSalesIQPortalsPortalDetailResponse;
	'portals.updateProfile': ZohoSalesIQPortalsPortalDetailResponse;
	'resourceCategories.createResourceCategory':
		| {
				object?: string | null;
				url?: string | null;
				data?: {
					modified_time?: string | null;
					id?: string | null;
					name_translations?: {
						'498152000000008026'?: {
							name?: string | null;
						} | null;
						'498152000000008025'?: {
							name?: string | null;
						} | null;
						'498152000000008024'?: {
							name?: string | null;
						} | null;
						'498152000000008023'?: {
							name?: string | null;
						} | null;
						'498152000000008022'?: {
							name?: string | null;
						} | null;
						'498152000000008021'?: {
							name?: string | null;
						} | null;
						'498152000000008020'?: {
							name?: string | null;
						} | null;
						'498152000000008009'?: {
							name?: string | null;
						} | null;
						'498152000000008008'?: {
							name?: string | null;
						} | null;
						'498152000000008007'?: {
							name?: string | null;
						} | null;
						'498152000000008006'?: {
							name?: string | null;
						} | null;
						'498152000000008005'?: {
							name?: string | null;
						} | null;
						'498152000000008004'?: {
							name?: string | null;
						} | null;
						'498152000000008034'?: {
							name?: string | null;
						} | null;
						'498152000000008003'?: {
							name?: string | null;
						} | null;
						'498152000000008033'?: {
							name?: string | null;
						} | null;
						'498152000000008002'?: {
							name?: string | null;
						} | null;
						'498152000000008032'?: {
							name?: string | null;
						} | null;
						'498152000000008001'?: {
							name?: string | null;
						} | null;
						'498152000000008031'?: {
							name?: string | null;
						} | null;
						'498152000000008030'?: {
							name?: string | null;
						} | null;
						'498152000000008019'?: {
							name?: string | null;
						} | null;
						'498152000000008018'?: {
							name?: string | null;
						} | null;
						'498152000000008017'?: {
							name?: string | null;
						} | null;
						'498152000000008016'?: {
							name?: string | null;
						} | null;
						'498152000000008015'?: {
							name?: string | null;
						} | null;
						'498152000000008014'?: {
							name?: string | null;
						} | null;
						'498152000000008013'?: {
							name?: string | null;
						} | null;
						'498152000000008012'?: {
							name?: string | null;
						} | null;
						'498152000000008011'?: {
							name?: string | null;
						} | null;
						'498152000000008010'?: {
							name?: string | null;
						} | null;
						'498152000000008029'?: {
							name?: string | null;
						} | null;
						'498152000000008028'?: {
							name?: string | null;
						} | null;
						'498152000000008027'?: {
							name?: string | null;
						} | null;
					} | null;
					modifier?: {
						email?: string | null;
						display_name?: string | null;
						type?: string | null;
						image_url?: string | null;
						id?: string | null;
					} | null;
					creator?: {
						email?: string | null;
						display_name?: string | null;
						type?: string | null;
						image_url?: string | null;
						id?: string | null;
					} | null;
					order?: number | null;
					webpages_count?: number | null;
					enabled?: boolean | null;
					department_id?: string | null;
					created_time?: string | null;
				} | null;
		  }
		| {
				/** ZohoSalesIQ accepted the call; it answered with no body. */ success: true;
		  };
	'resourceCategories.getResourceCategory': {
		object?: string | null;
		url?: string | null;
		data?: {
			modified_time?: string | null;
			id?: string | null;
			name_translations?: {
				'498152000000008026'?: {
					name?: string | null;
				} | null;
				'498152000000008025'?: {
					name?: string | null;
				} | null;
				'498152000000008024'?: {
					name?: string | null;
				} | null;
				'498152000000008023'?: {
					name?: string | null;
				} | null;
				'498152000000008022'?: {
					name?: string | null;
				} | null;
				'498152000000008021'?: {
					name?: string | null;
				} | null;
				'498152000000008020'?: {
					name?: string | null;
				} | null;
				'498152000000008009'?: {
					name?: string | null;
				} | null;
				'498152000000008008'?: {
					name?: string | null;
				} | null;
				'498152000000008007'?: {
					name?: string | null;
				} | null;
				'498152000000008006'?: {
					name?: string | null;
				} | null;
				'498152000000008005'?: {
					name?: string | null;
				} | null;
				'498152000000008004'?: {
					name?: string | null;
				} | null;
				'498152000000008034'?: {
					name?: string | null;
				} | null;
				'498152000000008003'?: {
					name?: string | null;
				} | null;
				'498152000000008033'?: {
					name?: string | null;
				} | null;
				'498152000000008002'?: {
					name?: string | null;
				} | null;
				'498152000000008032'?: {
					name?: string | null;
				} | null;
				'498152000000008001'?: {
					name?: string | null;
				} | null;
				'498152000000008031'?: {
					name?: string | null;
				} | null;
				'498152000000008030'?: {
					name?: string | null;
				} | null;
				'498152000000008019'?: {
					name?: string | null;
				} | null;
				'498152000000008018'?: {
					name?: string | null;
				} | null;
				'498152000000008017'?: {
					name?: string | null;
				} | null;
				'498152000000008016'?: {
					name?: string | null;
				} | null;
				'498152000000008015'?: {
					name?: string | null;
				} | null;
				'498152000000008014'?: {
					name?: string | null;
				} | null;
				'498152000000008013'?: {
					name?: string | null;
				} | null;
				'498152000000008012'?: {
					name?: string | null;
				} | null;
				'498152000000008011'?: {
					name?: string | null;
				} | null;
				'498152000000008010'?: {
					name?: string | null;
				} | null;
				'498152000000008029'?: {
					name?: string | null;
				} | null;
				'498152000000008028'?: {
					name?: string | null;
				} | null;
				'498152000000008027'?: {
					name?: string | null;
				} | null;
			} | null;
			modifier?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			creator?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			order?: number | null;
			webpages_count?: number | null;
			enabled?: boolean | null;
			department_id?: string | null;
			created_time?: string | null;
		} | null;
	};
	'resourceCategories.updateResourceCategory': {
		object?: string | null;
		url?: string | null;
		data?: {
			modified_time?: string | null;
			id?: string | null;
			name_translations?: {
				'498152000000008026'?: {
					name?: string | null;
				} | null;
				'498152000000008025'?: {
					name?: string | null;
				} | null;
				'498152000000008024'?: {
					name?: string | null;
				} | null;
				'498152000000008023'?: {
					name?: string | null;
				} | null;
				'498152000000008022'?: {
					name?: string | null;
				} | null;
				'498152000000008021'?: {
					name?: string | null;
				} | null;
				'498152000000008020'?: {
					name?: string | null;
				} | null;
				'498152000000008009'?: {
					name?: string | null;
				} | null;
				'498152000000008008'?: {
					name?: string | null;
				} | null;
				'498152000000008007'?: {
					name?: string | null;
				} | null;
				'498152000000008006'?: {
					name?: string | null;
				} | null;
				'498152000000008005'?: {
					name?: string | null;
				} | null;
				'498152000000008004'?: {
					name?: string | null;
				} | null;
				'498152000000008034'?: {
					name?: string | null;
				} | null;
				'498152000000008003'?: {
					name?: string | null;
				} | null;
				'498152000000008033'?: {
					name?: string | null;
				} | null;
				'498152000000008002'?: {
					name?: string | null;
				} | null;
				'498152000000008032'?: {
					name?: string | null;
				} | null;
				'498152000000008001'?: {
					name?: string | null;
				} | null;
				'498152000000008031'?: {
					name?: string | null;
				} | null;
				'498152000000008030'?: {
					name?: string | null;
				} | null;
				'498152000000008019'?: {
					name?: string | null;
				} | null;
				'498152000000008018'?: {
					name?: string | null;
				} | null;
				'498152000000008017'?: {
					name?: string | null;
				} | null;
				'498152000000008016'?: {
					name?: string | null;
				} | null;
				'498152000000008015'?: {
					name?: string | null;
				} | null;
				'498152000000008014'?: {
					name?: string | null;
				} | null;
				'498152000000008013'?: {
					name?: string | null;
				} | null;
				'498152000000008012'?: {
					name?: string | null;
				} | null;
				'498152000000008011'?: {
					name?: string | null;
				} | null;
				'498152000000008010'?: {
					name?: string | null;
				} | null;
				'498152000000008029'?: {
					name?: string | null;
				} | null;
				'498152000000008028'?: {
					name?: string | null;
				} | null;
				'498152000000008027'?: {
					name?: string | null;
				} | null;
			} | null;
			modifier?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			creator?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			order?: number | null;
			webpages_count?: number | null;
			enabled?: boolean | null;
			department_id?: string | null;
			created_time?: string | null;
		} | null;
	};
	'resourceImports.toExportResourcesImportRow': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'resourceImports.toGetImportHistory': {
		data?: {
			overall_count?: number | null;
			current_count?: number | null;
			resourcesimports?: Array<{
				result?: {
					failed?: string | null;
					updated?: string | null;
					created?: string | null;
				} | null;
				status?: string | null;
				creator?: {
					email?: string | null;
					display_name?: string | null;
					type?: string | null;
					image_url?: string | null;
					id?: string | null;
				} | null;
				start_time?: string | null;
				description?: string | null;
				source?: string | null;
				resource?: string | null;
				id?: string | null;
			}> | null;
			type?: string | null;
		} | null;
	};
	'resourceImports.toGetOngoingStatusResou': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'resourceImports.toGetRowImportResources': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'resourceImports.toGetSheetMetaInformations': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'resourceImports.toValidateAgainOrImportRe': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'resourceImports.toValidateResources': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'resourceImports.toValidateRowResources': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'resourceLanguages.updateResourceLanguage': {
		object?: string | null;
		url?: string | null;
		data?: {
			modified_time?: string | null;
			id?: string | null;
			code?: string | null;
			webpage_count?: {
				user?: number | null;
				total?: number | null;
			} | null;
			status?: string | null;
			created_by?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			modified_by?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			created_time?: string | null;
			default?: boolean | null;
		} | null;
	};
	'routingRules.createVisitorRoutingRule': {
		/** Relative API URL of the requested resource. */
		url?: string | null;
		/** Resource object type returned by the API. */
		object?: string | null;
		/** Payload object containing the primary response data. */
		data?: {
			/** Epoch timestamp (ms) when the rule was last updated. */
			modified_time?: string | null;
			/** List of AND groups used to evaluate rule eligibility. */
			and_criteria?: Array<{
				/** List of OR conditions within a criteria group. */
				or_criteria?: Array<{
					/** Comparison operator used to evaluate field values. */
					comparator?: string | null;
					/** Accepted values used by the comparator for rule matching. */
					values?: Array<string> | null;
					/** Visitor attribute field used for rule condition matching. */
					field_name?: string | null;
				}> | null;
			}> | null;
			/** Unique identifier of the object. */
			id?: string | null;
			/** Availability condition required to assign chats to target users. */
			condition?: string | null;
			/** Embed chat app details linked to this rule. */
			app?: {
				/** Display name of the object. */
				name?: string | null;
				/** Unique identifier of the object. */
				id?: string | null;
			} | null;
			/** Details of the user who created this rule. */
			creator?: {
				/** Unique identifier of the object. */
				id?: string | null;
			} | null;
			/** User assignment groups used to route visitors. */
			user_set?: Array<{
				/** Fallback behavior when the primary user set is unavailable. */
				user_fallback?: string | null;
				/** List of assignee entities such as operators, departments, or dynamic groups. */
				list?: Array<{
					/** Entity type or value category for this field. */
					type?: string | null;
					/** Unique identifier of the object. */
					id?: string | null;
				}> | null;
			}> | null;
			/** Routing statistics collected for this rule. */
			stats?: {
				/** Number of chats routed by this rule. */
				routed_count?: string | null;
				/** Number of routed chats that received replies. */
				replied_count?: string | null;
				/** Epoch timestamp (ms) of the last routing event for this rule. */
				last_routed_time?: string | null;
				/** Number of times this routing rule matched. */
				triggered_count?: string | null;
			} | null;
			/** Priority position of the routing rule in evaluation order. */
			position?: number | null;
			/** Whether the routing rule is currently active. */
			enabled?: boolean | null;
			/** Display name of the visitor routing rule. */
			title?: string | null;
			/** Epoch timestamp (ms) when the rule was created. */
			created_time?: string | null;
			/** Routing strategy used when this rule is matched. */
			routing_type?: string | null;
			/** Legacy user assignment format used by the routing configuration. */
			userset?: Array<{
				/** Dynamic user groups eligible for visitor assignment. */
				dynamic_users?: Array<string> | null;
			}> | null;
		} | null;
	};
	'routingRules.getVisitorRoutingCommonRule': {
		/** Relative API URL of the requested resource. */
		url?: string | null;
		/** Resource object type returned by the API. */
		object?: string | null;
		/** Payload object containing the primary response data. */
		data?: {
			/** Controls whether all visitors are routed using common routing behavior. */
			route_to_all?: string | null;
		} | null;
	};
	'routingRules.getVisitorRoutingRule': {
		/** Relative API URL of the requested resource. */
		url?: string | null;
		/** Resource object type returned by the API. */
		object?: string | null;
		/** Payload object containing the primary response data. */
		data?: {
			/** Epoch timestamp (ms) when the rule was last updated. */
			modified_time?: string | null;
			/** List of AND groups used to evaluate rule eligibility. */
			and_criteria?: Array<{
				/** List of OR conditions within a criteria group. */
				or_criteria?: Array<{
					/** Comparison operator used to evaluate field values. */
					comparator?: string | null;
					/** Accepted values used by the comparator for rule matching. */
					values?: Array<string> | null;
					/** Visitor attribute field used for rule condition matching. */
					field_name?: string | null;
				}> | null;
			}> | null;
			/** Unique identifier of the object. */
			id?: string | null;
			/** Availability condition required to assign chats to target users. */
			condition?: string | null;
			/** Embed chat app details linked to this rule. */
			app?: {
				/** Display name of the object. */
				name?: string | null;
				/** Unique identifier of the object. */
				id?: string | null;
			} | null;
			/** Details of the user who created this rule. */
			creator?: {
				/** Unique identifier of the object. */
				id?: string | null;
			} | null;
			/** User assignment groups used to route visitors. */
			user_set?: Array<{
				/** Fallback behavior when the primary user set is unavailable. */
				user_fallback?: string | null;
				/** List of assignee entities such as operators, departments, or dynamic groups. */
				list?: Array<{
					/** Entity type or value category for this field. */
					type?: string | null;
					/** Unique identifier of the object. */
					id?: string | null;
				}> | null;
			}> | null;
			/** Routing statistics collected for this rule. */
			stats?: {
				/** Number of chats routed by this rule. */
				routed_count?: string | null;
				/** Number of routed chats that received replies. */
				replied_count?: string | null;
				/** Epoch timestamp (ms) of the last routing event for this rule. */
				last_routed_time?: string | null;
				/** Number of times this routing rule matched. */
				triggered_count?: string | null;
			} | null;
			/** Priority position of the routing rule in evaluation order. */
			position?: number | null;
			/** Whether the routing rule is currently active. */
			enabled?: boolean | null;
			/** Display name of the visitor routing rule. */
			title?: string | null;
			/** Epoch timestamp (ms) when the rule was created. */
			created_time?: string | null;
			/** Routing strategy used when this rule is matched. */
			routing_type?: string | null;
			/** Legacy user assignment format used by the routing configuration. */
			userset?: Array<{
				/** Dynamic user groups eligible for visitor assignment. */
				dynamic_users?: Array<string> | null;
			}> | null;
		} | null;
	};
	'routingRules.getVisitorRoutingRules': {
		/** Relative API URL of the requested resource. */
		url?: string | null;
		/** Resource object type returned by the API. */
		object?: string | null;
		/** Payload object containing the primary response data. */
		data?: {
			/** List of rule list values. */
			rule_list?: Array<{
				/** Epoch timestamp (ms) when the rule was last updated. */
				modified_time?: string | null;
				/** List of AND groups used to evaluate rule eligibility. */
				and_criteria?: Array<{
					/** List of OR conditions within a criteria group. */
					or_criteria?: Array<{
						/** Comparison operator used to evaluate field values. */
						comparator?: string | null;
						/** Accepted values used by the comparator for rule matching. */
						values?: Array<string> | null;
						/** Visitor attribute field used for rule condition matching. */
						field_name?: string | null;
					}> | null;
				}> | null;
				/** Unique identifier of the object. */
				id?: string | null;
				/** Availability condition required to assign chats to target users. */
				condition?: string | null;
				/** Embed chat app details linked to this rule. */
				app?: {
					/** Display name of the object. */
					name?: string | null;
					/** Unique identifier of the object. */
					id?: string | null;
				} | null;
				/** Details of the user who created this rule. */
				creator?: {
					/** Unique identifier of the object. */
					id?: string | null;
				} | null;
				/** User assignment groups used to route visitors. */
				user_set?: Array<{
					/** Fallback behavior when the primary user set is unavailable. */
					user_fallback?: string | null;
					/** List of assignee entities such as operators, departments, or dynamic groups. */
					list?: Array<{
						/** Entity type or value category for this field. */
						type?: string | null;
						/** Unique identifier of the object. */
						id?: string | null;
					}> | null;
				}> | null;
				/** Routing statistics collected for this rule. */
				stats?: {
					/** Number of chats routed by this rule. */
					routed_count?: string | null;
					/** Number of routed chats that received replies. */
					replied_count?: string | null;
					/** Epoch timestamp (ms) of the last routing event for this rule. */
					last_routed_time?: string | null;
					/** Number of times this routing rule matched. */
					triggered_count?: string | null;
				} | null;
				/** Priority position of the routing rule in evaluation order. */
				position?: number | null;
				/** Whether the routing rule is currently active. */
				enabled?: boolean | null;
				/** Display name of the visitor routing rule. */
				title?: string | null;
				/** Epoch timestamp (ms) when the rule was created. */
				created_time?: string | null;
				/** Routing strategy used when this rule is matched. */
				routing_type?: string | null;
				/** Legacy user assignment format used by the routing configuration. */
				userset?: Array<{
					/** Dynamic user groups eligible for visitor assignment. */
					dynamic_users?: Array<string> | null;
				}> | null;
			}> | null;
			/** Controls whether all visitors are routed using common routing behavior. */
			route_to_all?: string | null;
		} | null;
	};
	'routingRules.updateVisitorRoutingCommonRule': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'routingRules.updateVisitorRoutingRule': {
		/** Relative API URL of the requested resource. */
		url?: string | null;
		/** Resource object type returned by the API. */
		object?: string | null;
		/** Payload object containing the primary response data. */
		data?: {
			/** Epoch timestamp (ms) when the rule was last updated. */
			modified_time?: string | null;
			/** List of AND groups used to evaluate rule eligibility. */
			and_criteria?: Array<{
				/** List of OR conditions within a criteria group. */
				or_criteria?: Array<{
					/** Comparison operator used to evaluate field values. */
					comparator?: string | null;
					/** Accepted values used by the comparator for rule matching. */
					values?: Array<string> | null;
					/** String value for sub field. */
					sub_field?: string | null;
					/** Visitor attribute field used for rule condition matching. */
					field_name?: string | null;
					/** String value for field type. */
					field_type?: string | null;
					/** String value for integ name. */
					integ_name?: string | null;
				}> | null;
			}> | null;
			/** Unique identifier of the object. */
			id?: string | null;
			/** Availability condition required to assign chats to target users. */
			condition?: string | null;
			/** Embed chat app details linked to this rule. */
			app?: {
				/** Display name of the object. */
				name?: string | null;
				/** Unique identifier of the object. */
				id?: string | null;
			} | null;
			/** Details of the user who created this rule. */
			creator?: {
				/** Unique identifier of the object. */
				id?: string | null;
			} | null;
			/** User assignment groups used to route visitors. */
			user_set?: Array<{
				/** Fallback behavior when the primary user set is unavailable. */
				user_fallback?: string | null;
				/** List of assignee entities such as operators, departments, or dynamic groups. */
				list?: Array<{
					/** Entity type or value category for this field. */
					type?: string | null;
					/** Unique identifier of the object. */
					id?: string | null;
				}> | null;
			}> | null;
			/** Routing statistics collected for this rule. */
			stats?: {
				/** Number of chats routed by this rule. */
				routed_count?: string | null;
				/** Number of routed chats that received replies. */
				replied_count?: string | null;
				/** Epoch timestamp (ms) of the last routing event for this rule. */
				last_routed_time?: string | null;
				/** Number of times this routing rule matched. */
				triggered_count?: string | null;
			} | null;
			/** Priority position of the routing rule in evaluation order. */
			position?: number | null;
			/** Whether the routing rule is currently active. */
			enabled?: boolean | null;
			/** Display name of the visitor routing rule. */
			title?: string | null;
			/** Epoch timestamp (ms) when the rule was created. */
			created_time?: string | null;
			/** Routing strategy used when this rule is matched. */
			routing_type?: string | null;
			/** Legacy user assignment format used by the routing configuration. */
			userset?: Array<{
				/** Dynamic user groups eligible for visitor assignment. */
				dynamic_users?: Array<string> | null;
			}> | null;
		} | null;
	};
	'routingRules.visitorRoutingRule.delete': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'settings.getPortal': ZohoSalesIQGlobalsettingsPortalSettingsResponse;
	'settings.resendEmailConfirmation': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'settings.updatePortal': ZohoSalesIQGlobalsettingsPortalSettingsResponse;
	'spammers.addComment': {
		data?: ZohoSalesIQSpammersComment | null;
	};
	'spammers.block': ZohoSalesIQSpammersSpammerResponse;
	'spammers.blockFromChat': ZohoSalesIQSpammersSpammerResponse;
	'spammers.get': ZohoSalesIQSpammersSpammerResponse;
	'spammers.getActivities': {
		/** Response data */
		data?: Array<{
			/** The operator who performed the action */
			performed_by?: {
				image_url?: string | null;
				id?: string | null;
				display_name?: string | null;
				type?: string | null;
				email?: string | null;
			} | null;
			/** The action performed (e.g., blocked, unblocked) */
			action?: string | null;
			/** Human-readable description of the action */
			details?: string | null;
			/** Timestamp of the action in epoch milliseconds */
			time?: string | null;
		}> | null;
	};
	'spammers.getComment': {
		data?: ZohoSalesIQSpammersComment | null;
	};
	'spammers.getHistory': {
		/** Spammer history data */
		data?: {
			/** Information about the blocked visitor */
			identifier?: {
				/** Visitor email address */
				email_id?: string | null;
				/** Visitor custom ID */
				custom_id?: string | null;
				/** Module type */
				module?: string | null;
				/** Visitor phone number */
				phone_number?: string | null;
				/** Visitor people ID */
				id?: string | null;
			} | null;
			/** Last modified timestamp (epoch ms) */
			modified_time?: string | null;
			/** Blocked timestamp (epoch ms) */
			blocked_time?: string | null;
			/** Operator who blocked the visitor */
			blocked_by?: {
				/** Profile image URL */
				image_url?: string | null;
				/** Operator ID */
				id?: string | null;
				/** Display name */
				display_name?: string | null;
				/** User type */
				type?: string | null;
				/** Email address */
				email?: string | null;
			} | null;
			/** Number of comments */
			comments_count?: number | null;
			/** Operator who last modified */
			modified_by?: {
				/** Profile image URL */
				image_url?: string | null;
				/** Operator ID */
				id?: string | null;
				/** Display name */
				display_name?: string | null;
				/** User type */
				type?: string | null;
				/** Email address */
				email?: string | null;
			} | null;
			/** Spammer entry ID */
			id?: string | null;
			/** Current status */
			status?: string | null;
			/** Absolute block expiry timestamp (epoch ms). Value is -1 for a permanent block. Derived server-side from the request's blocking_duration (in days). */
			expiry_time?: string | null;
		} | null;
		/** API endpoint URL */
		url?: string | null;
		/** Response object type */
		object?: string | null;
	};
	'spammers.updateComment': {
		data?: ZohoSalesIQSpammersComment | null;
	};
	'spammers.updateStatus': ZohoSalesIQSpammersSpammerResponse;
	'tags.delete.delete': {
		/** API endpoint URL representing the tags configuration resource */
		url?: string | null;
		/** Type of response payload returned for the tag configuration operation */
		object?: string | null;
		/** Contains the result of the tag processing operation */
		data?: {
			/** List of tag IDs that failed to be processed */
			failed_tag_ids?: Array<string> | null;
		} | null;
	};
	'tags.deleteSpecific.delete': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'tags.disassociateWithC.delete': {
		/** API endpoint URL used to disassociate tags with the specific conversation */
		url?: string | null;
		/** Indicates the type of payload processed in the request */
		object?: string | null;
		/** Contains the result of the tag association operation */
		data?: {
			/** List of tag IDs that failed to associate with the conversation */
			failed_tag_ids?: Array<string> | null;
			/** List of tags successfully associated with the resource */
			associated_tags?: Array<{
				/** User who last modified the tag */
				modifier?: {
					/** Name of the user who modified the tag */
					name?: string | null;
					/** Unique identifier of the user who modified the tag */
					id?: string | null;
				} | null;
				/** Current status of the tag */
				status?: string | null;
				/** Hex color code assigned to the tag */
				color?: string | null;
				/** Name of the tag */
				name?: string | null;
				/** Module to which the tag belongs */
				module?: string | null;
				/** Indicates whether the tag is archived */
				archived?: boolean | null;
				/** Timestamp indicating when the tag was last modified */
				modified_time?: string | null;
				/** Unique identifier of the tag */
				id?: string | null;
			}> | null;
		} | null;
	};
	'tags.toArchiveSpecific': {
		/** API endpoint URL used to archive the tag */
		url?: string | null;
		/** Type of object returned in the response */
		object?: string | null;
		/** Details of the archived tag */
		data?: {
			/** User who last modified or archived the tag */
			modifier?: {
				/** Name of the user who modified the tag */
				name?: string | null;
				/** Unique identifier of the user who modified the tag */
				id?: string | null;
			} | null;
			/** Current status of the tag */
			status?: string | null;
			/** Hex color code associated with the tag */
			color?: string | null;
			/** Name of the tag */
			name?: string | null;
			/** Module to which the tag belongs */
			module?: string | null;
			/** Indicates whether the tag is archived */
			archived?: boolean | null;
			/** Timestamp representing when the tag was last modified */
			modified_time?: string | null;
			/** Unique identifier of the tag */
			id?: string | null;
		} | null;
	};
	'tags.toAssociateWithComp': {
		/** Result of the tag association operation */
		data?: {
			/** List of tag IDs that failed to associate with the resource */
			failed_tag_ids?: Array<string> | null;
			/** List of tags successfully associated with the resource */
			associated_tags?: Array<{
				/** User who last modified the tag */
				modifier?: {
					/** Name of the user who modified the tag */
					name?: string | null;
					/** Unique identifier of the user who modified the tag */
					id?: string | null;
				} | null;
				/** Current status of the tag */
				status?: string | null;
				/** Hex color code assigned to the tag */
				color?: string | null;
				/** Name of the tag */
				name?: string | null;
				/** Module to which the tag belongs */
				module?: string | null;
				/** Indicates whether the tag is archived */
				archived?: boolean | null;
				/** Timestamp indicating when the tag was last modified */
				modified_time?: string | null;
				/** Unique identifier of the tag */
				id?: string | null;
			}> | null;
		} | null;
		/** API endpoint URL used to perform the tag association request */
		url?: string | null;
		/** Type of object returned in the response */
		object?: string | null;
	};
	'tags.toAssociateWithCont': {
		/** API endpoint URL representing the contact resource where tags are associated */
		url?: string | null;
		/** Type of request payload processed for the tag association operation */
		object?: string | null;
		/** Contains the results of the tag association attempt */
		data?: {
			/** List of tag IDs that failed to associate with the contact */
			failed_tag_ids?: Array<string> | null;
			/** List of tags successfully associated with the contact */
			associated_tags?: Array<{
				/** Information about the user who last modified the tag */
				modifier?: {
					/** Name of the user who last modified the tag */
					name?: string | null;
					/** Unique identifier of the user who modified the tag */
					id?: string | null;
				} | null;
				/** Current status of the tag */
				status?: string | null;
				/** Hexadecimal color code assigned to the tag */
				color?: string | null;
				/** Display name of the tag */
				name?: string | null;
				/** Module to which the tag belongs */
				module?: string | null;
				/** Indicates whether the tag is archived */
				archived?: boolean | null;
				/** Timestamp indicating when the tag was last modified */
				modified_time?: string | null;
				/** Unique identifier of the tag */
				id?: string | null;
			}> | null;
		} | null;
	};
	'tags.toAssociateWithConv': {
		/** API endpoint URL representing the conversation resource where tags are associated */
		url?: string | null;
		/** Indicates the type of payload used for the tag association operation */
		object?: string | null;
		/** Contains the result of the tag association operation */
		data?: {
			/** List of tag IDs that could not be associated with the conversation */
			failed_tag_ids?: Array<string> | null;
			/** List of tags successfully associated with the conversation */
			associated_tags?: Array<{
				/** Details of the user who last modified the tag */
				modifier?: {
					/** Name of the user who modified the tag */
					name?: string | null;
					/** Unique identifier of the user who modified the tag */
					id?: string | null;
				} | null;
				/** Current status of the tag */
				status?: string | null;
				/** Hexadecimal color code assigned to the tag */
				color?: string | null;
				/** Display name of the tag */
				name?: string | null;
				/** Module to which the tag belongs */
				module?: string | null;
				/** Indicates whether the tag is archived or active */
				archived?: boolean | null;
				/** Timestamp representing when the tag was last modified */
				modified_time?: string | null;
				/** Unique identifier of the tag */
				id?: string | null;
			}> | null;
		} | null;
	};
	'tags.toAssociateWithVisi': {
		/** API endpoint URL for the visitor tags resource */
		url?: string | null;
		/** Type of object returned in the response indicating tag id list information */
		object?: string | null;
		/** Container object holding the results of the tag association request */
		data?: {
			/** List of tag IDs that failed to associate with the visitor */
			failed_tag_ids?: Array<string> | null;
			/** List of tag objects successfully associated with the visitor */
			associated_tags?: Array<{
				/** Details of the user who last modified the tag */
				modifier?: {
					/** Name of the user who last modified the tag */
					name?: string | null;
					/** Unique identifier of the user who last modified the tag */
					id?: string | null;
				} | null;
				/** Current status of the tag such as archived or unarchived */
				status?: string | null;
				/** Hex color code representing the tag color */
				color?: string | null;
				/** Display name of the tag */
				name?: string | null;
				/** Module to which the tag belongs, such as visitors */
				module?: string | null;
				/** Indicates whether the tag is archived */
				archived?: boolean | null;
				/** Timestamp indicating when the tag was last modified */
				modified_time?: string | null;
				/** Unique identifier of the tag */
				id?: string | null;
			}> | null;
		} | null;
	};
	'tags.toCreate': {
		/** API endpoint URL representing the tags configuration resource */
		url?: string | null;
		/** Type of response payload such as 'tags_config' for a single tag or 'tags_list' for multiple tags */
		object?: string | null;
		/** Contains information about the created or updated tags */
		data?: {
			/** Information about the user who last modified the tag */
			modifier?: {
				/** Name of the user who last modified the tag */
				name?: string | null;
				/** Unique identifier of the user who modified the tag */
				id?: string | null;
			} | null;
			/** Current status of the tag */
			status?: string | null;
			/** Hexadecimal color code assigned to the tag */
			color?: string | null;
			/** Display name of the tag */
			name?: string | null;
			/** Module to which the tag belongs */
			module?: string | null;
			/** Indicates whether the tag is archived */
			archived?: boolean | null;
			/** Timestamp indicating when the tag was last modified */
			modified_time?: string | null;
			/** Unique identifier of the tag */
			id?: string | null;
			/** List of tag IDs that failed to update or process */
			failed_tag_ids?: Array<string> | null;
			/** List of tags that were successfully created or updated */
			updated_tags?: Array<{
				/** Information about the user who last modified the tag */
				modifier?: {
					/** Name of the user who last modified the tag */
					name?: string | null;
					/** Unique identifier of the user who modified the tag */
					id?: string | null;
				} | null;
				/** Current status of the tag */
				status?: string | null;
				/** Hexadecimal color code assigned to the tag */
				color?: string | null;
				/** Display name of the tag */
				name?: string | null;
				/** Module to which the tag */
				module?: string | null;
				/** Indicates whether the tag is archived */
				archived?: boolean | null;
				/** Timestamp indicating when the tag was last modified */
				modified_time?: string | null;
				/** Unique identifier of the tag */
				id?: string | null;
			}> | null;
		} | null;
	};
	'tags.toGet': {
		/** API endpoint URL representing the tags */
		url?: string | null;
		/** Type of response payload such as 'tags_config' for a single tag or 'tags_list' for multiple tags */
		object?: string | null;
		/** Checksum value representing the current state of the tag list for synchronization purposes */
		crc?: string | null;
		/** Contains information about the tags */
		data?: Array<{
			/** Information about the user who last modified the tag */
			modifier?: {
				/** Name of the user who last modified the tag */
				name?: string | null;
				/** Unique identifier of the user who modified the tag */
				id?: string | null;
			} | null;
			/** Current status of the tag */
			status?: string | null;
			/** Hexadecimal color code assigned to the tag */
			color?: string | null;
			/** Display name of the tag */
			name?: string | null;
			/** Module to which the tag belongs */
			module?: string | null;
			/** Indicates whether the tag is archived */
			archived?: boolean | null;
			/** Timestamp indicating when the tag was last modified */
			modified_time?: string | null;
			/** Unique identifier of the tag */
			id?: string | null;
		}> | null;
		/** Timestamp indicating when the tag data was last synchronized */
		sync_time?: string | null;
	};
	'tags.toGetForSpecif': {
		/** API endpoint URL that was used to retrieve the tags for the conversation */
		url?: string | null;
		/** Type of object returned in the response representing a list of tag IDs */
		object?: string | null;
		/** Container object holding synchronization metadata and the list of associated tags */
		data?: {
			/** Checksum value representing the current state of the tag list used for synchronization validation */
			crc?: string | null;
			/** Timestamp indicating the last synchronization time for the tag data */
			sync_time?: string | null;
			/** List of tag objects currently associated with the conversation */
			tags?: Array<{
				/** Details of the user who last modified the tag */
				modifier?: {
					/** Name of the user who last modified the tag */
					name?: string | null;
					/** Unique identifier of the user who last modified the tag */
					id?: string | null;
				} | null;
				/** Current status of the tag such as archived or unarchived */
				status?: string | null;
				/** Hexadecimal color code representing the tag */
				color?: string | null;
				/** Display name of the tag */
				name?: string | null;
				/** Module to which the tag belongs, such as conversations */
				module?: string | null;
				/** Indicates whether the tag is archived */
				archived?: boolean | null;
				/** Timestamp indicating when the tag was last modified */
				modified_time?: string | null;
				/** Unique identifier of the tag */
				id?: string | null;
			}> | null;
		} | null;
	};
	'tags.toGetForSpecif1': {
		/** API endpoint URL used to fetch the visitor tags */
		url?: string | null;
		/** Type of object returned in the response indicating a list of tags */
		object?: string | null;
		/** Container object holding synchronization metadata and the list of tags */
		data?: {
			/** Checksum value representing the current state of the tag data */
			crc?: string | null;
			/** Timestamp representing the last synchronization time of the tags */
			sync_time?: string | null;
			/** List of tag objects associated with the visitor */
			tags?: Array<{
				/** Information about the user who last modified the tag */
				modifier?: {
					/** Name of the user who last modified the tag */
					name?: string | null;
					/** Unique identifier of the user who last modified the tag */
					id?: string | null;
				} | null;
				/** Current status of the tag such as archived or unarchived */
				status?: string | null;
				/** Hex color code assigned to the tag */
				color?: string | null;
				/** Name of the tag */
				name?: string | null;
				/** Module to which the tag belongs, such as visitors */
				module?: string | null;
				/** Indicates whether the tag is archived */
				archived?: boolean | null;
				/** Timestamp indicating when the tag was last modified */
				modified_time?: string | null;
				/** Unique identifier of the tag */
				id?: string | null;
			}> | null;
		} | null;
	};
	'tags.toGetForSpecif2': {
		/** Container object holding tag synchronization information */
		data?: {
			/** Checksum value used to verify tag data consistency */
			crc?: string | null;
			/** Timestamp indicating when the tags were last synchronized */
			sync_time?: string | null;
			/** List of tags associated with the company */
			tags?: Array<{
				/** User who last modified the tag */
				modifier?: {
					/** Name of the user who modified the tag */
					name?: string | null;
					/** Unique identifier of the user who modified the tag */
					id?: string | null;
				} | null;
				/** Current status of the tag */
				status?: string | null;
				/** Hex color code associated with the tag */
				color?: string | null;
				/** Name of the tag */
				name?: string | null;
				/** Module to which the tag belongs */
				module?: string | null;
				/** Indicates whether the tag is archived */
				archived?: boolean | null;
				/** Timestamp representing when the tag was last modified */
				modified_time?: string | null;
				/** Unique identifier of the tag */
				id?: string | null;
			}> | null;
		} | null;
		/** API endpoint URL used to retrieve the company tags */
		url?: string | null;
		/** Type of object returned in the response */
		object?: string | null;
	};
	'tags.toGetForSpecif3': {
		/** API endpoint URL representing the contact resource from which tags are retrieved */
		url?: string | null;
		/** Type of payload returned in the response */
		object?: string | null;
		/** Contains synchronization metadata and the list of tags associated with the contact */
		data?: {
			/** Checksum value representing the current state of the tag list for synchronization purposes */
			crc?: string | null;
			/** Timestamp indicating when the tag data was last synchronized */
			sync_time?: string | null;
			/** List of tags currently associated with the contact */
			tags?: Array<{
				/** Details of the user who last modified the tag */
				modifier?: {
					/** Name of the user who last modified the tag */
					name?: string | null;
					/** Unique identifier of the user who modified the tag */
					id?: string | null;
				} | null;
				/** Current status of the tag */
				status?: string | null;
				/** Hexadecimal color code assigned to the tag */
				color?: string | null;
				/** Display name of the tag */
				name?: string | null;
				/** Module to which the tag belongs */
				module?: string | null;
				/** Indicates whether the tag is archived or active */
				archived?: boolean | null;
				/** Timestamp representing when the tag was last modified */
				modified_time?: string | null;
				/** Unique identifier of the tag */
				id?: string | null;
			}> | null;
		} | null;
	};
	'tags.toGetNamesFromOpen': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'tags.toPerformBulkAssociati': {
		/** API endpoint URL that was used for bulk association of conversation tags */
		url?: string | null;
		/** Type of object returned in the response */
		object?: string | null;
		/** Container object holding the conversations data */
		data?: {
			/** List of conversations with their associated tags */
			conversations?: Array<{
				/** Unique identifier of the conversation */
				id?: string | null;
				/** List of tags associated with the visitor */
				tags?: Array<{
					/** Details of the user who last modified the tag */
					modifier?: {
						/** Name of the user who modified the tag */
						name?: string | null;
						/** Unique identifier of the user who modified the tag */
						id?: string | null;
					} | null;
					/** Current status of the tag */
					status?: string | null;
					/** Hex color code assigned to the tag */
					color?: string | null;
					/** Name of the tag */
					name?: string | null;
					/** Module to which the tag belongs */
					module?: string | null;
					/** Indicates whether the tag is archived */
					archived?: boolean | null;
					/** Timestamp representing when the tag was last modified */
					modified_time?: string | null;
					/** Unique identifier of the tag */
					id?: string | null;
				}> | null;
			}> | null;
		} | null;
	};
	'tags.toPerformBulkAssociati1': {
		/** API url for the Visitor bulk tags association */
		url?: string | null;
		/** Type of object returned in the response indicating the tag association result */
		object?: string | null;
		/** Container object holding the visitor tag association details */
		data?: {
			/** List of visitors whose tags were associated */
			visitors?: Array<{
				/** List of tags associated with the visitor */
				tags?: Array<{
					/** Details of the user who last modified the tag */
					modifier?: {
						/** Name of the user who modified the tag */
						name?: string | null;
						/** Unique identifier of the user who modified the tag */
						id?: string | null;
					} | null;
					/** Current status of the tag */
					status?: string | null;
					/** Hex color code assigned to the tag */
					color?: string | null;
					/** Name of the tag */
					name?: string | null;
					/** Module to which the tag belongs */
					module?: string | null;
					/** Indicates whether the tag is archived */
					archived?: boolean | null;
					/** Timestamp representing when the tag was last modified */
					modified_time?: string | null;
					/** Unique identifier of the tag */
					id?: string | null;
				}> | null;
				/** Unique identifier of the visitor */
				id?: string | null;
			}> | null;
		} | null;
	};
	'tags.toUpdate': {
		/** Relative API endpoint URL for the requested tag configuration resource */
		url?: string | null;
		/** Type of object returned by the API, representing the tag configuration */
		object?: string | null;
		/** Container object holding the tag configuration details */
		data?: {
			/** Information about the user who last modified the tag configuration */
			modifier?: {
				/** Name of the user who last modified the tag */
				name?: string | null;
				/** Unique identifier of the user who last modified the tag */
				id?: string | null;
			} | null;
			/** Current status of the tag indicating whether it is archived */
			status?: string | null;
			/** Hexadecimal color code assigned to the tag */
			color?: string | null;
			/** Name of the tag */
			name?: string | null;
			/** Name of the module with which the tag is associated */
			module?: string | null;
			/** Indicates whether the tag is archived */
			archived?: boolean | null;
			/** Timestamp in milliseconds indicating when the tag was last modified */
			modified_time?: string | null;
			/** Unique identifier of the tag configuration */
			id?: string | null;
		} | null;
	};
	'tags.toUpdateAssociateDisasso': {
		/** API endpoint URL used to perform the tag association operation for the conversation */
		url?: string | null;
		/** Type of object returned in the response representing a list of tag IDs */
		object?: string | null;
		/** Container object holding the tag association results */
		data?: {
			/** List of tag IDs that failed to associate with the conversation */
			failed_tag_ids?: Array<string> | null;
			/** List of tag objects successfully associated with the conversation */
			associated_tags?: Array<{
				/** Details of the user who last modified the tag */
				modifier?: {
					/** Name of the user who last modified the tag */
					name?: string | null;
					/** Unique identifier of the user who last modified the tag */
					id?: string | null;
				} | null;
				/** Current status of the tag such as archived or unarchived */
				status?: string | null;
				/** Hexadecimal color code representing the tag */
				color?: string | null;
				/** Display name of the tag */
				name?: string | null;
				/** Module to which the tag belongs, such as conversations */
				module?: string | null;
				/** Indicates whether the tag is archived */
				archived?: boolean | null;
				/** Timestamp representing when the tag was last modified */
				modified_time?: string | null;
				/** Unique identifier of the tag */
				id?: string | null;
			}> | null;
		} | null;
	};
	'tags.toUpdateAssociateDisasso1': {
		/** API endpoint URL used to perform the visitor tag update operation */
		url?: string | null;
		/** Type of object returned in the response. Represents a list of tag IDs associated with the visitor */
		object?: string | null;
		/** Container object holding the result of the tag update operation */
		data?: {
			/** List of tag IDs that failed to be associated with the visitor */
			failed_tag_ids?: Array<string> | null;
			/** List of tags successfully associated with the resource */
			associated_tags?: Array<{
				/** User who last modified the tag */
				modifier?: {
					/** Name of the user who modified the tag */
					name?: string | null;
					/** Unique identifier of the user who modified the tag */
					id?: string | null;
				} | null;
				/** Current status of the tag */
				status?: string | null;
				/** Hex color code assigned to the tag */
				color?: string | null;
				/** Name of the tag */
				name?: string | null;
				/** Module to which the tag belongs */
				module?: string | null;
				/** Indicates whether the tag is archived */
				archived?: boolean | null;
				/** Timestamp indicating when the tag was last modified */
				modified_time?: string | null;
				/** Unique identifier of the tag */
				id?: string | null;
			}> | null;
		} | null;
	};
	'tags.toUpdateAssociateDisasso2': {
		/** Result of the tag update operation with company */
		data?: {
			/** List of tag IDs that failed to associate with the company */
			failed_tag_ids?: Array<string> | null;
			/** List of tags successfully associated with the resource */
			associated_tags?: Array<{
				/** User who last modified the tag */
				modifier?: {
					/** Name of the user who modified the tag */
					name?: string | null;
					/** Unique identifier of the user who modified the tag */
					id?: string | null;
				} | null;
				/** Current status of the tag */
				status?: string | null;
				/** Hex color code assigned to the tag */
				color?: string | null;
				/** Name of the tag */
				name?: string | null;
				/** Module to which the tag belongs */
				module?: string | null;
				/** Indicates whether the tag is archived */
				archived?: boolean | null;
				/** Timestamp indicating when the tag was last modified */
				modified_time?: string | null;
				/** Unique identifier of the tag */
				id?: string | null;
			}> | null;
		} | null;
		/** API endpoint URL used to associate tags with the company */
		url?: string | null;
		/** Type of object returned in the response */
		object?: string | null;
	};
	'tags.toUpdateAssociateDisasso3': {
		/** API endpoint URL representing the contact resource where tags are updated */
		url?: string | null;
		/** Type of request payload used for the tag update operation */
		object?: string | null;
		/** Contains the result of the tag association operation */
		data?: {
			/** List of tag IDs that failed to associate with the contact */
			failed_tag_ids?: Array<string> | null;
			/** List of tags successfully associated with the resource */
			associated_tags?: Array<{
				/** User who last modified the tag */
				modifier?: {
					/** Name of the user who modified the tag */
					name?: string | null;
					/** Unique identifier of the user who modified the tag */
					id?: string | null;
				} | null;
				/** Current status of the tag */
				status?: string | null;
				/** Hex color code assigned to the tag */
				color?: string | null;
				/** Name of the tag */
				name?: string | null;
				/** Module to which the tag belongs */
				module?: string | null;
				/** Indicates whether the tag is archived */
				archived?: boolean | null;
				/** Timestamp indicating when the tag was last modified */
				modified_time?: string | null;
				/** Unique identifier of the tag */
				id?: string | null;
			}> | null;
		} | null;
	};
	'telegram.connectBotToApp': {
		/** API endpoint URL for the Telegram IM channel resource */
		url?: string | null;
		/** Type of object returned in the response */
		object?: string | null;
		/** Container object holding the Telegram IM channel details */
		data?: {
			/** Timestamp indicating when the channel was last modified */
			modified_time?: string | null;
			/** Time in seconds after which a missed chat is automatically closed */
			missed_chat_closure_time?: string | null;
			/** Details of the app to which this channel belongs */
			app?: {
				/** Name of the app */
				name?: string | null;
				/** Unique identifier of the app */
				id?: string | null;
			} | null;
			/** Details of the user who created the channel */
			creator?: {
				/** Name of the creator */
				name?: string | null;
				/** Unique identifier of the creator */
				id?: string | null;
			} | null;
			/** Details of the user who last modified the channel */
			modifier?: {
				/** Name of the modifier */
				name?: string | null;
				/** Unique identifier of the modifier */
				id?: string | null;
			} | null;
			/** Configuration for auto-ending idle chats */
			chat_inactivity_rules?: {
				/** Indicates whether chat inactivity reminder is enabled */
				remainder_enabled?: boolean | null;
				/** List of inactivity rules */
				rules?: Array<{
					/** Number of minutes of inactivity before the action triggers */
					delay_mins?: number | null;
					/** Message sent before closing the chat */
					message?: {
						/** Default message content */
						default?: Array<{
							/** Text content of the message */
							text?: string | null;
						}> | null;
					} | null;
					/** Action to perform when inactivity threshold is reached */
					action?: string | null;
				}> | null;
			} | null;
			/** Details of the Telegram bot associated with the IM channel */
			bot_details?: {
				/** Username of the Telegram bot */
				botusername?: string | null;
				/** Authentication token of the Telegram bot */
				bot_token?: string | null;
				/** Unique identifier of the Telegram bot */
				botid?: string | null;
			} | null;
			/** List of components enabled for this Telegram IM channel */
			components?: Array<string> | null;
			/** Indicates whether the Telegram IM channel is enabled */
			enabled?: boolean | null;
			/** Timestamp indicating when the channel was created */
			created_time?: string | null;
		} | null;
	};
	'telegram.createChannelConfiguration': {
		/** API endpoint URL for the Telegram channel resource */
		url?: string | null;
		/** Type of object returned in the response */
		object?: string | null;
		/** Container object holding the Telegram channel details */
		data?: {
			/** Timestamp indicating when the channel was last modified */
			modified_time?: string | null;
			/** Time in seconds after which a missed chat is automatically closed */
			missed_chat_closure_time?: string | null;
			/** Details of the app to which this channel belongs */
			app?: {
				/** Name of the app */
				name?: string | null;
				/** Unique identifier of the app */
				id?: string | null;
			} | null;
			/** Details of the user who created the channel */
			creator?: {
				/** Name of the creator */
				name?: string | null;
				/** Unique identifier of the creator */
				id?: string | null;
			} | null;
			/** Details of the user who last modified the channel */
			modifier?: {
				/** Name of the modifier */
				name?: string | null;
				/** Unique identifier of the modifier */
				id?: string | null;
			} | null;
			/** Details of the Telegram bot associated with the channel */
			bot_details?: {
				/** Username of the Telegram bot */
				botusername?: string | null;
				/** Authentication token of the Telegram bot */
				bot_token?: string | null;
				/** Unique identifier of the Telegram bot */
				botid?: string | null;
			} | null;
			/** List of components enabled for this Telegram channel */
			components?: Array<string> | null;
			/** Indicates whether the Telegram channel is enabled */
			enabled?: boolean | null;
			/** Timestamp indicating when the channel was created */
			created_time?: string | null;
		} | null;
	};
	'telegram.getChannelConfiguration': {
		/** API endpoint URL for the Telegram channel resource */
		url?: string | null;
		/** Type of object returned in the response */
		object?: string | null;
		/** Container object holding the Telegram channel configuration */
		data?: {
			/** Timestamp indicating when the channel was last modified */
			modified_time?: string | null;
			/** Time in seconds after which a missed chat is automatically closed */
			missed_chat_closure_time?: string | null;
			/** Details of the app to which this channel belongs */
			app?: {
				/** Name of the app */
				name?: string | null;
				/** Unique identifier of the app */
				id?: string | null;
			} | null;
			/** Details of the user who created the channel */
			creator?: {
				/** Name of the creator */
				name?: string | null;
				/** Unique identifier of the creator */
				id?: string | null;
			} | null;
			/** Details of the user who last modified the channel */
			modifier?: {
				/** Name of the modifier */
				name?: string | null;
				/** Unique identifier of the modifier */
				id?: string | null;
			} | null;
			/** Configuration for auto-ending idle chats */
			chat_inactivity_rules?: {
				/** Indicates whether chat inactivity reminder is enabled */
				remainder_enabled?: boolean | null;
				/** List of inactivity rules */
				rules?: Array<{
					/** Number of minutes of inactivity before the action triggers */
					delay_mins?: number | null;
					/** Message sent before closing the chat */
					message?: {
						/** Default message content */
						default?: Array<{
							/** Text content of the message */
							text?: string | null;
						}> | null;
					} | null;
					/** Action to perform when inactivity threshold is reached */
					action?: string | null;
				}> | null;
			} | null;
			/** Details of the Telegram bot associated with the channel */
			bot_details?: {
				/** Username of the Telegram bot */
				botusername?: string | null;
				/** Authentication token of the Telegram bot */
				bot_token?: string | null;
				/** Unique identifier of the Telegram bot */
				botid?: string | null;
			} | null;
			/** List of components enabled for this Telegram channel */
			components?: Array<string> | null;
			/** Indicates whether the Telegram channel is enabled */
			enabled?: boolean | null;
			/** Timestamp indicating when the channel was created */
			created_time?: string | null;
		} | null;
	};
	'telegram.updateChannelConfiguration': {
		/** API endpoint URL for the Telegram channel resource */
		url?: string | null;
		/** Type of object returned in the response */
		object?: string | null;
		/** Container object holding the updated Telegram channel details */
		data?: {
			/** Timestamp indicating when the channel was last modified */
			modified_time?: string | null;
			/** Time in seconds after which a missed chat is automatically closed */
			missed_chat_closure_time?: string | null;
			/** Details of the app to which this channel belongs */
			app?: {
				/** Name of the app */
				name?: string | null;
				/** Unique identifier of the app */
				id?: string | null;
			} | null;
			/** Details of the user who created the channel */
			creator?: {
				/** Name of the creator */
				name?: string | null;
				/** Unique identifier of the creator */
				id?: string | null;
			} | null;
			/** Details of the user who last modified the channel */
			modifier?: {
				/** Name of the modifier */
				name?: string | null;
				/** Unique identifier of the modifier */
				id?: string | null;
			} | null;
			/** Configuration for auto-ending idle chats */
			chat_inactivity_rules?: {
				/** Indicates whether chat inactivity reminder is enabled */
				remainder_enabled?: boolean | null;
				/** List of inactivity rules */
				rules?: Array<{
					/** Number of minutes of inactivity before the action triggers */
					delay_mins?: number | null;
					/** Message sent before closing the chat */
					message?: {
						/** Default message content */
						default?: Array<{
							/** Text content of the message */
							text?: string | null;
						}> | null;
					} | null;
					/** Action to perform when inactivity threshold is reached */
					action?: string | null;
				}> | null;
			} | null;
			/** Details of the Telegram bot associated with the channel */
			bot_details?: {
				/** Username of the Telegram bot */
				botusername?: string | null;
				/** Authentication token of the Telegram bot */
				bot_token?: string | null;
				/** Unique identifier of the Telegram bot */
				botid?: string | null;
			} | null;
			/** List of components enabled for this Telegram channel */
			components?: Array<string> | null;
			/** Indicates whether the Telegram channel is enabled */
			enabled?: boolean | null;
			/** Timestamp indicating when the channel was created */
			created_time?: string | null;
		} | null;
	};
	'tracking.addDoNotTrackComment': {
		/** API endpoint URL */
		url?: string | null;
		/** Response object type */
		object?: string | null;
		/** Response data */
		data?: {
			/** Operator who created the comment */
			createdBy?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Timestamp when the comment was created (epoch ms) */
			createdTime?: string | null;
			/** Timestamp when the comment was last modified (epoch ms) */
			modifiedTime?: string | null;
			/** ID of the parent entry */
			parentID?: string | null;
			/** Operator who last modified the comment */
			modifiedBy?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Comment text content */
			comment?: string | null;
			/** Unique identifier of the entry */
			id?: string | null;
		} | null;
	};
	'tracking.addDoNotTrackIp': {
		/** API endpoint URL */
		url?: string | null;
		/** Response object type */
		object?: string | null;
		/** Response data */
		data?: {
			/** Timestamp when the record was created (epoch ms) */
			created_time?: string | null;
			/** Operator who created the entry */
			creator?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Timestamp when last modified (epoch ms) */
			modified_time?: string | null;
			/** Number of comments */
			comments_count?: number | null;
			/** Whether the IP was auto-picked */
			auto_Picked?: boolean | null;
			/** Operator who last modified the record */
			modifier?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Start IP of the range */
			start_ip?: string | null;
			/** Unique identifier of the entry */
			id?: string | null;
			/** End IP of the range */
			end_ip?: string | null;
			/** Current status */
			status?: string | null;
			/** IP address or range */
			ip?: string | null;
		} | null;
	};
	'tracking.getDoNotTrackActivities': {
		/** API endpoint URL */
		url?: string | null;
		/** Response object type */
		object?: string | null;
		/** Response data */
		data?: {
			/** Whether more activities are available */
			has_more?: boolean | null;
			/** Total number of activities */
			total_activities?: number | null;
			/** List of activity entries */
			activities?: Array<{
				type?: string | null;
				info?: {
					event_info?: {
						id?: string | null;
						comment?: string | null;
					} | null;
					event_by?: {
						email?: string | null;
						display_name?: string | null;
						type?: string | null;
						image_url?: string | null;
						id?: string | null;
					} | null;
				} | null;
				time?: string | null;
				id?: string | null;
			}> | null;
		} | null;
	};
	'tracking.getDoNotTrackComment': {
		/** API endpoint URL */
		url?: string | null;
		/** Response object type */
		object?: string | null;
		/** Response data */
		data?: {
			/** Operator who created the comment */
			createdBy?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Timestamp when the comment was created (epoch ms) */
			createdTime?: string | null;
			/** Timestamp when the comment was last modified (epoch ms) */
			modifiedTime?: string | null;
			/** ID of the parent entry */
			parentID?: string | null;
			/** Operator who last modified the comment */
			modifiedBy?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Comment text content */
			comment?: string | null;
			/** Unique identifier of the entry */
			id?: string | null;
		} | null;
	};
	'tracking.getDoNotTrackIp': {
		/** API endpoint URL */
		url?: string | null;
		/** Response object type */
		object?: string | null;
		/** Response data */
		data?: {
			/** Timestamp when the record was created (epoch ms) */
			created_time?: string | null;
			/** Operator who created the entry */
			creator?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Timestamp when last modified (epoch ms) */
			modified_time?: string | null;
			/** Number of comments */
			comments_count?: number | null;
			/** IP address or range */
			ip?: string | null;
			/** Whether the IP was auto-picked */
			auto_Picked?: boolean | null;
			/** Operator who last modified the record */
			modifier?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Unique identifier of the entry */
			id?: string | null;
			/** Current status */
			status?: string | null;
		} | null;
	};
	'tracking.updateDoNotTrackComment': {
		/** API endpoint URL */
		url?: string | null;
		/** Response object type */
		object?: string | null;
		/** Response data */
		data?: {
			/** Version history of the comment */
			versions?: Array<{
				time?: string | null;
				comment?: string | null;
			}> | null;
			/** Operator who created the comment */
			createdBy?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Timestamp when the comment was created (epoch ms) */
			createdTime?: string | null;
			/** Timestamp when the comment was last modified (epoch ms) */
			modifiedTime?: string | null;
			/** ID of the parent entry */
			parentID?: string | null;
			/** Operator who last modified the comment */
			modifiedBy?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Comment text content */
			comment?: string | null;
			/** Unique identifier of the entry */
			id?: string | null;
		} | null;
	};
	'tracking.updateDoNotTrackStatus': {
		/** API endpoint URL */
		url?: string | null;
		/** Response object type */
		object?: string | null;
		/** Response data */
		data?: {
			/** Timestamp when the record was created (epoch ms) */
			created_time?: string | null;
			/** Operator who created the entry */
			creator?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Timestamp when last modified (epoch ms) */
			modified_time?: string | null;
			/** Number of comments */
			comments_count?: number | null;
			/** IP address or range */
			ip?: string | null;
			/** Whether the IP was auto-picked */
			auto_Picked?: boolean | null;
			/** Operator who last modified the record */
			modifier?: {
				/** Email address of the operator */
				email?: string | null;
				/** Display name of the operator */
				display_name?: string | null;
				/** Type of user (e.g., operator, bot) */
				type?: string | null;
				/** Profile image URL of the operator */
				image_url?: string | null;
				/** Unique identifier of the operator */
				id?: string | null;
			} | null;
			/** Unique identifier of the entry */
			id?: string | null;
			/** Current status */
			status?: string | null;
		} | null;
	};
	'trackingPresets.createTrackingPreset': {
		/** Definition of url. Type: string. */
		url?: string | null;
		/** Definition of object. Type: string. */
		object?: string | null;
		/** Definition of data. Includes 7 properties. */
		data?: {
			/** Definition of data. Type: string. */
			description?: string | null;
			/** Definition of data. Type: boolean. */
			enabled?: boolean | null;
			/** Definition of data. Type: string. */
			name?: string | null;
			/** Definition of data. Type: boolean. */
			applied?: boolean | null;
			/** Definition of data. Includes 4 properties. */
			rule?: {
				/** Definition of data. Contains object items. */
				ring_three?: Array<{
					/** Definition of data. Contains object items. */
					or_criteria?: Array<{
						/** Definition of data. Type: string. */
						comparator?: string | null;
						/** Definition of data. Contains string items. */
						values?: Array<string> | null;
						/** Definition of data. Type: string. */
						field_name?: string | null;
					}> | null;
				}> | null;
				/** Definition of data. Contains object items. */
				ring_two?: Array<{
					/** Definition of data. Contains object items. */
					or_criteria?: Array<{
						/** Definition of data. Type: string. */
						comparator?: string | null;
						/** Definition of data. Contains string items. */
						values?: Array<string> | null;
						/** Definition of data. Type: string. */
						field_name?: string | null;
					}> | null;
				}> | null;
				/** Definition of data. Contains object items. */
				ring_four?: Array<{
					/** Definition of data. Contains object items. */
					or_criteria?: Array<{
						/** Definition of data. Type: string. */
						comparator?: string | null;
						/** Definition of data. Contains string items. */
						values?: Array<string> | null;
						/** Definition of data. Type: string. */
						field_name?: string | null;
					}> | null;
				}> | null;
				/** Definition of data. Contains object items. */
				ring_one?: Array<{
					/** Definition of data. Contains object items. */
					or_criteria?: Array<{
						/** Definition of data. Type: string. */
						comparator?: string | null;
						/** Definition of data. Contains string items. */
						values?: Array<string> | null;
						/** Definition of data. Type: string. */
						field_name?: string | null;
					}> | null;
				}> | null;
			} | null;
			/** Definition of data. Type: string. */
			modified_time?: string | null;
			/** Definition of data. Type: string. */
			id?: string | null;
		} | null;
	};
	'trackingPresets.getTrackingPreset': {
		/** Definition of url. Type: string. */
		url?: string | null;
		/** Definition of object. Type: string. */
		object?: string | null;
		/** Definition of data. Contains object items. */
		data?: Array<{
			/** Definition of data. Type: string. */
			description?: string | null;
			/** Definition of data. Type: boolean. */
			enabled?: boolean | null;
			/** Definition of data. Type: string. */
			name?: string | null;
			/** Definition of data. Type: boolean. */
			applied?: boolean | null;
			/** Definition of data. Includes 4 properties. */
			rule?: {
				/** Definition of data. Contains object items. */
				ring_three?: Array<{
					/** Definition of data. Contains object items. */
					or_criteria?: Array<{
						/** Definition of data. Type: string. */
						comparator?: string | null;
						/** Definition of data. Contains string items. */
						values?: Array<string> | null;
						/** Definition of data. Type: string. */
						field_name?: string | null;
					}> | null;
				}> | null;
				/** Definition of data. Contains object items. */
				ring_two?: Array<{
					/** Definition of data. Contains object items. */
					or_criteria?: Array<{
						/** Definition of data. Type: string. */
						comparator?: string | null;
						/** Definition of data. Contains string items. */
						values?: Array<string> | null;
						/** Definition of data. Type: string. */
						field_name?: string | null;
					}> | null;
				}> | null;
				/** Definition of data. Contains object items. */
				ring_four?: Array<{
					/** Definition of data. Contains object items. */
					or_criteria?: Array<{
						/** Definition of data. Type: string. */
						comparator?: string | null;
						/** Definition of data. Contains string items. */
						values?: Array<string> | null;
						/** Definition of data. Type: string. */
						field_name?: string | null;
					}> | null;
				}> | null;
				/** Definition of data. Contains object items. */
				ring_one?: Array<{
					/** Definition of data. Contains object items. */
					or_criteria?: Array<{
						/** Definition of data. Type: string. */
						comparator?: string | null;
						/** Definition of data. Contains string items. */
						values?: Array<string> | null;
						/** Definition of data. Type: string. */
						field_name?: string | null;
					}> | null;
				}> | null;
			} | null;
			/** Definition of data. Type: string. */
			modified_time?: string | null;
			/** Definition of data. Type: boolean. */
			system_generated?: boolean | null;
			/** Definition of data. Type: string. */
			id?: string | null;
		}> | null;
	};
	'trackingPresets.trackingPreset.delete': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'trackingPresets.updateTrackingPreset': {
		/** Definition of url. Type: string. */
		url?: string | null;
		/** Definition of object. Type: string. */
		object?: string | null;
		/** Definition of data. Includes 7 properties. */
		data?: {
			/** Definition of data. Type: string. */
			description?: string | null;
			/** Definition of data. Type: boolean. */
			enabled?: boolean | null;
			/** Definition of data. Type: string. */
			name?: string | null;
			/** Definition of data. Type: boolean. */
			applied?: boolean | null;
			/** Definition of data. Includes 4 properties. */
			rule?: {
				/** Definition of data. Contains object items. */
				ring_three?: Array<{
					/** Definition of data. Contains object items. */
					or_criteria?: Array<{
						/** Definition of data. Type: string. */
						comparator?: string | null;
						/** Definition of data. Contains string items. */
						values?: Array<string> | null;
						/** Definition of data. Type: string. */
						field_name?: string | null;
						/** Definition of data. Type: string. */
						integ_name?: string | null;
					}> | null;
				}> | null;
				/** Definition of data. Contains object items. */
				ring_two?: Array<{
					/** Definition of data. Contains object items. */
					or_criteria?: Array<{
						/** Definition of data. Type: string. */
						comparator?: string | null;
						/** Definition of data. Contains string items. */
						values?: Array<string> | null;
						/** Definition of data. Type: string. */
						sub_field?: string | null;
						/** Definition of data. Type: string. */
						field_name?: string | null;
						/** Definition of data. Type: string. */
						integ_name?: string | null;
					}> | null;
				}> | null;
				/** Definition of data. Contains object items. */
				ring_four?: Array<{
					/** Definition of data. Contains object items. */
					or_criteria?: Array<{
						/** Definition of data. Type: string. */
						comparator?: string | null;
						/** Definition of data. Contains string items. */
						values?: Array<string> | null;
						/** Definition of data. Type: string. */
						field_name?: string | null;
						/** Definition of data. Type: string. */
						integ_name?: string | null;
					}> | null;
				}> | null;
				/** Definition of data. Contains object items. */
				ring_one?: Array<{
					/** Definition of data. Contains object items. */
					or_criteria?: Array<{
						/** Definition of data. Type: string. */
						comparator?: string | null;
						/** Definition of data. Contains string items. */
						values?: Array<string> | null;
						/** Definition of data. Type: string. */
						sub_field?: string | null;
						/** Definition of data. Type: string. */
						field_name?: string | null;
						/** Definition of data. Type: string. */
						integ_name?: string | null;
					}> | null;
				}> | null;
			} | null;
			/** Definition of data. Type: string. */
			modified_time?: string | null;
			/** Definition of data. Type: string. */
			id?: string | null;
		} | null;
	};
	'triggers.createRules': {
		/** Relative API URL of the created trigger rule resource. */
		url?: string | null;
		/** Resource object type. */
		object?: string | null;
		/** Created trigger rule details. */
		data?: {
			/** Event configuration that determines when a trigger rule is evaluated. */
			event?: {
				/** Type identifier. */
				type?: string | null;
			} | null;
			/** Timestamp (epoch milliseconds) when the trigger rule was last modified. */
			modified_time?: string | null;
			/** Top-level AND criteria groups. All groups must evaluate to true for the trigger rule to match. */
			and_criteria?: Array<{
				/** List of OR conditions. At least one condition in this group must match. */
				or_criteria?: Array<{
					/** Comparison operator (e.g., contains, is_equal_to, greater_than, between, not_contains). */
					comparator?: string | null;
					/** Values used by the comparator for evaluation. */
					values?: Array<string> | null;
					/** Name of the visitor or page attribute to evaluate (e.g., current_page_url, country, leadscore). */
					field_name?: string | null;
				}> | null;
			}> | null;
			/** Unique resource identifier. */
			id?: string | null;
			/** Associated embed/app details. */
			app?: {
				/** Display name. */
				name?: string | null;
				/** Unique resource identifier. */
				id?: string | null;
			} | null;
			/** User who created this trigger rule. */
			creator?: {
				/** Unique resource identifier. */
				id?: string | null;
			} | null;
			/** Action configuration executed when the trigger rule criteria are satisfied. */
			action?: {
				/** Delay in seconds before executing the action after a criteria match. */
				delay?: string | null;
				/** Type identifier. */
				type?: string | null;
				/** Action-specific parameters. */
				params?: {
					/** Action content value, such as the invite message text. */
					value?: string | null;
					/** Display name shown as the sender of the chat invite or message. */
					sender_name?: string | null;
				} | null;
			} | null;
			/** Trigger rule execution statistics. */
			stats?: {
				/** Timestamp (epoch milliseconds) of the last trigger execution, or -1 if never triggered. */
				last_triggered_time?: string | null;
				/** Number of times the trigger action failed to execute. */
				failed_count?: string | null;
				/** Number of times the triggered message was seen by visitors. */
				seen_count?: string | null;
				/** Number of times visitors replied to the triggered message. */
				replied_count?: string | null;
				/** Total number of times this trigger rule has been executed. */
				triggered_count?: string | null;
			} | null;
			/** Display order position of the trigger rule in the list. */
			position?: number | null;
			/** Whether the trigger rule is currently active. */
			enabled?: boolean | null;
			/** Human-readable name of the trigger rule. */
			title?: string | null;
			/** Timestamp (epoch milliseconds) when the trigger rule was created. */
			created_time?: string | null;
		} | null;
	};
	'triggers.getRule': {
		/** Relative API URL of the requested trigger rule resource. */
		url?: string | null;
		/** Resource object type. */
		object?: string | null;
		/** Trigger rule details. */
		data?: {
			/** Event configuration that determines when a trigger rule is evaluated. */
			event?: {
				/** Type identifier. */
				type?: string | null;
			} | null;
			/** Timestamp (epoch milliseconds) when the trigger rule was last modified. */
			modified_time?: string | null;
			/** Top-level AND criteria groups. All groups must evaluate to true for the trigger rule to match. */
			and_criteria?: Array<{
				/** List of OR conditions. At least one condition in this group must match. */
				or_criteria?: Array<{
					/** Comparison operator (e.g., contains, is_equal_to, greater_than, between, not_contains). */
					comparator?: string | null;
					/** Values used by the comparator for evaluation. */
					values?: Array<string> | null;
					/** Name of the visitor or page attribute to evaluate (e.g., current_page_url, country, leadscore). */
					field_name?: string | null;
				}> | null;
			}> | null;
			/** Unique resource identifier. */
			id?: string | null;
			/** Associated embed/app details. */
			app?: {
				/** Display name. */
				name?: string | null;
				/** Unique resource identifier. */
				id?: string | null;
			} | null;
			/** User who created this trigger rule. */
			creator?: {
				/** Unique resource identifier. */
				id?: string | null;
			} | null;
			/** Action configuration executed when the trigger rule criteria are satisfied. */
			action?: {
				/** Delay in seconds before executing the action after a criteria match. */
				delay?: string | null;
				/** Type identifier. */
				type?: string | null;
				/** Action-specific parameters. */
				params?: {
					/** Action content value, such as the invite message text. */
					value?: string | null;
					/** Display name shown as the sender of the chat invite or message. */
					sender_name?: string | null;
				} | null;
			} | null;
			/** Trigger rule execution statistics. */
			stats?: {
				/** Timestamp (epoch milliseconds) of the last trigger execution, or -1 if never triggered. */
				last_triggered_time?: string | null;
				/** Number of times the trigger action failed to execute. */
				failed_count?: string | null;
				/** Number of times the triggered message was seen by visitors. */
				seen_count?: string | null;
				/** Number of times visitors replied to the triggered message. */
				replied_count?: string | null;
				/** Total number of times this trigger rule has been executed. */
				triggered_count?: string | null;
			} | null;
			/** Display order position of the trigger rule in the list. */
			position?: number | null;
			/** Whether the trigger rule is currently active. */
			enabled?: boolean | null;
			/** Human-readable name of the trigger rule. */
			title?: string | null;
			/** Timestamp (epoch milliseconds) when the trigger rule was created. */
			created_time?: string | null;
		} | null;
	};
	'triggers.getRules': {
		/** Relative API URL for the trigger rules collection. */
		url?: string | null;
		/** Resource object type. */
		object?: string | null;
		/** List payload containing trigger rules. */
		data?: {
			/** Array of trigger rule objects. */
			rule_list?: Array<{
				/** Event configuration that determines when a trigger rule is evaluated. */
				event?: {
					/** Type identifier. */
					type?: string | null;
				} | null;
				/** Timestamp (epoch milliseconds) when the trigger rule was last modified. */
				modified_time?: string | null;
				/** Top-level AND criteria groups. All groups must evaluate to true for the trigger rule to match. */
				and_criteria?: Array<{
					/** List of OR conditions. At least one condition in this group must match. */
					or_criteria?: Array<{
						/** Comparison operator (e.g., contains, is_equal_to, greater_than, between, not_contains). */
						comparator?: string | null;
						/** Values used by the comparator for evaluation. */
						values?: Array<string> | null;
						/** Name of the visitor or page attribute to evaluate (e.g., current_page_url, country, leadscore). */
						field_name?: string | null;
					}> | null;
				}> | null;
				/** Unique resource identifier. */
				id?: string | null;
				/** Associated embed/app details. */
				app?: {
					/** Display name. */
					name?: string | null;
					/** Unique resource identifier. */
					id?: string | null;
				} | null;
				/** User who created this trigger rule. */
				creator?: {
					/** Unique resource identifier. */
					id?: string | null;
				} | null;
				/** Action configuration executed when the trigger rule criteria are satisfied. */
				action?: {
					/** Delay in seconds before executing the action after a criteria match. */
					delay?: string | null;
					/** Type identifier. */
					type?: string | null;
					/** Action-specific parameters. */
					params?: {
						/** Action content value, such as the invite message text. */
						value?: string | null;
						/** Display name shown as the sender of the chat invite or message. */
						sender_name?: string | null;
					} | null;
				} | null;
				/** Trigger rule execution statistics. */
				stats?: {
					/** Timestamp (epoch milliseconds) of the last trigger execution, or -1 if never triggered. */
					last_triggered_time?: string | null;
					/** Number of times the trigger action failed to execute. */
					failed_count?: string | null;
					/** Number of times the triggered message was seen by visitors. */
					seen_count?: string | null;
					/** Number of times visitors replied to the triggered message. */
					replied_count?: string | null;
					/** Total number of times this trigger rule has been executed. */
					triggered_count?: string | null;
				} | null;
				/** Display order position of the trigger rule in the list. */
				position?: number | null;
				/** Whether the trigger rule is currently active. */
				enabled?: boolean | null;
				/** Human-readable name of the trigger rule. */
				title?: string | null;
				/** Timestamp (epoch milliseconds) when the trigger rule was created. */
				created_time?: string | null;
			}> | null;
		} | null;
	};
	'triggers.rule.delete': {
		/** ZohoSalesIQ accepted the call; it answered with no body. */
		success: true;
	};
	'triggers.updateRule': {
		/** Relative API URL of the updated trigger rule resource. */
		url?: string | null;
		/** Resource object type. */
		object?: string | null;
		/** Updated trigger rule details. */
		data?: {
			/** Event configuration that determines when a trigger rule is evaluated. */
			event?: {
				/** Type identifier. */
				type?: string | null;
			} | null;
			/** Timestamp (epoch milliseconds) when the trigger rule was last modified. */
			modified_time?: string | null;
			/** Top-level AND criteria groups. All groups must evaluate to true for the trigger rule to match. */
			and_criteria?: Array<{
				/** List of OR conditions. At least one condition in this group must match. */
				or_criteria?: Array<{
					/** Comparison operator (e.g., contains, is_equal_to, greater_than, between, not_contains). */
					comparator?: string | null;
					/** Values used by the comparator for evaluation. */
					values?: Array<string> | null;
					/** Sub-field name for nested fields such as CRM module attributes. */
					sub_field?: string | null;
					/** Name of the visitor or page attribute to evaluate (e.g., current_page_url, country, leadscore). */
					field_name?: string | null;
					/** Integration identifier when the field belongs to an external system (e.g., zohocrm). */
					integ_name?: string | null;
				}> | null;
			}> | null;
			/** Unique resource identifier. */
			id?: string | null;
			/** Associated embed/app details. */
			app?: {
				/** Display name. */
				name?: string | null;
				/** Unique resource identifier. */
				id?: string | null;
			} | null;
			/** User who created this trigger rule. */
			creator?: {
				/** Unique resource identifier. */
				id?: string | null;
			} | null;
			/** Action configuration executed when the trigger rule criteria are satisfied. */
			action?: {
				/** Delay in seconds before executing the action after a criteria match. */
				delay?: string | null;
				/** Type identifier. */
				type?: string | null;
				/** Action-specific parameters. */
				params?: {
					/** Action content value, such as the invite message text. */
					value?: string | null;
					/** Display name shown as the sender of the chat invite or message. */
					sender_name?: string | null;
				} | null;
			} | null;
			/** Trigger rule execution statistics. */
			stats?: {
				/** Timestamp (epoch milliseconds) of the last trigger execution, or -1 if never triggered. */
				last_triggered_time?: string | null;
				/** Number of times the trigger action failed to execute. */
				failed_count?: string | null;
				/** Number of times the triggered message was seen by visitors. */
				seen_count?: string | null;
				/** Number of times visitors replied to the triggered message. */
				replied_count?: string | null;
				/** Total number of times this trigger rule has been executed. */
				triggered_count?: string | null;
			} | null;
			/** Display order position of the trigger rule in the list. */
			position?: number | null;
			/** Whether the trigger rule is currently active. */
			enabled?: boolean | null;
			/** Human-readable name of the trigger rule. */
			title?: string | null;
			/** Timestamp (epoch milliseconds) when the trigger rule was created. */
			created_time?: string | null;
		} | null;
	};
	'users.createView': ZohoSalesIQUsersViewResponse200;
	'users.get': ZohoSalesIQUsersGetUsersByIDResponse200;
	'users.update': ZohoSalesIQUsersUpdateUserByIDResponse200;
	'users.updateViews': ZohoSalesIQUsersViewResponse200;
	'weChat.connectAccountToApp': {
		/** API endpoint URL for the WeChat channel apps resource */
		url?: string | null;
		/** Type of object returned in the response */
		object?: string | null;
		/** Container object holding the WeChat channel details after connection */
		data?: {
			/** Timestamp indicating when the channel was last modified */
			modified_time?: string | null;
			/** Time in seconds after which a missed chat is automatically closed */
			missed_chat_closure_time?: string | null;
			/** WeChat Official Account connection details */
			channel_details?: {
				/** Webhook URL to configure in the WeChat Official Account */
				webhook_url?: string | null;
				/** WeChat Official Account App ID */
				app_id?: string | null;
				/** WeChat service AES encryption key */
				key?: string | null;
				/** WeChat service token for verification */
				token?: string | null;
				/** Original ID of the WeChat Official Account */
				original_id?: string | null;
				/** WeChat Official Account App Secret */
				app_secret?: string | null;
			} | null;
			/** Details of the app to which this channel belongs */
			app?: {
				/** Name of the app */
				name?: string | null;
				/** Unique identifier of the app */
				id?: string | null;
			} | null;
			/** Details of the user who created the channel */
			creator?: {
				/** Name of the creator */
				name?: string | null;
				/** Unique identifier of the creator */
				id?: string | null;
			} | null;
			/** Details of the user who last modified the channel */
			modifier?: {
				/** Name of the modifier */
				name?: string | null;
				/** Unique identifier of the modifier */
				id?: string | null;
			} | null;
			/** Configuration for auto-ending idle chats */
			chat_inactivity_rules?: {
				/** Indicates whether chat inactivity reminder is enabled */
				remainder_enabled?: boolean | null;
				/** List of inactivity rules */
				rules?: Array<{
					/** Number of minutes of inactivity before the action triggers */
					delay_mins?: number | null;
					/** Message sent before closing the chat */
					message?: {
						/** Default message content */
						default?: Array<{
							/** Text content of the message */
							text?: string | null;
						}> | null;
					} | null;
					/** Action to perform when inactivity threshold is reached */
					action?: string | null;
				}> | null;
			} | null;
			/** List of SalesIQ server IP addresses to configure in WeChat IP allowlist */
			ip_address?: Array<string> | null;
			/** List of components enabled for this WeChat channel */
			components?: Array<string> | null;
			/** Indicates whether the WeChat channel is enabled */
			enabled?: boolean | null;
			/** Timestamp indicating when the channel was created */
			created_time?: string | null;
		} | null;
	};
	'weChat.createChannelConfiguration': {
		/** API endpoint URL for the WeChat channel resource */
		url?: string | null;
		/** Type of object returned in the response */
		object?: string | null;
		/** Container object holding the WeChat channel details */
		data?: {
			/** Timestamp indicating when the channel was last modified */
			modified_time?: string | null;
			/** Time in seconds after which a missed chat is automatically closed */
			missed_chat_closure_time?: string | null;
			/** Details of the app to which this channel belongs */
			app?: {
				/** Name of the app */
				name?: string | null;
				/** Unique identifier of the app */
				id?: string | null;
			} | null;
			/** Details of the user who created the channel */
			creator?: {
				/** Name of the creator */
				name?: string | null;
				/** Unique identifier of the creator */
				id?: string | null;
			} | null;
			/** Details of the user who last modified the channel */
			modifier?: {
				/** Name of the modifier */
				name?: string | null;
				/** Unique identifier of the modifier */
				id?: string | null;
			} | null;
			/** List of SalesIQ server IP addresses to configure in WeChat IP allowlist */
			ip_address?: Array<string> | null;
			/** List of components enabled for this WeChat channel */
			components?: Array<string> | null;
			/** Indicates whether the WeChat channel is enabled */
			enabled?: boolean | null;
			/** Timestamp indicating when the channel was created */
			created_time?: string | null;
		} | null;
	};
	'weChat.getChannelConfiguration': {
		/** API endpoint URL for the WeChat channel resource */
		url?: string | null;
		/** Type of object returned in the response */
		object?: string | null;
		/** Container object holding the WeChat channel configuration */
		data?: {
			/** Timestamp indicating when the channel was last modified */
			modified_time?: string | null;
			/** List of department IDs associated with this WeChat channel */
			associated_departments?: Array<string> | null;
			/** Time in seconds after which a missed chat is automatically closed */
			missed_chat_closure_time?: string | null;
			/** WeChat Official Account connection details */
			channel_details?: {
				/** Webhook URL to configure in the WeChat Official Account */
				webhook_url?: string | null;
				/** WeChat Official Account App ID */
				app_id?: string | null;
				/** WeChat service AES encryption key */
				key?: string | null;
				/** WeChat service token for verification */
				token?: string | null;
				/** Original ID of the WeChat Official Account */
				original_id?: string | null;
				/** WeChat Official Account App Secret */
				app_secret?: string | null;
			} | null;
			/** Details of the app to which this channel belongs */
			app?: {
				/** Name of the app */
				name?: string | null;
				/** Unique identifier of the app */
				id?: string | null;
			} | null;
			/** Details of the user who created the channel */
			creator?: {
				/** Name of the creator */
				name?: string | null;
				/** Unique identifier of the creator */
				id?: string | null;
			} | null;
			/** Details of the user who last modified the channel */
			modifier?: {
				/** Name of the modifier */
				name?: string | null;
				/** Unique identifier of the modifier */
				id?: string | null;
			} | null;
			/** Configuration for auto-ending idle chats */
			chat_inactivity_rules?: {
				/** Indicates whether chat inactivity reminder is enabled */
				remainder_enabled?: boolean | null;
				/** List of inactivity rules */
				rules?: Array<{
					/** Number of minutes of inactivity before the action triggers */
					delay_mins?: number | null;
					/** Message sent before closing the chat */
					message?: {
						/** Default message content */
						default?: Array<{
							/** Text content of the message */
							text?: string | null;
						}> | null;
					} | null;
					/** Action to perform when inactivity threshold is reached */
					action?: string | null;
				}> | null;
			} | null;
			/** List of SalesIQ server IP addresses to configure in WeChat IP allowlist */
			ip_address?: Array<string> | null;
			/** List of components enabled for this WeChat channel */
			components?: Array<string> | null;
			/** Indicates whether the WeChat channel is enabled */
			enabled?: boolean | null;
			/** Timestamp indicating when the channel was created */
			created_time?: string | null;
		} | null;
	};
	'weChat.getServerIpAddresses': {
		/** API endpoint URL for the WeChat IP address resource */
		url?: string | null;
		/** Type of object returned in the response */
		object?: string | null;
		/** Container object holding the IP address list */
		data?: {
			/** List of SalesIQ server IP addresses to configure in WeChat Official Account IP allowlist */
			ip_address?: Array<string> | null;
		} | null;
	};
	'weChat.updateChannelConfiguration': {
		/** API endpoint URL for the WeChat channel resource */
		url?: string | null;
		/** Type of object returned in the response */
		object?: string | null;
		/** Container object holding the updated WeChat channel details */
		data?: {
			/** Timestamp indicating when the channel was last modified */
			modified_time?: string | null;
			/** List of department IDs associated with this WeChat channel */
			associated_departments?: Array<string> | null;
			/** Time in seconds after which a missed chat is automatically closed */
			missed_chat_closure_time?: string | null;
			/** WeChat Official Account connection details */
			channel_details?: {
				/** Webhook URL to configure in the WeChat Official Account */
				webhook_url?: string | null;
				/** WeChat Official Account App ID */
				app_id?: string | null;
				/** WeChat service AES encryption key */
				key?: string | null;
				/** WeChat service token for verification */
				token?: string | null;
				/** Original ID of the WeChat Official Account */
				original_id?: string | null;
				/** WeChat Official Account App Secret */
				app_secret?: string | null;
			} | null;
			/** Details of the app to which this channel belongs */
			app?: {
				/** Name of the app */
				name?: string | null;
				/** Unique identifier of the app */
				id?: string | null;
			} | null;
			/** Details of the user who created the channel */
			creator?: {
				/** Name of the creator */
				name?: string | null;
				/** Unique identifier of the creator */
				id?: string | null;
			} | null;
			/** Details of the user who last modified the channel */
			modifier?: {
				/** Name of the modifier */
				name?: string | null;
				/** Unique identifier of the modifier */
				id?: string | null;
			} | null;
			/** Configuration for auto-ending idle chats */
			chat_inactivity_rules?: {
				/** Indicates whether chat inactivity reminder is enabled */
				remainder_enabled?: boolean | null;
				/** List of inactivity rules */
				rules?: Array<{
					/** Number of minutes of inactivity before the action triggers */
					delay_mins?: number | null;
					/** Message sent before closing the chat */
					message?: {
						/** Default message content */
						default?: Array<{
							/** Text content of the message */
							text?: string | null;
						}> | null;
					} | null;
					/** Action to perform when inactivity threshold is reached */
					action?: string | null;
				}> | null;
			} | null;
			/** List of SalesIQ server IP addresses to configure in WeChat IP allowlist */
			ip_address?: Array<string> | null;
			/** List of components enabled for this WeChat channel */
			components?: Array<string> | null;
			/** Indicates whether the WeChat channel is enabled */
			enabled?: boolean | null;
			/** Timestamp indicating when the channel was created */
			created_time?: string | null;
		} | null;
	};
	'webpages.create':
		| {
				object?: string | null;
				url?: string | null;
				total?: number | null;
				data?: Array<{
					modified_time?: string | null;
					url?: string | null;
					category?: {
						name?: string | null;
						id?: string | null;
					} | null;
					id?: string | null;
					modifier?: {
						email?: string | null;
						display_name?: string | null;
						type?: string | null;
						image_url?: string | null;
						id?: string | null;
					} | null;
					creator?: {
						email?: string | null;
						display_name?: string | null;
						type?: string | null;
						image_url?: string | null;
						id?: string | null;
					} | null;
					language?: {
						code?: string | null;
						id?: string | null;
					} | null;
					channels?: Array<string> | null;
					enabled?: boolean | null;
					usage?: number | null;
					published?: boolean | null;
					type?: string | null;
					created_time?: string | null;
					title?: string | null;
					department_id?: string | null;
				}> | null;
		  }
		| {
				/** ZohoSalesIQ accepted the call; it answered with no body. */ success: true;
		  };
	'webpages.generateTitle': {
		data?: Array<{
			url?: string | null;
			title?: string | null;
		}> | null;
	};
	'webpages.get': {
		object?: string | null;
		url?: string | null;
		data?: {
			modified_time?: string | null;
			url?: string | null;
			category?: {
				name?: string | null;
				id?: string | null;
			} | null;
			id?: string | null;
			modifier?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			creator?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			language?: {
				code?: string | null;
				id?: string | null;
			} | null;
			channels?: Array<string> | null;
			enabled?: boolean | null;
			usage?: number | null;
			published?: boolean | null;
			type?: string | null;
			created_time?: string | null;
			title?: string | null;
			department_id?: string | null;
		} | null;
	};
	'webpages.getSyncStatus': {
		object?: string | null;
		url?: string | null;
		data?: {
			sync_status?: string | null;
			overall_count?: number | null;
			last_synced_time?: number | null;
			initiated_count?: number | null;
		} | null;
	};
	'webpages.sync': {
		object?: string | null;
		url?: string | null;
		data?: {
			status?: string | null;
			message?: string | null;
		} | null;
	};
	'webpages.syncSelected': {
		object?: string | null;
		url?: string | null;
		data?: Array<{
			synced?: boolean | null;
			id?: string | null;
		}> | null;
	};
	'webpages.update': {
		object?: string | null;
		url?: string | null;
		data?: {
			modified_time?: string | null;
			url?: string | null;
			category?: {
				name?: string | null;
				id?: string | null;
			} | null;
			id?: string | null;
			modifier?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			creator?: {
				email?: string | null;
				display_name?: string | null;
				type?: string | null;
				image_url?: string | null;
				id?: string | null;
			} | null;
			language?: {
				code?: string | null;
				id?: string | null;
			} | null;
			channels?: Array<string> | null;
			enabled?: boolean | null;
			usage?: number | null;
			published?: boolean | null;
			type?: string | null;
			created_time?: string | null;
			title?: string | null;
			department_id?: string | null;
		} | null;
	};
	'whatsApp.connectPhoneNumberToApp': {
		data?: ZohoSalesIQWhatsappchannelWhatsappChannelData | null;
		/** API endpoint URL */
		url?: string | null;
		/** Object type */
		object?: string | null;
	};
	'whatsApp.createChannelConfiguration': {
		/** Created WhatsApp channel entry */
		data?: {
			/** App details */
			app?: {
				/** App name */
				name?: string | null;
				/** App identifier */
				id?: string | null;
			} | null;
			/** Creation timestamp */
			created_time?: string | null;
			/** User who created */
			creator?: {
				/** Name */
				name?: string | null;
				/** Unique identifier */
				id?: string | null;
			} | null;
			/** Enabled components */
			components?: Array<string> | null;
			/** Last modification timestamp */
			modified_time?: string | null;
			/** User who last modified */
			modifier?: {
				/** Name */
				name?: string | null;
				/** Unique identifier */
				id?: string | null;
			} | null;
			/** Seconds after which missed chat closes */
			missed_chat_closure_time?: string | null;
			/** Whether the channel is enabled */
			enabled?: boolean | null;
		} | null;
		/** API endpoint URL */
		url?: string | null;
		/** Object type */
		object?: string | null;
	};
	'whatsApp.createMessageTemplate': {
		/** WhatsApp template data */
		data?: {
			/** Creation timestamp */
			created_time?: string | null;
			/** User who created */
			creator?: {
				/** Profile image URL */
				image_url?: string | null;
				/** Unique identifier */
				id?: string | null;
				/** Display name */
				display_name?: string | null;
				/** User type */
				type?: string | null;
				/** Email address */
				email?: string | null;
			} | null;
			/** Template components */
			components?: {
				/** Buttons */
				buttons?: Array<{
					/** Button action */
					action?: string | null;
					/** Button type */
					type?: string | null;
					/** Button text */
					message?: string | null;
				}> | null;
				/** Footer component */
				footer?: {
					/** Footer type */
					type?: string | null;
					/** Footer message */
					message?: string | null;
				} | null;
				/** Header component */
				header?: {
					/** Size */
					size?: string | null;
					/** Attachment */
					attachment?: {
						/** Size */
						size?: string | null;
						/** ID */
						id?: string | null;
					} | null;
					/** ID */
					id?: string | null;
					/** Header type */
					type?: string | null;
					/** Header message */
					message?: string | null;
				} | null;
			} | null;
			/** Content last modified timestamp */
			content_modified_time?: string | null;
			/** User who last modified */
			modifier?: {
				/** Profile image URL */
				image_url?: string | null;
				/** Unique identifier */
				id?: string | null;
				/** Display name */
				display_name?: string | null;
				/** User type */
				type?: string | null;
				/** Email address */
				email?: string | null;
			} | null;
			/** Language code */
			language?: string | null;
			/** Template title */
			title?: string | null;
			/** Template message body */
			message?: string | null;
			/** Whether template is enabled */
			enabled?: boolean | null;
			/** WhatsApp Business Account ID */
			waba_id?: string | null;
			/** Last modification timestamp */
			modified_time?: string | null;
			/** Message placeholders */
			message_placeholders?: Array<string> | null;
			/** Template unique identifier */
			id?: string | null;
			/** Template category */
			category?: string | null;
			/** Template status */
			status?: string | null;
		} | null;
		/** API endpoint URL */
		url?: string | null;
		/** Object type */
		object?: string | null;
	};
	'whatsApp.createTemplateTranslation': {
		/** WhatsApp template data */
		data?: {
			/** Creation timestamp */
			created_time?: string | null;
			/** User who created */
			creator?: {
				/** Profile image URL */
				image_url?: string | null;
				/** Unique identifier */
				id?: string | null;
				/** Display name */
				display_name?: string | null;
				/** User type */
				type?: string | null;
				/** Email address */
				email?: string | null;
			} | null;
			/** Template components */
			components?: {
				/** Buttons */
				buttons?: Array<{
					/** Button action */
					action?: string | null;
					/** Button type */
					type?: string | null;
					/** Button text */
					message?: string | null;
				}> | null;
				/** Footer component */
				footer?: {
					/** Footer type */
					type?: string | null;
					/** Footer message */
					message?: string | null;
				} | null;
				/** Header component */
				header?: {
					/** Size */
					size?: string | null;
					/** Attachment */
					attachment?: {
						/** Size */
						size?: string | null;
						/** ID */
						id?: string | null;
					} | null;
					/** ID */
					id?: string | null;
					/** Header type */
					type?: string | null;
					/** Header message */
					message?: string | null;
				} | null;
			} | null;
			/** Content last modified timestamp */
			content_modified_time?: string | null;
			/** User who last modified */
			modifier?: {
				/** Profile image URL */
				image_url?: string | null;
				/** Unique identifier */
				id?: string | null;
				/** Display name */
				display_name?: string | null;
				/** User type */
				type?: string | null;
				/** Email address */
				email?: string | null;
			} | null;
			/** Language code */
			language?: string | null;
			/** Template title */
			title?: string | null;
			/** Template message body */
			message?: string | null;
			/** Whether template is enabled */
			enabled?: boolean | null;
			/** WhatsApp Business Account ID */
			waba_id?: string | null;
			/** Last modification timestamp */
			modified_time?: string | null;
			/** Message placeholders */
			message_placeholders?: Array<string> | null;
			/** Parent template identifier */
			template_id?: string | null;
			/** Template unique identifier */
			id?: string | null;
			/** Template category */
			category?: string | null;
			/** Template status */
			status?: string | null;
		} | null;
		/** API endpoint URL */
		url?: string | null;
		/** Object type */
		object?: string | null;
	};
	'whatsApp.getChannelConfiguration': {
		data?: ZohoSalesIQWhatsappchannelWhatsappChannelData | null;
		/** API endpoint URL */
		url?: string | null;
		/** Object type */
		object?: string | null;
	};
	'whatsApp.getFacebookManagerStatus': {
		/** FB Manager status data */
		data?: {
			/** FB Manager connection status */
			status?: string | null;
		} | null;
		/** API endpoint URL */
		url?: string | null;
		/** Object type */
		object?: string | null;
	};
	'whatsApp.getMessageTemplate': {
		/** WhatsApp template data */
		data?: {
			/** Creation timestamp */
			created_time?: string | null;
			/** User who created */
			creator?: {
				/** Profile image URL */
				image_url?: string | null;
				/** Unique identifier */
				id?: string | null;
				/** Display name */
				display_name?: string | null;
				/** User type */
				type?: string | null;
				/** Email address */
				email?: string | null;
			} | null;
			/** Template components */
			components?: {
				/** Buttons */
				buttons?: Array<{
					/** Button action */
					action?: string | null;
					/** Button type */
					type?: string | null;
					/** Button text */
					message?: string | null;
				}> | null;
				/** Footer component */
				footer?: {
					/** Footer type */
					type?: string | null;
					/** Footer message */
					message?: string | null;
				} | null;
				/** Header component */
				header?: {
					/** Size */
					size?: string | null;
					/** Attachment */
					attachment?: {
						/** Size */
						size?: string | null;
						/** ID */
						id?: string | null;
					} | null;
					/** ID */
					id?: string | null;
					/** Header type */
					type?: string | null;
					/** Header message */
					message?: string | null;
				} | null;
			} | null;
			/** Content last modified timestamp */
			content_modified_time?: string | null;
			/** User who last modified */
			modifier?: {
				/** Profile image URL */
				image_url?: string | null;
				/** Unique identifier */
				id?: string | null;
				/** Display name */
				display_name?: string | null;
				/** User type */
				type?: string | null;
				/** Email address */
				email?: string | null;
			} | null;
			/** Language code */
			language?: string | null;
			/** Template title */
			title?: string | null;
			/** Template message body */
			message?: string | null;
			/** Whether template is enabled */
			enabled?: boolean | null;
			/** WhatsApp Business Account ID */
			waba_id?: string | null;
			/** Last modification timestamp */
			modified_time?: string | null;
			/** Message placeholders */
			message_placeholders?: Array<string> | null;
			/** Template unique identifier */
			id?: string | null;
			/** Template category */
			category?: string | null;
			/** Template status */
			status?: string | null;
		} | null;
		/** API endpoint URL */
		url?: string | null;
		/** Object type */
		object?: string | null;
	};
	'whatsApp.getTemplateTranslation': {
		/** WhatsApp template data */
		data?: {
			/** Creation timestamp */
			created_time?: string | null;
			/** User who created */
			creator?: {
				/** Profile image URL */
				image_url?: string | null;
				/** Unique identifier */
				id?: string | null;
				/** Display name */
				display_name?: string | null;
				/** User type */
				type?: string | null;
				/** Email address */
				email?: string | null;
			} | null;
			/** Template components */
			components?: {
				/** Buttons */
				buttons?: Array<{
					/** Button action */
					action?: string | null;
					/** Button type */
					type?: string | null;
					/** Button text */
					message?: string | null;
				}> | null;
				/** Footer component */
				footer?: {
					/** Footer type */
					type?: string | null;
					/** Footer message */
					message?: string | null;
				} | null;
				/** Header component */
				header?: {
					/** Size */
					size?: string | null;
					/** Attachment */
					attachment?: {
						/** Size */
						size?: string | null;
						/** ID */
						id?: string | null;
					} | null;
					/** ID */
					id?: string | null;
					/** Header type */
					type?: string | null;
					/** Header message */
					message?: string | null;
				} | null;
			} | null;
			/** Content last modified timestamp */
			content_modified_time?: string | null;
			/** User who last modified */
			modifier?: {
				/** Profile image URL */
				image_url?: string | null;
				/** Unique identifier */
				id?: string | null;
				/** Display name */
				display_name?: string | null;
				/** User type */
				type?: string | null;
				/** Email address */
				email?: string | null;
			} | null;
			/** Language code */
			language?: string | null;
			/** Template title */
			title?: string | null;
			/** Template message body */
			message?: string | null;
			/** Whether template is enabled */
			enabled?: boolean | null;
			/** WhatsApp Business Account ID */
			waba_id?: string | null;
			/** Last modification timestamp */
			modified_time?: string | null;
			/** Message placeholders */
			message_placeholders?: Array<string> | null;
			/** Available translations */
			translations?: Array<{
				/** Language code */
				language?: string | null;
				/** Translation ID */
				id?: string | null;
			}> | null;
			/** Parent template identifier */
			template_id?: string | null;
			/** Template unique identifier */
			id?: string | null;
			/** Template category */
			category?: string | null;
			/** Template status */
			status?: string | null;
		} | null;
		/** API endpoint URL */
		url?: string | null;
		/** Object type */
		object?: string | null;
	};
	'whatsApp.getWalletCredits': {
		/** Wallet and credits information */
		data?: {
			/** Credit metadata */
			credit_meta?: {
				/** Cost per credit unit */
				credit_cost?: string | null;
			} | null;
			/** Wallet details */
			wallet?: {
				/** Wallet preferences */
				preferrences?: {
					/** Whether auto-renewal is enabled */
					auto_renewal?: boolean | null;
				} | null;
				/** Current wallet amount with currency */
				amount?: string | null;
				/** Available credit count */
				credit?: number | null;
			} | null;
		} | null;
		/** API endpoint URL */
		url?: string | null;
		/** Object type */
		object?: string | null;
	};
	'whatsApp.initiatePhoneOtp': {
		/** Error details when the operation fails */
		error?: {
			/** Application-specific error code */
			code?: number | null;
			/** Human-readable error message */
			message?: string | null;
		} | null;
	};
	'whatsApp.purchaseWalletCredits': {
		/** Response data */
		data?: Record<string, ZohoSalesIQJsonValue> | null;
		/** Error details when the operation fails */
		error?: {
			/** Application-specific error code */
			code?: number | null;
			/** Human-readable error message */
			message?: string | null;
		} | null;
		/** API endpoint URL */
		url?: string | null;
		/** Object type */
		object?: string | null;
	};
	'whatsApp.updateChannelConfiguration': {
		data?: ZohoSalesIQWhatsappchannelWhatsappChannelData | null;
		/** API endpoint URL */
		url?: string | null;
		/** Object type */
		object?: string | null;
	};
	'whatsApp.updateMessageTemplate': {
		/** Updated template status */
		data?: {
			/** Whether the template is enabled */
			enabled?: boolean | null;
		} | null;
		/** API endpoint URL */
		url?: string | null;
		/** Object type */
		object?: string | null;
	};
	'whatsApp.updateTemplateTranslation': {
		/** WhatsApp template data */
		data?: {
			/** Creation timestamp */
			created_time?: string | null;
			/** User who created */
			creator?: {
				/** Profile image URL */
				image_url?: string | null;
				/** Unique identifier */
				id?: string | null;
				/** Display name */
				display_name?: string | null;
				/** User type */
				type?: string | null;
				/** Email address */
				email?: string | null;
			} | null;
			/** Template components */
			components?: {
				/** Buttons */
				buttons?: Array<{
					/** Button action */
					action?: string | null;
					/** Button type */
					type?: string | null;
					/** Button text */
					message?: string | null;
				}> | null;
				/** Footer component */
				footer?: {
					/** Footer type */
					type?: string | null;
					/** Footer message */
					message?: string | null;
				} | null;
				/** Header component */
				header?: {
					/** Size */
					size?: string | null;
					/** Attachment */
					attachment?: {
						/** Size */
						size?: string | null;
						/** ID */
						id?: string | null;
					} | null;
					/** ID */
					id?: string | null;
					/** Header type */
					type?: string | null;
					/** Header message */
					message?: string | null;
				} | null;
			} | null;
			/** Content last modified timestamp */
			content_modified_time?: string | null;
			/** User who last modified */
			modifier?: {
				/** Profile image URL */
				image_url?: string | null;
				/** Unique identifier */
				id?: string | null;
				/** Display name */
				display_name?: string | null;
				/** User type */
				type?: string | null;
				/** Email address */
				email?: string | null;
			} | null;
			/** Language code */
			language?: string | null;
			/** Template title */
			title?: string | null;
			/** Template message body */
			message?: string | null;
			/** Whether template is enabled */
			enabled?: boolean | null;
			/** WhatsApp Business Account ID */
			waba_id?: string | null;
			/** Last modification timestamp */
			modified_time?: string | null;
			/** Message placeholders */
			message_placeholders?: Array<string> | null;
			/** Parent template identifier */
			template_id?: string | null;
			/** Template unique identifier */
			id?: string | null;
			/** Template category */
			category?: string | null;
			/** Template status */
			status?: string | null;
		} | null;
		/** API endpoint URL */
		url?: string | null;
		/** Object type */
		object?: string | null;
	};
	'whatsApp.verifyPhoneNumberOtp': {
		/** Error details when the operation fails */
		error?: {
			/** Application-specific error code */
			code?: number | null;
			/** Human-readable error message */
			message?: string | null;
		} | null;
	};
};
