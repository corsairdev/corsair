// Generated with endpoints/operation-types.ts from Bird's OpenAPI spec:
// one entry per operation in bird-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { birdSchemaEntry } from './openapi-schema';
import { createBirdOperation as op } from './operations';

export const birdEndpointsNested = {
	accessRestrictions: {
		createWorkspaceMtlsCertificateAuthority: op(
			'accessRestrictions.createWorkspaceMtlsCertificateAuthority',
		),
		deleteWorkspaceMtlsCertificateAuthority: op(
			'accessRestrictions.deleteWorkspaceMtlsCertificateAuthority',
		),
		getWorkspaceMtlsCertificateAuthority: op(
			'accessRestrictions.getWorkspaceMtlsCertificateAuthority',
		),
		getWorkspaceMtlsSettings: op('accessRestrictions.getWorkspaceMtlsSettings'),
		listWorkspaceMtlsCertificateAuthorities: op(
			'accessRestrictions.listWorkspaceMtlsCertificateAuthorities',
		),
		updateWorkspaceMtlsSettings: op(
			'accessRestrictions.updateWorkspaceMtlsSettings',
		),
	},
	ambBusinessAccounts: {
		create: op('ambBusinessAccounts.create'),
		createRestoreAmbBusinessAccount: op(
			'ambBusinessAccounts.createRestoreAmbBusinessAccount',
		),
		createSubmission: op('ambBusinessAccounts.createSubmission'),
		delete: op('ambBusinessAccounts.delete'),
		get: op('ambBusinessAccounts.get'),
		getChannelSettings: op('ambBusinessAccounts.getChannelSettings'),
		list: op('ambBusinessAccounts.list'),
		listEvents: op('ambBusinessAccounts.listEvents'),
		listSubmissions: op('ambBusinessAccounts.listSubmissions'),
		update: op('ambBusinessAccounts.update'),
		updateChannelSettings: op('ambBusinessAccounts.updateChannelSettings'),
	},
	ambConversations: {
		createAuthentication: op('ambConversations.createAuthentication'),
		createTyping: op('ambConversations.createTyping'),
		get: op('ambConversations.get'),
		getAuthentication: op('ambConversations.getAuthentication'),
		list: op('ambConversations.list'),
		listMessages: op('ambConversations.listMessages'),
		update: op('ambConversations.update'),
	},
	ambMessages: {
		create: op('ambMessages.create'),
		createAttachment: op('ambMessages.createAttachment'),
		get: op('ambMessages.get'),
		getAMBMessageAttachment: op('ambMessages.getAMBMessageAttachment'),
		getAttachment: op('ambMessages.getAttachment'),
		getAttachmentContent: op('ambMessages.getAttachmentContent'),
		list: op('ambMessages.list'),
		listEvents: op('ambMessages.listEvents'),
	},
	ambRoutingRules: {
		create: op('ambRoutingRules.create'),
		delete: op('ambRoutingRules.delete'),
		get: op('ambRoutingRules.get'),
		list: op('ambRoutingRules.list'),
		update: op('ambRoutingRules.update'),
	},
	ambStats: {
		getByBusiness: op('ambStats.getByBusiness'),
		getByCategory: op('ambStats.getByCategory'),
		getByErrorCode: op('ambStats.getByErrorCode'),
		getByGroup: op('ambStats.getByGroup'),
		getByIntent: op('ambStats.getByIntent'),
		getByMessageKind: op('ambStats.getByMessageKind'),
		getByTag: op('ambStats.getByTag'),
		getConversationStatsDaily: op('ambStats.getConversationStatsDaily'),
		getConversationStatsHourly: op('ambStats.getConversationStatsHourly'),
		getConversationStatsSummary: op('ambStats.getConversationStatsSummary'),
		getDaily: op('ambStats.getDaily'),
		getHourly: op('ambStats.getHourly'),
		getInboundStatsByBusiness: op('ambStats.getInboundStatsByBusiness'),
		getInboundStatsByIntent: op('ambStats.getInboundStatsByIntent'),
		getInboundStatsDaily: op('ambStats.getInboundStatsDaily'),
		getInboundStatsHourly: op('ambStats.getInboundStatsHourly'),
		getInboundStatsSummary: op('ambStats.getInboundStatsSummary'),
		getSummary: op('ambStats.getSummary'),
	},
	ambSuppressions: {
		create: op('ambSuppressions.create'),
		delete: op('ambSuppressions.delete'),
		get: op('ambSuppressions.get'),
		list: op('ambSuppressions.list'),
	},
	ambTemplates: {
		get: op('ambTemplates.get'),
		getVersion: op('ambTemplates.getVersion'),
		getVersionLanguage: op('ambTemplates.getVersionLanguage'),
		list: op('ambTemplates.list'),
		listVersionLanguages: op('ambTemplates.listVersionLanguages'),
		listVersions: op('ambTemplates.listVersions'),
	},
	assetFolders: {
		create: op('assetFolders.create'),
		delete: op('assetFolders.delete'),
		get: op('assetFolders.get'),
		list: op('assetFolders.list'),
		update: op('assetFolders.update'),
	},
	assetUploads: {
		cancelSession: op('assetUploads.cancelSession'),
		createBrowserHandoff: op('assetUploads.createBrowserHandoff'),
		createInstruction: op('assetUploads.createInstruction'),
		createSession: op('assetUploads.createSession'),
		getSession: op('assetUploads.getSession'),
		publishSession: op('assetUploads.publishSession'),
	},
	assets: {
		create: op('assets.create'),
		delete: op('assets.delete'),
		get: op('assets.get'),
		list: op('assets.list'),
		listReferences: op('assets.listReferences'),
		update: op('assets.update'),
	},
	attachments: {
		createComplianceAttachment: op('attachments.createComplianceAttachment'),
		deleteComplianceAttachment: op('attachments.deleteComplianceAttachment'),
		getComplianceAttachment: op('attachments.getComplianceAttachment'),
		listComplianceAttachments: op('attachments.listComplianceAttachments'),
	},
	billing: {
		getAmbRatesExport: op('billing.getAmbRatesExport'),
		getEmailRatesExport: op('billing.getEmailRatesExport'),
		getLookupEmailRatesExport: op('billing.getLookupEmailRatesExport'),
		getLookupPhoneNumberRatesExport: op(
			'billing.getLookupPhoneNumberRatesExport',
		),
		getMmsInboundRatesExport: op('billing.getMmsInboundRatesExport'),
		getMmsOutboundRatesExport: op('billing.getMmsOutboundRatesExport'),
		getSms10DlcRatesExport: op('billing.getSms10DlcRatesExport'),
		getSmsInboundRatesExport: op('billing.getSmsInboundRatesExport'),
		getSmsOutboundRatesExport: op('billing.getSmsOutboundRatesExport'),
		getSmsSenderRatesExport: op('billing.getSmsSenderRatesExport'),
		getVoiceFeatureRatesExport: op('billing.getVoiceFeatureRatesExport'),
		getVoiceInboundRatesExport: op('billing.getVoiceInboundRatesExport'),
		getVoiceOutboundRatePrefixes: op('billing.getVoiceOutboundRatePrefixes'),
		getVoiceOutboundRatesExport: op('billing.getVoiceOutboundRatesExport'),
		getWhatsappOutboundRatesExport: op(
			'billing.getWhatsappOutboundRatesExport',
		),
		listAmbRates: op('billing.listAmbRates'),
		listEmailRates: op('billing.listEmailRates'),
		listLookupEmailRates: op('billing.listLookupEmailRates'),
		listLookupPhoneNumberRates: op('billing.listLookupPhoneNumberRates'),
		listMmsInboundRates: op('billing.listMmsInboundRates'),
		listMmsOutboundRates: op('billing.listMmsOutboundRates'),
		listNumberRates: op('billing.listNumberRates'),
		listOperatorNetworks: op('billing.listOperatorNetworks'),
		listSms10DlcRates: op('billing.listSms10DlcRates'),
		listSmsInboundRates: op('billing.listSmsInboundRates'),
		listSmsOutboundRates: op('billing.listSmsOutboundRates'),
		listSmsSenderRates: op('billing.listSmsSenderRates'),
		listVoiceFeatureRates: op('billing.listVoiceFeatureRates'),
		listVoiceInboundRates: op('billing.listVoiceInboundRates'),
		listVoiceOutboundRates: op('billing.listVoiceOutboundRates'),
		listWallets: op('billing.listWallets'),
		listWhatsappOutboundRates: op('billing.listWhatsappOutboundRates'),
	},
	compliance: {
		createIdentity: op('compliance.createIdentity'),
		createWorkspaceComplianceSubmission: op(
			'compliance.createWorkspaceComplianceSubmission',
		),
		deleteIdentity: op('compliance.deleteIdentity'),
		getDocumentTemplate: op('compliance.getDocumentTemplate'),
		getIdentity: op('compliance.getIdentity'),
		getWorkspaceComplianceRequirements: op(
			'compliance.getWorkspaceComplianceRequirements',
		),
		getWorkspaceComplianceSubmission: op(
			'compliance.getWorkspaceComplianceSubmission',
		),
		listIdentities: op('compliance.listIdentities'),
		sendWorkspaceComplianceSubmissionContactConfirmation: op(
			'compliance.sendWorkspaceComplianceSubmissionContactConfirmation',
		),
		updateIdentity: op('compliance.updateIdentity'),
		updateWorkspaceComplianceSubmission: op(
			'compliance.updateWorkspaceComplianceSubmission',
		),
	},
	docs: {
		getPage: op('docs.getPage'),
		getSearch: op('docs.getSearch'),
	},
	domains: {
		create: op('domains.create'),
		createReleaseTrackingDomain: op('domains.createReleaseTrackingDomain'),
		createShareDomainDnsRecords: op('domains.createShareDomainDnsRecords'),
		delete: op('domains.delete'),
		get: op('domains.get'),
		list: op('domains.list'),
		listEvents: op('domains.listEvents'),
		update: op('domains.update'),
		verify: op('domains.verify'),
	},
	emailAudiences: {
		assignContacts: op('emailAudiences.assignContacts'),
		create: op('emailAudiences.create'),
		createUnassignAudienceContacts: op(
			'emailAudiences.createUnassignAudienceContacts',
		),
		delete: op('emailAudiences.delete'),
		deleteUnassignAudienceContact: op(
			'emailAudiences.deleteUnassignAudienceContact',
		),
		get: op('emailAudiences.get'),
		getMembership: op('emailAudiences.getMembership'),
		getMembershipStatistics: op('emailAudiences.getMembershipStatistics'),
		list: op('emailAudiences.list'),
		listContacts: op('emailAudiences.listContacts'),
		update: op('emailAudiences.update'),
	},
	emailBlocks: {
		create: op('emailBlocks.create'),
		createDuplicateEmailBlock: op('emailBlocks.createDuplicateEmailBlock'),
		deleteLanguage: op('emailBlocks.deleteLanguage'),
		get: op('emailBlocks.get'),
		getLanguage: op('emailBlocks.getLanguage'),
		getRevision: op('emailBlocks.getRevision'),
		list: op('emailBlocks.list'),
		listLanguages: op('emailBlocks.listLanguages'),
		listRevisions: op('emailBlocks.listRevisions'),
		publish: op('emailBlocks.publish'),
		update: op('emailBlocks.update'),
		upsertLanguage: op('emailBlocks.upsertLanguage'),
		validateFragment: op('emailBlocks.validateFragment'),
	},
	emailBroadcasts: {
		cancel: op('emailBroadcasts.cancel'),
		create: op('emailBroadcasts.create'),
		delete: op('emailBroadcasts.delete'),
		get: op('emailBroadcasts.get'),
		getCounts: op('emailBroadcasts.getCounts'),
		getExport: op('emailBroadcasts.getExport'),
		getRecipientsExport: op('emailBroadcasts.getRecipientsExport'),
		getSendQuota: op('emailBroadcasts.getSendQuota'),
		list: op('emailBroadcasts.list'),
		listClickedLinks: op('emailBroadcasts.listClickedLinks'),
		listEvents: op('emailBroadcasts.listEvents'),
		listRecipients: op('emailBroadcasts.listRecipients'),
		preview: op('emailBroadcasts.preview'),
		resume: op('emailBroadcasts.resume'),
		send: op('emailBroadcasts.send'),
		sendTest: op('emailBroadcasts.sendTest'),
		update: op('emailBroadcasts.update'),
		validate: op('emailBroadcasts.validate'),
	},
	emailCompetitive: {
		createWatchlistBrand: op('emailCompetitive.createWatchlistBrand'),
		deleteWatchlistBrand: op('emailCompetitive.deleteWatchlistBrand'),
		getBrand: op('emailCompetitive.getBrand'),
		getBrandCampaign: op('emailCompetitive.getBrandCampaign'),
		getBrandCampaigns: op('emailCompetitive.getBrandCampaigns'),
		getBrandSendTime: op('emailCompetitive.getBrandSendTime'),
		getNotableCampaigns: op('emailCompetitive.getNotableCampaigns'),
		getVolumeSeries: op('emailCompetitive.getVolumeSeries'),
		getWatchlist: op('emailCompetitive.getWatchlist'),
		searchBrands: op('emailCompetitive.searchBrands'),
	},
	emailContacts: {
		create: op('emailContacts.create'),
		createArchiveContactProperty: op(
			'emailContacts.createArchiveContactProperty',
		),
		createBatch: op('emailContacts.createBatch'),
		createProperty: op('emailContacts.createProperty'),
		createUnarchiveContactProperty: op(
			'emailContacts.createUnarchiveContactProperty',
		),
		delete: op('emailContacts.delete'),
		get: op('emailContacts.get'),
		getProperty: op('emailContacts.getProperty'),
		list: op('emailContacts.list'),
		listProperties: op('emailContacts.listProperties'),
		update: op('emailContacts.update'),
		updateProperty: op('emailContacts.updateProperty'),
	},
	emailInboundAddresses: {
		createAddress: op('emailInboundAddresses.createAddress'),
		deleteAddress: op('emailInboundAddresses.deleteAddress'),
		getAddress: op('emailInboundAddresses.getAddress'),
		list: op('emailInboundAddresses.list'),
		updateAddress: op('emailInboundAddresses.updateAddress'),
	},
	emailInboundMessages: {
		get: op('emailInboundMessages.get'),
		getAttachment: op('emailInboundMessages.getAttachment'),
		getBody: op('emailInboundMessages.getBody'),
		getRaw: op('emailInboundMessages.getRaw'),
		list: op('emailInboundMessages.list'),
		listAttachments: op('emailInboundMessages.listAttachments'),
	},
	emailInboundRoutes: {
		create: op('emailInboundRoutes.create'),
		delete: op('emailInboundRoutes.delete'),
		get: op('emailInboundRoutes.get'),
		list: op('emailInboundRoutes.list'),
		update: op('emailInboundRoutes.update'),
	},
	emailInboxInsights: {
		createSeedTest: op('emailInboxInsights.createSeedTest'),
		getAuthentication: op('emailInboxInsights.getAuthentication'),
		getBlocklists: op('emailInboxInsights.getBlocklists'),
		getComplaints: op('emailInboxInsights.getComplaints'),
		getDomains: op('emailInboxInsights.getDomains'),
		getIndustryBenchmark: op('emailInboxInsights.getIndustryBenchmark'),
		getPlacement: op('emailInboxInsights.getPlacement'),
		getSeedTestConfiguration: op('emailInboxInsights.getSeedTestConfiguration'),
		getSeedTests: op('emailInboxInsights.getSeedTests'),
		getSpamTraps: op('emailInboxInsights.getSpamTraps'),
		updateDomain: op('emailInboxInsights.updateDomain'),
		upsertDomainMonitoring: op('emailInboxInsights.upsertDomainMonitoring'),
	},
	emailMailboxes: {
		createMailbox: op('emailMailboxes.createMailbox'),
		createMailboxForwardingAddress: op(
			'emailMailboxes.createMailboxForwardingAddress',
		),
		createMailboxReceiveRule: op('emailMailboxes.createMailboxReceiveRule'),
		createRestoreMailbox: op('emailMailboxes.createRestoreMailbox'),
		deleteMailbox: op('emailMailboxes.deleteMailbox'),
		deleteMailboxReceiveRule: op('emailMailboxes.deleteMailboxReceiveRule'),
		getMailbox: op('emailMailboxes.getMailbox'),
		getMailboxStats: op('emailMailboxes.getMailboxStats'),
		list: op('emailMailboxes.list'),
		listMailboxReceiveRules: op('emailMailboxes.listMailboxReceiveRules'),
		resumeMailbox: op('emailMailboxes.resumeMailbox'),
		updateMailbox: op('emailMailboxes.updateMailbox'),
	},
	emailMessages: {
		cancel: op('emailMessages.cancel'),
		createBatch: op('emailMessages.createBatch'),
		get: op('emailMessages.get'),
		getAttachment: op('emailMessages.getAttachment'),
		getContent: op('emailMessages.getContent'),
		list: op('emailMessages.list'),
		listEvents: op('emailMessages.listEvents'),
		listRecipients: op('emailMessages.listRecipients'),
		send: op('emailMessages.send'),
	},
	emailSeeding: {
		cancelAutomaticSeedingRun: op('emailSeeding.cancelAutomaticSeedingRun'),
		getAutomaticSeedingRun: op('emailSeeding.getAutomaticSeedingRun'),
		getAutomaticSeedingSettings: op('emailSeeding.getAutomaticSeedingSettings'),
		listAutomaticSeedingRuns: op('emailSeeding.listAutomaticSeedingRuns'),
		listAutomaticSeedingSources: op('emailSeeding.listAutomaticSeedingSources'),
		rotateAutomaticSeedingAddress: op(
			'emailSeeding.rotateAutomaticSeedingAddress',
		),
		updateAutomaticSeedingSettings: op(
			'emailSeeding.updateAutomaticSeedingSettings',
		),
	},
	emailSmtpConfigs: {
		get: op('emailSmtpConfigs.get'),
		list: op('emailSmtpConfigs.list'),
		update: op('emailSmtpConfigs.update'),
	},
	emailStats: {
		getByBounceCode: op('emailStats.getByBounceCode'),
		getByBrand: op('emailStats.getByBrand'),
		getByBroadcast: op('emailStats.getByBroadcast'),
		getByCategory: op('emailStats.getByCategory'),
		getByClient: op('emailStats.getByClient'),
		getByComplaintType: op('emailStats.getByComplaintType'),
		getByLocation: op('emailStats.getByLocation'),
		getByMailboxProvider: op('emailStats.getByMailboxProvider'),
		getByMailboxProviderRegion: op('emailStats.getByMailboxProviderRegion'),
		getByRecipientDomain: op('emailStats.getByRecipientDomain'),
		getBySendingDomain: op('emailStats.getBySendingDomain'),
		getBySendingIp: op('emailStats.getBySendingIp'),
		getByTag: op('emailStats.getByTag'),
		getByTemplate: op('emailStats.getByTemplate'),
		getDaily: op('emailStats.getDaily'),
		getHealth: op('emailStats.getHealth'),
		getHourly: op('emailStats.getHourly'),
		getQuery: op('emailStats.getQuery'),
		getSummary: op('emailStats.getSummary'),
	},
	emailSuppressions: {
		create: op('emailSuppressions.create'),
		delete: op('emailSuppressions.delete'),
		get: op('emailSuppressions.get'),
		list: op('emailSuppressions.list'),
	},
	emailTemplates: {
		create: op('emailTemplates.create'),
		createDuplicateEmailTemplate: op(
			'emailTemplates.createDuplicateEmailTemplate',
		),
		createRollbackEmailTemplate: op(
			'emailTemplates.createRollbackEmailTemplate',
		),
		delete: op('emailTemplates.delete'),
		deleteLanguage: op('emailTemplates.deleteLanguage'),
		deleteVersion: op('emailTemplates.deleteVersion'),
		get: op('emailTemplates.get'),
		getLanguage: op('emailTemplates.getLanguage'),
		getParameters: op('emailTemplates.getParameters'),
		getPreview: op('emailTemplates.getPreview'),
		getVersion: op('emailTemplates.getVersion'),
		list: op('emailTemplates.list'),
		listBroadcasts: op('emailTemplates.listBroadcasts'),
		listVersionLanguages: op('emailTemplates.listVersionLanguages'),
		listVersions: op('emailTemplates.listVersions'),
		submitVersion: op('emailTemplates.submitVersion'),
		update: op('emailTemplates.update'),
		updateLanguage: op('emailTemplates.updateLanguage'),
		upsertLanguage: op('emailTemplates.upsertLanguage'),
	},
	emailThreads: {
		cancelMailboxScheduledMessage: op(
			'emailThreads.cancelMailboxScheduledMessage',
		),
		createMailboxMessage: op('emailThreads.createMailboxMessage'),
		createReplyEmailThreadMessage: op(
			'emailThreads.createReplyEmailThreadMessage',
		),
		createRestoreEmailThread: op('emailThreads.createRestoreEmailThread'),
		delete: op('emailThreads.delete'),
		deleteMessage: op('emailThreads.deleteMessage'),
		get: op('emailThreads.get'),
		getMailboxScheduledMessage: op('emailThreads.getMailboxScheduledMessage'),
		getMessage: op('emailThreads.getMessage'),
		getMessageAttachment: op('emailThreads.getMessageAttachment'),
		getMessageBody: op('emailThreads.getMessageBody'),
		getMessageRaw: op('emailThreads.getMessageRaw'),
		list: op('emailThreads.list'),
		listMailboxMessages: op('emailThreads.listMailboxMessages'),
		listMailboxScheduledMessages: op(
			'emailThreads.listMailboxScheduledMessages',
		),
		listMessageAttachments: op('emailThreads.listMessageAttachments'),
		listMessages: op('emailThreads.listMessages'),
		update: op('emailThreads.update'),
		updateMessage: op('emailThreads.updateMessage'),
	},
	esimOffers: {
		get: op('esimOffers.get'),
		getRequirements: op('esimOffers.getRequirements'),
		list: op('esimOffers.list'),
	},
	esimZones: {
		get: op('esimZones.get'),
		list: op('esimZones.list'),
	},
	esims: {
		cancelOrder: op('esims.cancelOrder'),
		cancelRecurringSubscription: op('esims.cancelRecurringSubscription'),
		createAssignment: op('esims.createAssignment'),
		createDeliverEsimCredentials: op('esims.createDeliverEsimCredentials'),
		createInstallLink: op('esims.createInstallLink'),
		createOrder: op('esims.createOrder'),
		createRecurringSubscription: op('esims.createRecurringSubscription'),
		createSubscriber: op('esims.createSubscriber'),
		createSuspendEsim: op('esims.createSuspendEsim'),
		deleteInstallLink: op('esims.deleteInstallLink'),
		deletePackage: op('esims.deletePackage'),
		deleteReleaseEsim: op('esims.deleteReleaseEsim'),
		get: op('esims.get'),
		getAssignment: op('esims.getAssignment'),
		getCredentials: op('esims.getCredentials'),
		getOfferCheckoutOptions: op('esims.getOfferCheckoutOptions'),
		getOfferRecurrence: op('esims.getOfferRecurrence'),
		getOrder: op('esims.getOrder'),
		getPackage: op('esims.getPackage'),
		getRecurringSubscription: op('esims.getRecurringSubscription'),
		getSettings: op('esims.getSettings'),
		getSubscriber: op('esims.getSubscriber'),
		list: op('esims.list'),
		listCompatibleOffers: op('esims.listCompatibleOffers'),
		listDeliveries: op('esims.listDeliveries'),
		listOrders: op('esims.listOrders'),
		listPackages: op('esims.listPackages'),
		listRecurringPeriods: op('esims.listRecurringPeriods'),
		listRecurringSubscriptions: op('esims.listRecurringSubscriptions'),
		listSubscribers: op('esims.listSubscribers'),
		resume: op('esims.resume'),
		update: op('esims.update'),
		updateSettings: op('esims.updateSettings'),
	},
	labels: {
		create: op('labels.create'),
		delete: op('labels.delete'),
		get: op('labels.get'),
		list: op('labels.list'),
		update: op('labels.update'),
	},
	lookup: {
		createEmailLookup: op('lookup.createEmailLookup'),
		createEmailLookupBatch: op('lookup.createEmailLookupBatch'),
		createPhoneNumberLookup: op('lookup.createPhoneNumberLookup'),
		getEmailLookup: op('lookup.getEmailLookup'),
		getPhoneNumberLookup: op('lookup.getPhoneNumberLookup'),
	},
	numbers: {
		cancelWorkspaceNumber: op('numbers.cancelWorkspaceNumber'),
		cancelWorkspaceNumberBulk: op('numbers.cancelWorkspaceNumberBulk'),
		createOrder: op('numbers.createOrder'),
		createReleaseWorkspaceNumber: op('numbers.createReleaseWorkspaceNumber'),
		getAvailableNumber: op('numbers.getAvailableNumber'),
		getOrder: op('numbers.getOrder'),
		getWorkspaceNumber: op('numbers.getWorkspaceNumber'),
		listAvailableNumbers: op('numbers.listAvailableNumbers'),
		listOrders: op('numbers.listOrders'),
		listWorkspaceNumbers: op('numbers.listWorkspaceNumbers'),
		updateWorkspaceNumber: op('numbers.updateWorkspaceNumber'),
	},
	preferences: {
		create: op('preferences.create'),
		delete: op('preferences.delete'),
		get: op('preferences.get'),
		list: op('preferences.list'),
		listContactPreferences: op('preferences.listContactPreferences'),
	},
	quotas: {
		listWorkspaceQuotas: op('quotas.listWorkspaceQuotas'),
	},
	rateLimits: {
		listWorkspaceRateLimits: op('rateLimits.listWorkspaceRateLimits'),
	},
	realtimeApps: {
		create: op('realtimeApps.create'),
		createKey: op('realtimeApps.createKey'),
		delete: op('realtimeApps.delete'),
		get: op('realtimeApps.get'),
		list: op('realtimeApps.list'),
		listKeys: op('realtimeApps.listKeys'),
		listRegions: op('realtimeApps.listRegions'),
		revokeKey: op('realtimeApps.revokeKey'),
		update: op('realtimeApps.update'),
	},
	smsKeywordRules: {
		create: op('smsKeywordRules.create'),
		delete: op('smsKeywordRules.delete'),
		get: op('smsKeywordRules.get'),
		list: op('smsKeywordRules.list'),
		update: op('smsKeywordRules.update'),
	},
	smsMessages: {
		createBatch: op('smsMessages.createBatch'),
		get: op('smsMessages.get'),
		getMedia: op('smsMessages.getMedia'),
		list: op('smsMessages.list'),
		listEvents: op('smsMessages.listEvents'),
		send: op('smsMessages.send'),
	},
	smsMessagingProfiles: {
		create: op('smsMessagingProfiles.create'),
		delete: op('smsMessagingProfiles.delete'),
		get: op('smsMessagingProfiles.get'),
		list: op('smsMessagingProfiles.list'),
		update: op('smsMessagingProfiles.update'),
	},
	smsSenders: {
		createWorkspaceSmsSender: op('smsSenders.createWorkspaceSmsSender'),
		createWorkspaceSmsSenderRegistration: op(
			'smsSenders.createWorkspaceSmsSenderRegistration',
		),
		getWorkspaceSmsSender: op('smsSenders.getWorkspaceSmsSender'),
		listWorkspaceSmsSenderRequirements: op(
			'smsSenders.listWorkspaceSmsSenderRequirements',
		),
		listWorkspaceSmsSenders: op('smsSenders.listWorkspaceSmsSenders'),
	},
	smsStats: {
		getByCarrier: op('smsStats.getByCarrier'),
		getByCategory: op('smsStats.getByCategory'),
		getByContentType: op('smsStats.getByContentType'),
		getByCostCenter: op('smsStats.getByCostCenter'),
		getByCountry: op('smsStats.getByCountry'),
		getByErrorCode: op('smsStats.getByErrorCode'),
		getByOriginator: op('smsStats.getByOriginator'),
		getByStatus: op('smsStats.getByStatus'),
		getByTag: op('smsStats.getByTag'),
		getDaily: op('smsStats.getDaily'),
		getHourly: op('smsStats.getHourly'),
		getInboundStatsByContentType: op('smsStats.getInboundStatsByContentType'),
		getInboundStatsByCountry: op('smsStats.getInboundStatsByCountry'),
		getInboundStatsByNumber: op('smsStats.getInboundStatsByNumber'),
		getInboundStatsByOperator: op('smsStats.getInboundStatsByOperator'),
		getInboundStatsDaily: op('smsStats.getInboundStatsDaily'),
		getInboundStatsHourly: op('smsStats.getInboundStatsHourly'),
		getInboundStatsSummary: op('smsStats.getInboundStatsSummary'),
		getSummary: op('smsStats.getSummary'),
	},
	smsSuppressions: {
		create: op('smsSuppressions.create'),
		delete: op('smsSuppressions.delete'),
		get: op('smsSuppressions.get'),
		list: op('smsSuppressions.list'),
	},
	smsTemplates: {
		get: op('smsTemplates.get'),
		getVersion: op('smsTemplates.getVersion'),
		getVersionLanguage: op('smsTemplates.getVersionLanguage'),
		list: op('smsTemplates.list'),
		listVersionLanguages: op('smsTemplates.listVersionLanguages'),
		listVersions: op('smsTemplates.listVersions'),
	},
	verifyVerifications: {
		create: op('verifyVerifications.create'),
		createCheck: op('verifyVerifications.createCheck'),
		createNextChannel: op('verifyVerifications.createNextChannel'),
	},
	voiceCalls: {
		create: op('voiceCalls.create'),
		getTranscript: op('voiceCalls.getTranscript'),
		listRecordings: op('voiceCalls.listRecordings'),
	},
	voiceDestinations: {
		list: op('voiceDestinations.list'),
		update: op('voiceDestinations.update'),
	},
	voiceLegs: {
		get: op('voiceLegs.get'),
		getRecordingAudio: op('voiceLegs.getRecordingAudio'),
		list: op('voiceLegs.list'),
	},
	voiceNumbers: {
		get: op('voiceNumbers.get'),
		getSettings: op('voiceNumbers.getSettings'),
		list: op('voiceNumbers.list'),
		update: op('voiceNumbers.update'),
		updateSettings: op('voiceNumbers.updateSettings'),
	},
	voiceRingGroups: {
		create: op('voiceRingGroups.create'),
		createMember: op('voiceRingGroups.createMember'),
		delete: op('voiceRingGroups.delete'),
		deleteMember: op('voiceRingGroups.deleteMember'),
		get: op('voiceRingGroups.get'),
		list: op('voiceRingGroups.list'),
		listMembers: op('voiceRingGroups.listMembers'),
		update: op('voiceRingGroups.update'),
	},
	voiceTrunks: {
		create: op('voiceTrunks.create'),
		createGateway: op('voiceTrunks.createGateway'),
		createSessionCredential: op('voiceTrunks.createSessionCredential'),
		delete: op('voiceTrunks.delete'),
		deleteGateway: op('voiceTrunks.deleteGateway'),
		get: op('voiceTrunks.get'),
		getGateway: op('voiceTrunks.getGateway'),
		list: op('voiceTrunks.list'),
		listGateways: op('voiceTrunks.listGateways'),
		update: op('voiceTrunks.update'),
		updateGateway: op('voiceTrunks.updateGateway'),
	},
	voiceVerifiedNumbers: {
		create: op('voiceVerifiedNumbers.create'),
		delete: op('voiceVerifiedNumbers.delete'),
		get: op('voiceVerifiedNumbers.get'),
		list: op('voiceVerifiedNumbers.list'),
		update: op('voiceVerifiedNumbers.update'),
		verify: op('voiceVerifiedNumbers.verify'),
	},
	webhooks: {
		create: op('webhooks.create'),
		createCallbackReplay: op('webhooks.createCallbackReplay'),
		createWorkspaceWebhookClientCertificateSigningRequest: op(
			'webhooks.createWorkspaceWebhookClientCertificateSigningRequest',
		),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		getWorkspaceWebhookClientCertificate: op(
			'webhooks.getWorkspaceWebhookClientCertificate',
		),
		list: op('webhooks.list'),
		listAttempts: op('webhooks.listAttempts'),
		listCallbackAttempts: op('webhooks.listCallbackAttempts'),
		replay: op('webhooks.replay'),
		rotateCallbackSigningSecret: op('webhooks.rotateCallbackSigningSecret'),
		rotateSecret: op('webhooks.rotateSecret'),
		submitWorkspaceWebhookClientCertificate: op(
			'webhooks.submitWorkspaceWebhookClientCertificate',
		),
		test: op('webhooks.test'),
		update: op('webhooks.update'),
		updateWorkspaceWebhookClientCertificate: op(
			'webhooks.updateWorkspaceWebhookClientCertificate',
		),
	},
	whatsappAgentNotifications: {
		create: op('whatsappAgentNotifications.create'),
		get: op('whatsappAgentNotifications.get'),
		list: op('whatsappAgentNotifications.list'),
	},
	whatsappBusinessAccounts: {
		get: op('whatsappBusinessAccounts.get'),
		getReachEstimate: op('whatsappBusinessAccounts.getReachEstimate'),
		list: op('whatsappBusinessAccounts.list'),
	},
	whatsappConversations: {
		get: op('whatsappConversations.get'),
		getMessage: op('whatsappConversations.getMessage'),
		list: op('whatsappConversations.list'),
		listEvents: op('whatsappConversations.listEvents'),
		listMessages: op('whatsappConversations.listMessages'),
		update: op('whatsappConversations.update'),
	},
	whatsappGroups: {
		create: op('whatsappGroups.create'),
		createApproveWhatsappGroupJoinRequests: op(
			'whatsappGroups.createApproveWhatsappGroupJoinRequests',
		),
		createPinnedMessage: op('whatsappGroups.createPinnedMessage'),
		createRejectWhatsappGroupJoinRequests: op(
			'whatsappGroups.createRejectWhatsappGroupJoinRequests',
		),
		delete: op('whatsappGroups.delete'),
		deleteParticipant: op('whatsappGroups.deleteParticipant'),
		deletePinnedMessage: op('whatsappGroups.deletePinnedMessage'),
		get: op('whatsappGroups.get'),
		list: op('whatsappGroups.list'),
		listJoinRequests: op('whatsappGroups.listJoinRequests'),
		rotateInviteLink: op('whatsappGroups.rotateInviteLink'),
		update: op('whatsappGroups.update'),
	},
	whatsappKeywordRules: {
		create: op('whatsappKeywordRules.create'),
		delete: op('whatsappKeywordRules.delete'),
		get: op('whatsappKeywordRules.get'),
		list: op('whatsappKeywordRules.list'),
		update: op('whatsappKeywordRules.update'),
	},
	whatsappMessages: {
		createFile: op('whatsappMessages.createFile'),
		deleteReaction: op('whatsappMessages.deleteReaction'),
		get: op('whatsappMessages.get'),
		getFile: op('whatsappMessages.getFile'),
		getFileContent: op('whatsappMessages.getFileContent'),
		getMedia: op('whatsappMessages.getMedia'),
		list: op('whatsappMessages.list'),
		listEvents: op('whatsappMessages.listEvents'),
		listReactionEvents: op('whatsappMessages.listReactionEvents'),
		send: op('whatsappMessages.send'),
		sendReadReceipt: op('whatsappMessages.sendReadReceipt'),
		upsertReaction: op('whatsappMessages.upsertReaction'),
	},
	whatsappNumbers: {
		create: op('whatsappNumbers.create'),
		createOrganizationWorkspaceWhatsappNumber: op(
			'whatsappNumbers.createOrganizationWorkspaceWhatsappNumber',
		),
		delete: op('whatsappNumbers.delete'),
		get: op('whatsappNumbers.get'),
		getProfile: op('whatsappNumbers.getProfile'),
		list: op('whatsappNumbers.list'),
		listEvents: op('whatsappNumbers.listEvents'),
		update: op('whatsappNumbers.update'),
	},
	whatsappStats: {
		getByCountry: op('whatsappStats.getByCountry'),
		getByErrorCode: op('whatsappStats.getByErrorCode'),
		getByPhoneNumber: op('whatsappStats.getByPhoneNumber'),
		getByTag: op('whatsappStats.getByTag'),
		getByTemplate: op('whatsappStats.getByTemplate'),
		getByTemplateCategory: op('whatsappStats.getByTemplateCategory'),
		getDaily: op('whatsappStats.getDaily'),
		getHourly: op('whatsappStats.getHourly'),
		getInboundStatsByAd: op('whatsappStats.getInboundStatsByAd'),
		getInboundStatsByPhoneNumber: op(
			'whatsappStats.getInboundStatsByPhoneNumber',
		),
		getInboundStatsByPost: op('whatsappStats.getInboundStatsByPost'),
		getInboundStatsDaily: op('whatsappStats.getInboundStatsDaily'),
		getInboundStatsHourly: op('whatsappStats.getInboundStatsHourly'),
		getInboundStatsSummary: op('whatsappStats.getInboundStatsSummary'),
		getSummary: op('whatsappStats.getSummary'),
	},
	whatsappSuppressions: {
		create: op('whatsappSuppressions.create'),
		delete: op('whatsappSuppressions.delete'),
		get: op('whatsappSuppressions.get'),
		list: op('whatsappSuppressions.list'),
	},
	whatsappTemplates: {
		create: op('whatsappTemplates.create'),
		createDiscardWhatsappTemplateLanguageEdits: op(
			'whatsappTemplates.createDiscardWhatsappTemplateLanguageEdits',
		),
		createDraft: op('whatsappTemplates.createDraft'),
		createDuplicateWhatsappTemplate: op(
			'whatsappTemplates.createDuplicateWhatsappTemplate',
		),
		delete: op('whatsappTemplates.delete'),
		deleteLanguage: op('whatsappTemplates.deleteLanguage'),
		deleteVersion: op('whatsappTemplates.deleteVersion'),
		get: op('whatsappTemplates.get'),
		getVersion: op('whatsappTemplates.getVersion'),
		getVersionLanguage: op('whatsappTemplates.getVersionLanguage'),
		list: op('whatsappTemplates.list'),
		listEvents: op('whatsappTemplates.listEvents'),
		listVersionLanguages: op('whatsappTemplates.listVersionLanguages'),
		listVersions: op('whatsappTemplates.listVersions'),
		submitVersion: op('whatsappTemplates.submitVersion'),
		update: op('whatsappTemplates.update'),
		upsertLanguage: op('whatsappTemplates.upsertLanguage'),
	},
	workspaces: {
		create: op('workspaces.create'),
		delete: op('workspaces.delete'),
		get: op('workspaces.get'),
		getCurrent: op('workspaces.getCurrent'),
		list: op('workspaces.list'),
		update: op('workspaces.update'),
	},
} as const;

export const birdEndpointSchemas = {
	'accessRestrictions.createWorkspaceMtlsCertificateAuthority': birdSchemaEntry(
		'accessRestrictions.createWorkspaceMtlsCertificateAuthority',
	),
	'accessRestrictions.deleteWorkspaceMtlsCertificateAuthority': birdSchemaEntry(
		'accessRestrictions.deleteWorkspaceMtlsCertificateAuthority',
	),
	'accessRestrictions.getWorkspaceMtlsCertificateAuthority': birdSchemaEntry(
		'accessRestrictions.getWorkspaceMtlsCertificateAuthority',
	),
	'accessRestrictions.getWorkspaceMtlsSettings': birdSchemaEntry(
		'accessRestrictions.getWorkspaceMtlsSettings',
	),
	'accessRestrictions.listWorkspaceMtlsCertificateAuthorities': birdSchemaEntry(
		'accessRestrictions.listWorkspaceMtlsCertificateAuthorities',
	),
	'accessRestrictions.updateWorkspaceMtlsSettings': birdSchemaEntry(
		'accessRestrictions.updateWorkspaceMtlsSettings',
	),
	'ambBusinessAccounts.create': birdSchemaEntry('ambBusinessAccounts.create'),
	'ambBusinessAccounts.createRestoreAmbBusinessAccount': birdSchemaEntry(
		'ambBusinessAccounts.createRestoreAmbBusinessAccount',
	),
	'ambBusinessAccounts.createSubmission': birdSchemaEntry(
		'ambBusinessAccounts.createSubmission',
	),
	'ambBusinessAccounts.delete': birdSchemaEntry('ambBusinessAccounts.delete'),
	'ambBusinessAccounts.get': birdSchemaEntry('ambBusinessAccounts.get'),
	'ambBusinessAccounts.getChannelSettings': birdSchemaEntry(
		'ambBusinessAccounts.getChannelSettings',
	),
	'ambBusinessAccounts.list': birdSchemaEntry('ambBusinessAccounts.list'),
	'ambBusinessAccounts.listEvents': birdSchemaEntry(
		'ambBusinessAccounts.listEvents',
	),
	'ambBusinessAccounts.listSubmissions': birdSchemaEntry(
		'ambBusinessAccounts.listSubmissions',
	),
	'ambBusinessAccounts.update': birdSchemaEntry('ambBusinessAccounts.update'),
	'ambBusinessAccounts.updateChannelSettings': birdSchemaEntry(
		'ambBusinessAccounts.updateChannelSettings',
	),
	'ambConversations.createAuthentication': birdSchemaEntry(
		'ambConversations.createAuthentication',
	),
	'ambConversations.createTyping': birdSchemaEntry(
		'ambConversations.createTyping',
	),
	'ambConversations.get': birdSchemaEntry('ambConversations.get'),
	'ambConversations.getAuthentication': birdSchemaEntry(
		'ambConversations.getAuthentication',
	),
	'ambConversations.list': birdSchemaEntry('ambConversations.list'),
	'ambConversations.listMessages': birdSchemaEntry(
		'ambConversations.listMessages',
	),
	'ambConversations.update': birdSchemaEntry('ambConversations.update'),
	'ambMessages.create': birdSchemaEntry('ambMessages.create'),
	'ambMessages.createAttachment': birdSchemaEntry(
		'ambMessages.createAttachment',
	),
	'ambMessages.get': birdSchemaEntry('ambMessages.get'),
	'ambMessages.getAMBMessageAttachment': birdSchemaEntry(
		'ambMessages.getAMBMessageAttachment',
	),
	'ambMessages.getAttachment': birdSchemaEntry('ambMessages.getAttachment'),
	'ambMessages.getAttachmentContent': birdSchemaEntry(
		'ambMessages.getAttachmentContent',
	),
	'ambMessages.list': birdSchemaEntry('ambMessages.list'),
	'ambMessages.listEvents': birdSchemaEntry('ambMessages.listEvents'),
	'ambRoutingRules.create': birdSchemaEntry('ambRoutingRules.create'),
	'ambRoutingRules.delete': birdSchemaEntry('ambRoutingRules.delete'),
	'ambRoutingRules.get': birdSchemaEntry('ambRoutingRules.get'),
	'ambRoutingRules.list': birdSchemaEntry('ambRoutingRules.list'),
	'ambRoutingRules.update': birdSchemaEntry('ambRoutingRules.update'),
	'ambStats.getByBusiness': birdSchemaEntry('ambStats.getByBusiness'),
	'ambStats.getByCategory': birdSchemaEntry('ambStats.getByCategory'),
	'ambStats.getByErrorCode': birdSchemaEntry('ambStats.getByErrorCode'),
	'ambStats.getByGroup': birdSchemaEntry('ambStats.getByGroup'),
	'ambStats.getByIntent': birdSchemaEntry('ambStats.getByIntent'),
	'ambStats.getByMessageKind': birdSchemaEntry('ambStats.getByMessageKind'),
	'ambStats.getByTag': birdSchemaEntry('ambStats.getByTag'),
	'ambStats.getConversationStatsDaily': birdSchemaEntry(
		'ambStats.getConversationStatsDaily',
	),
	'ambStats.getConversationStatsHourly': birdSchemaEntry(
		'ambStats.getConversationStatsHourly',
	),
	'ambStats.getConversationStatsSummary': birdSchemaEntry(
		'ambStats.getConversationStatsSummary',
	),
	'ambStats.getDaily': birdSchemaEntry('ambStats.getDaily'),
	'ambStats.getHourly': birdSchemaEntry('ambStats.getHourly'),
	'ambStats.getInboundStatsByBusiness': birdSchemaEntry(
		'ambStats.getInboundStatsByBusiness',
	),
	'ambStats.getInboundStatsByIntent': birdSchemaEntry(
		'ambStats.getInboundStatsByIntent',
	),
	'ambStats.getInboundStatsDaily': birdSchemaEntry(
		'ambStats.getInboundStatsDaily',
	),
	'ambStats.getInboundStatsHourly': birdSchemaEntry(
		'ambStats.getInboundStatsHourly',
	),
	'ambStats.getInboundStatsSummary': birdSchemaEntry(
		'ambStats.getInboundStatsSummary',
	),
	'ambStats.getSummary': birdSchemaEntry('ambStats.getSummary'),
	'ambSuppressions.create': birdSchemaEntry('ambSuppressions.create'),
	'ambSuppressions.delete': birdSchemaEntry('ambSuppressions.delete'),
	'ambSuppressions.get': birdSchemaEntry('ambSuppressions.get'),
	'ambSuppressions.list': birdSchemaEntry('ambSuppressions.list'),
	'ambTemplates.get': birdSchemaEntry('ambTemplates.get'),
	'ambTemplates.getVersion': birdSchemaEntry('ambTemplates.getVersion'),
	'ambTemplates.getVersionLanguage': birdSchemaEntry(
		'ambTemplates.getVersionLanguage',
	),
	'ambTemplates.list': birdSchemaEntry('ambTemplates.list'),
	'ambTemplates.listVersionLanguages': birdSchemaEntry(
		'ambTemplates.listVersionLanguages',
	),
	'ambTemplates.listVersions': birdSchemaEntry('ambTemplates.listVersions'),
	'assetFolders.create': birdSchemaEntry('assetFolders.create'),
	'assetFolders.delete': birdSchemaEntry('assetFolders.delete'),
	'assetFolders.get': birdSchemaEntry('assetFolders.get'),
	'assetFolders.list': birdSchemaEntry('assetFolders.list'),
	'assetFolders.update': birdSchemaEntry('assetFolders.update'),
	'assetUploads.cancelSession': birdSchemaEntry('assetUploads.cancelSession'),
	'assetUploads.createBrowserHandoff': birdSchemaEntry(
		'assetUploads.createBrowserHandoff',
	),
	'assetUploads.createInstruction': birdSchemaEntry(
		'assetUploads.createInstruction',
	),
	'assetUploads.createSession': birdSchemaEntry('assetUploads.createSession'),
	'assetUploads.getSession': birdSchemaEntry('assetUploads.getSession'),
	'assetUploads.publishSession': birdSchemaEntry('assetUploads.publishSession'),
	'assets.create': birdSchemaEntry('assets.create'),
	'assets.delete': birdSchemaEntry('assets.delete'),
	'assets.get': birdSchemaEntry('assets.get'),
	'assets.list': birdSchemaEntry('assets.list'),
	'assets.listReferences': birdSchemaEntry('assets.listReferences'),
	'assets.update': birdSchemaEntry('assets.update'),
	'attachments.createComplianceAttachment': birdSchemaEntry(
		'attachments.createComplianceAttachment',
	),
	'attachments.deleteComplianceAttachment': birdSchemaEntry(
		'attachments.deleteComplianceAttachment',
	),
	'attachments.getComplianceAttachment': birdSchemaEntry(
		'attachments.getComplianceAttachment',
	),
	'attachments.listComplianceAttachments': birdSchemaEntry(
		'attachments.listComplianceAttachments',
	),
	'billing.getAmbRatesExport': birdSchemaEntry('billing.getAmbRatesExport'),
	'billing.getEmailRatesExport': birdSchemaEntry('billing.getEmailRatesExport'),
	'billing.getLookupEmailRatesExport': birdSchemaEntry(
		'billing.getLookupEmailRatesExport',
	),
	'billing.getLookupPhoneNumberRatesExport': birdSchemaEntry(
		'billing.getLookupPhoneNumberRatesExport',
	),
	'billing.getMmsInboundRatesExport': birdSchemaEntry(
		'billing.getMmsInboundRatesExport',
	),
	'billing.getMmsOutboundRatesExport': birdSchemaEntry(
		'billing.getMmsOutboundRatesExport',
	),
	'billing.getSms10DlcRatesExport': birdSchemaEntry(
		'billing.getSms10DlcRatesExport',
	),
	'billing.getSmsInboundRatesExport': birdSchemaEntry(
		'billing.getSmsInboundRatesExport',
	),
	'billing.getSmsOutboundRatesExport': birdSchemaEntry(
		'billing.getSmsOutboundRatesExport',
	),
	'billing.getSmsSenderRatesExport': birdSchemaEntry(
		'billing.getSmsSenderRatesExport',
	),
	'billing.getVoiceFeatureRatesExport': birdSchemaEntry(
		'billing.getVoiceFeatureRatesExport',
	),
	'billing.getVoiceInboundRatesExport': birdSchemaEntry(
		'billing.getVoiceInboundRatesExport',
	),
	'billing.getVoiceOutboundRatePrefixes': birdSchemaEntry(
		'billing.getVoiceOutboundRatePrefixes',
	),
	'billing.getVoiceOutboundRatesExport': birdSchemaEntry(
		'billing.getVoiceOutboundRatesExport',
	),
	'billing.getWhatsappOutboundRatesExport': birdSchemaEntry(
		'billing.getWhatsappOutboundRatesExport',
	),
	'billing.listAmbRates': birdSchemaEntry('billing.listAmbRates'),
	'billing.listEmailRates': birdSchemaEntry('billing.listEmailRates'),
	'billing.listLookupEmailRates': birdSchemaEntry(
		'billing.listLookupEmailRates',
	),
	'billing.listLookupPhoneNumberRates': birdSchemaEntry(
		'billing.listLookupPhoneNumberRates',
	),
	'billing.listMmsInboundRates': birdSchemaEntry('billing.listMmsInboundRates'),
	'billing.listMmsOutboundRates': birdSchemaEntry(
		'billing.listMmsOutboundRates',
	),
	'billing.listNumberRates': birdSchemaEntry('billing.listNumberRates'),
	'billing.listOperatorNetworks': birdSchemaEntry(
		'billing.listOperatorNetworks',
	),
	'billing.listSms10DlcRates': birdSchemaEntry('billing.listSms10DlcRates'),
	'billing.listSmsInboundRates': birdSchemaEntry('billing.listSmsInboundRates'),
	'billing.listSmsOutboundRates': birdSchemaEntry(
		'billing.listSmsOutboundRates',
	),
	'billing.listSmsSenderRates': birdSchemaEntry('billing.listSmsSenderRates'),
	'billing.listVoiceFeatureRates': birdSchemaEntry(
		'billing.listVoiceFeatureRates',
	),
	'billing.listVoiceInboundRates': birdSchemaEntry(
		'billing.listVoiceInboundRates',
	),
	'billing.listVoiceOutboundRates': birdSchemaEntry(
		'billing.listVoiceOutboundRates',
	),
	'billing.listWallets': birdSchemaEntry('billing.listWallets'),
	'billing.listWhatsappOutboundRates': birdSchemaEntry(
		'billing.listWhatsappOutboundRates',
	),
	'compliance.createIdentity': birdSchemaEntry('compliance.createIdentity'),
	'compliance.createWorkspaceComplianceSubmission': birdSchemaEntry(
		'compliance.createWorkspaceComplianceSubmission',
	),
	'compliance.deleteIdentity': birdSchemaEntry('compliance.deleteIdentity'),
	'compliance.getDocumentTemplate': birdSchemaEntry(
		'compliance.getDocumentTemplate',
	),
	'compliance.getIdentity': birdSchemaEntry('compliance.getIdentity'),
	'compliance.getWorkspaceComplianceRequirements': birdSchemaEntry(
		'compliance.getWorkspaceComplianceRequirements',
	),
	'compliance.getWorkspaceComplianceSubmission': birdSchemaEntry(
		'compliance.getWorkspaceComplianceSubmission',
	),
	'compliance.listIdentities': birdSchemaEntry('compliance.listIdentities'),
	'compliance.sendWorkspaceComplianceSubmissionContactConfirmation':
		birdSchemaEntry(
			'compliance.sendWorkspaceComplianceSubmissionContactConfirmation',
		),
	'compliance.updateIdentity': birdSchemaEntry('compliance.updateIdentity'),
	'compliance.updateWorkspaceComplianceSubmission': birdSchemaEntry(
		'compliance.updateWorkspaceComplianceSubmission',
	),
	'docs.getPage': birdSchemaEntry('docs.getPage'),
	'docs.getSearch': birdSchemaEntry('docs.getSearch'),
	'domains.create': birdSchemaEntry('domains.create'),
	'domains.createReleaseTrackingDomain': birdSchemaEntry(
		'domains.createReleaseTrackingDomain',
	),
	'domains.createShareDomainDnsRecords': birdSchemaEntry(
		'domains.createShareDomainDnsRecords',
	),
	'domains.delete': birdSchemaEntry('domains.delete'),
	'domains.get': birdSchemaEntry('domains.get'),
	'domains.list': birdSchemaEntry('domains.list'),
	'domains.listEvents': birdSchemaEntry('domains.listEvents'),
	'domains.update': birdSchemaEntry('domains.update'),
	'domains.verify': birdSchemaEntry('domains.verify'),
	'emailAudiences.assignContacts': birdSchemaEntry(
		'emailAudiences.assignContacts',
	),
	'emailAudiences.create': birdSchemaEntry('emailAudiences.create'),
	'emailAudiences.createUnassignAudienceContacts': birdSchemaEntry(
		'emailAudiences.createUnassignAudienceContacts',
	),
	'emailAudiences.delete': birdSchemaEntry('emailAudiences.delete'),
	'emailAudiences.deleteUnassignAudienceContact': birdSchemaEntry(
		'emailAudiences.deleteUnassignAudienceContact',
	),
	'emailAudiences.get': birdSchemaEntry('emailAudiences.get'),
	'emailAudiences.getMembership': birdSchemaEntry(
		'emailAudiences.getMembership',
	),
	'emailAudiences.getMembershipStatistics': birdSchemaEntry(
		'emailAudiences.getMembershipStatistics',
	),
	'emailAudiences.list': birdSchemaEntry('emailAudiences.list'),
	'emailAudiences.listContacts': birdSchemaEntry('emailAudiences.listContacts'),
	'emailAudiences.update': birdSchemaEntry('emailAudiences.update'),
	'emailBlocks.create': birdSchemaEntry('emailBlocks.create'),
	'emailBlocks.createDuplicateEmailBlock': birdSchemaEntry(
		'emailBlocks.createDuplicateEmailBlock',
	),
	'emailBlocks.deleteLanguage': birdSchemaEntry('emailBlocks.deleteLanguage'),
	'emailBlocks.get': birdSchemaEntry('emailBlocks.get'),
	'emailBlocks.getLanguage': birdSchemaEntry('emailBlocks.getLanguage'),
	'emailBlocks.getRevision': birdSchemaEntry('emailBlocks.getRevision'),
	'emailBlocks.list': birdSchemaEntry('emailBlocks.list'),
	'emailBlocks.listLanguages': birdSchemaEntry('emailBlocks.listLanguages'),
	'emailBlocks.listRevisions': birdSchemaEntry('emailBlocks.listRevisions'),
	'emailBlocks.publish': birdSchemaEntry('emailBlocks.publish'),
	'emailBlocks.update': birdSchemaEntry('emailBlocks.update'),
	'emailBlocks.upsertLanguage': birdSchemaEntry('emailBlocks.upsertLanguage'),
	'emailBlocks.validateFragment': birdSchemaEntry(
		'emailBlocks.validateFragment',
	),
	'emailBroadcasts.cancel': birdSchemaEntry('emailBroadcasts.cancel'),
	'emailBroadcasts.create': birdSchemaEntry('emailBroadcasts.create'),
	'emailBroadcasts.delete': birdSchemaEntry('emailBroadcasts.delete'),
	'emailBroadcasts.get': birdSchemaEntry('emailBroadcasts.get'),
	'emailBroadcasts.getCounts': birdSchemaEntry('emailBroadcasts.getCounts'),
	'emailBroadcasts.getExport': birdSchemaEntry('emailBroadcasts.getExport'),
	'emailBroadcasts.getRecipientsExport': birdSchemaEntry(
		'emailBroadcasts.getRecipientsExport',
	),
	'emailBroadcasts.getSendQuota': birdSchemaEntry(
		'emailBroadcasts.getSendQuota',
	),
	'emailBroadcasts.list': birdSchemaEntry('emailBroadcasts.list'),
	'emailBroadcasts.listClickedLinks': birdSchemaEntry(
		'emailBroadcasts.listClickedLinks',
	),
	'emailBroadcasts.listEvents': birdSchemaEntry('emailBroadcasts.listEvents'),
	'emailBroadcasts.listRecipients': birdSchemaEntry(
		'emailBroadcasts.listRecipients',
	),
	'emailBroadcasts.preview': birdSchemaEntry('emailBroadcasts.preview'),
	'emailBroadcasts.resume': birdSchemaEntry('emailBroadcasts.resume'),
	'emailBroadcasts.send': birdSchemaEntry('emailBroadcasts.send'),
	'emailBroadcasts.sendTest': birdSchemaEntry('emailBroadcasts.sendTest'),
	'emailBroadcasts.update': birdSchemaEntry('emailBroadcasts.update'),
	'emailBroadcasts.validate': birdSchemaEntry('emailBroadcasts.validate'),
	'emailCompetitive.createWatchlistBrand': birdSchemaEntry(
		'emailCompetitive.createWatchlistBrand',
	),
	'emailCompetitive.deleteWatchlistBrand': birdSchemaEntry(
		'emailCompetitive.deleteWatchlistBrand',
	),
	'emailCompetitive.getBrand': birdSchemaEntry('emailCompetitive.getBrand'),
	'emailCompetitive.getBrandCampaign': birdSchemaEntry(
		'emailCompetitive.getBrandCampaign',
	),
	'emailCompetitive.getBrandCampaigns': birdSchemaEntry(
		'emailCompetitive.getBrandCampaigns',
	),
	'emailCompetitive.getBrandSendTime': birdSchemaEntry(
		'emailCompetitive.getBrandSendTime',
	),
	'emailCompetitive.getNotableCampaigns': birdSchemaEntry(
		'emailCompetitive.getNotableCampaigns',
	),
	'emailCompetitive.getVolumeSeries': birdSchemaEntry(
		'emailCompetitive.getVolumeSeries',
	),
	'emailCompetitive.getWatchlist': birdSchemaEntry(
		'emailCompetitive.getWatchlist',
	),
	'emailCompetitive.searchBrands': birdSchemaEntry(
		'emailCompetitive.searchBrands',
	),
	'emailContacts.create': birdSchemaEntry('emailContacts.create'),
	'emailContacts.createArchiveContactProperty': birdSchemaEntry(
		'emailContacts.createArchiveContactProperty',
	),
	'emailContacts.createBatch': birdSchemaEntry('emailContacts.createBatch'),
	'emailContacts.createProperty': birdSchemaEntry(
		'emailContacts.createProperty',
	),
	'emailContacts.createUnarchiveContactProperty': birdSchemaEntry(
		'emailContacts.createUnarchiveContactProperty',
	),
	'emailContacts.delete': birdSchemaEntry('emailContacts.delete'),
	'emailContacts.get': birdSchemaEntry('emailContacts.get'),
	'emailContacts.getProperty': birdSchemaEntry('emailContacts.getProperty'),
	'emailContacts.list': birdSchemaEntry('emailContacts.list'),
	'emailContacts.listProperties': birdSchemaEntry(
		'emailContacts.listProperties',
	),
	'emailContacts.update': birdSchemaEntry('emailContacts.update'),
	'emailContacts.updateProperty': birdSchemaEntry(
		'emailContacts.updateProperty',
	),
	'emailInboundAddresses.createAddress': birdSchemaEntry(
		'emailInboundAddresses.createAddress',
	),
	'emailInboundAddresses.deleteAddress': birdSchemaEntry(
		'emailInboundAddresses.deleteAddress',
	),
	'emailInboundAddresses.getAddress': birdSchemaEntry(
		'emailInboundAddresses.getAddress',
	),
	'emailInboundAddresses.list': birdSchemaEntry('emailInboundAddresses.list'),
	'emailInboundAddresses.updateAddress': birdSchemaEntry(
		'emailInboundAddresses.updateAddress',
	),
	'emailInboundMessages.get': birdSchemaEntry('emailInboundMessages.get'),
	'emailInboundMessages.getAttachment': birdSchemaEntry(
		'emailInboundMessages.getAttachment',
	),
	'emailInboundMessages.getBody': birdSchemaEntry(
		'emailInboundMessages.getBody',
	),
	'emailInboundMessages.getRaw': birdSchemaEntry('emailInboundMessages.getRaw'),
	'emailInboundMessages.list': birdSchemaEntry('emailInboundMessages.list'),
	'emailInboundMessages.listAttachments': birdSchemaEntry(
		'emailInboundMessages.listAttachments',
	),
	'emailInboundRoutes.create': birdSchemaEntry('emailInboundRoutes.create'),
	'emailInboundRoutes.delete': birdSchemaEntry('emailInboundRoutes.delete'),
	'emailInboundRoutes.get': birdSchemaEntry('emailInboundRoutes.get'),
	'emailInboundRoutes.list': birdSchemaEntry('emailInboundRoutes.list'),
	'emailInboundRoutes.update': birdSchemaEntry('emailInboundRoutes.update'),
	'emailInboxInsights.createSeedTest': birdSchemaEntry(
		'emailInboxInsights.createSeedTest',
	),
	'emailInboxInsights.getAuthentication': birdSchemaEntry(
		'emailInboxInsights.getAuthentication',
	),
	'emailInboxInsights.getBlocklists': birdSchemaEntry(
		'emailInboxInsights.getBlocklists',
	),
	'emailInboxInsights.getComplaints': birdSchemaEntry(
		'emailInboxInsights.getComplaints',
	),
	'emailInboxInsights.getDomains': birdSchemaEntry(
		'emailInboxInsights.getDomains',
	),
	'emailInboxInsights.getIndustryBenchmark': birdSchemaEntry(
		'emailInboxInsights.getIndustryBenchmark',
	),
	'emailInboxInsights.getPlacement': birdSchemaEntry(
		'emailInboxInsights.getPlacement',
	),
	'emailInboxInsights.getSeedTestConfiguration': birdSchemaEntry(
		'emailInboxInsights.getSeedTestConfiguration',
	),
	'emailInboxInsights.getSeedTests': birdSchemaEntry(
		'emailInboxInsights.getSeedTests',
	),
	'emailInboxInsights.getSpamTraps': birdSchemaEntry(
		'emailInboxInsights.getSpamTraps',
	),
	'emailInboxInsights.updateDomain': birdSchemaEntry(
		'emailInboxInsights.updateDomain',
	),
	'emailInboxInsights.upsertDomainMonitoring': birdSchemaEntry(
		'emailInboxInsights.upsertDomainMonitoring',
	),
	'emailMailboxes.createMailbox': birdSchemaEntry(
		'emailMailboxes.createMailbox',
	),
	'emailMailboxes.createMailboxForwardingAddress': birdSchemaEntry(
		'emailMailboxes.createMailboxForwardingAddress',
	),
	'emailMailboxes.createMailboxReceiveRule': birdSchemaEntry(
		'emailMailboxes.createMailboxReceiveRule',
	),
	'emailMailboxes.createRestoreMailbox': birdSchemaEntry(
		'emailMailboxes.createRestoreMailbox',
	),
	'emailMailboxes.deleteMailbox': birdSchemaEntry(
		'emailMailboxes.deleteMailbox',
	),
	'emailMailboxes.deleteMailboxReceiveRule': birdSchemaEntry(
		'emailMailboxes.deleteMailboxReceiveRule',
	),
	'emailMailboxes.getMailbox': birdSchemaEntry('emailMailboxes.getMailbox'),
	'emailMailboxes.getMailboxStats': birdSchemaEntry(
		'emailMailboxes.getMailboxStats',
	),
	'emailMailboxes.list': birdSchemaEntry('emailMailboxes.list'),
	'emailMailboxes.listMailboxReceiveRules': birdSchemaEntry(
		'emailMailboxes.listMailboxReceiveRules',
	),
	'emailMailboxes.resumeMailbox': birdSchemaEntry(
		'emailMailboxes.resumeMailbox',
	),
	'emailMailboxes.updateMailbox': birdSchemaEntry(
		'emailMailboxes.updateMailbox',
	),
	'emailMessages.cancel': birdSchemaEntry('emailMessages.cancel'),
	'emailMessages.createBatch': birdSchemaEntry('emailMessages.createBatch'),
	'emailMessages.get': birdSchemaEntry('emailMessages.get'),
	'emailMessages.getAttachment': birdSchemaEntry('emailMessages.getAttachment'),
	'emailMessages.getContent': birdSchemaEntry('emailMessages.getContent'),
	'emailMessages.list': birdSchemaEntry('emailMessages.list'),
	'emailMessages.listEvents': birdSchemaEntry('emailMessages.listEvents'),
	'emailMessages.listRecipients': birdSchemaEntry(
		'emailMessages.listRecipients',
	),
	'emailMessages.send': birdSchemaEntry('emailMessages.send'),
	'emailSeeding.cancelAutomaticSeedingRun': birdSchemaEntry(
		'emailSeeding.cancelAutomaticSeedingRun',
	),
	'emailSeeding.getAutomaticSeedingRun': birdSchemaEntry(
		'emailSeeding.getAutomaticSeedingRun',
	),
	'emailSeeding.getAutomaticSeedingSettings': birdSchemaEntry(
		'emailSeeding.getAutomaticSeedingSettings',
	),
	'emailSeeding.listAutomaticSeedingRuns': birdSchemaEntry(
		'emailSeeding.listAutomaticSeedingRuns',
	),
	'emailSeeding.listAutomaticSeedingSources': birdSchemaEntry(
		'emailSeeding.listAutomaticSeedingSources',
	),
	'emailSeeding.rotateAutomaticSeedingAddress': birdSchemaEntry(
		'emailSeeding.rotateAutomaticSeedingAddress',
	),
	'emailSeeding.updateAutomaticSeedingSettings': birdSchemaEntry(
		'emailSeeding.updateAutomaticSeedingSettings',
	),
	'emailSmtpConfigs.get': birdSchemaEntry('emailSmtpConfigs.get'),
	'emailSmtpConfigs.list': birdSchemaEntry('emailSmtpConfigs.list'),
	'emailSmtpConfigs.update': birdSchemaEntry('emailSmtpConfigs.update'),
	'emailStats.getByBounceCode': birdSchemaEntry('emailStats.getByBounceCode'),
	'emailStats.getByBrand': birdSchemaEntry('emailStats.getByBrand'),
	'emailStats.getByBroadcast': birdSchemaEntry('emailStats.getByBroadcast'),
	'emailStats.getByCategory': birdSchemaEntry('emailStats.getByCategory'),
	'emailStats.getByClient': birdSchemaEntry('emailStats.getByClient'),
	'emailStats.getByComplaintType': birdSchemaEntry(
		'emailStats.getByComplaintType',
	),
	'emailStats.getByLocation': birdSchemaEntry('emailStats.getByLocation'),
	'emailStats.getByMailboxProvider': birdSchemaEntry(
		'emailStats.getByMailboxProvider',
	),
	'emailStats.getByMailboxProviderRegion': birdSchemaEntry(
		'emailStats.getByMailboxProviderRegion',
	),
	'emailStats.getByRecipientDomain': birdSchemaEntry(
		'emailStats.getByRecipientDomain',
	),
	'emailStats.getBySendingDomain': birdSchemaEntry(
		'emailStats.getBySendingDomain',
	),
	'emailStats.getBySendingIp': birdSchemaEntry('emailStats.getBySendingIp'),
	'emailStats.getByTag': birdSchemaEntry('emailStats.getByTag'),
	'emailStats.getByTemplate': birdSchemaEntry('emailStats.getByTemplate'),
	'emailStats.getDaily': birdSchemaEntry('emailStats.getDaily'),
	'emailStats.getHealth': birdSchemaEntry('emailStats.getHealth'),
	'emailStats.getHourly': birdSchemaEntry('emailStats.getHourly'),
	'emailStats.getQuery': birdSchemaEntry('emailStats.getQuery'),
	'emailStats.getSummary': birdSchemaEntry('emailStats.getSummary'),
	'emailSuppressions.create': birdSchemaEntry('emailSuppressions.create'),
	'emailSuppressions.delete': birdSchemaEntry('emailSuppressions.delete'),
	'emailSuppressions.get': birdSchemaEntry('emailSuppressions.get'),
	'emailSuppressions.list': birdSchemaEntry('emailSuppressions.list'),
	'emailTemplates.create': birdSchemaEntry('emailTemplates.create'),
	'emailTemplates.createDuplicateEmailTemplate': birdSchemaEntry(
		'emailTemplates.createDuplicateEmailTemplate',
	),
	'emailTemplates.createRollbackEmailTemplate': birdSchemaEntry(
		'emailTemplates.createRollbackEmailTemplate',
	),
	'emailTemplates.delete': birdSchemaEntry('emailTemplates.delete'),
	'emailTemplates.deleteLanguage': birdSchemaEntry(
		'emailTemplates.deleteLanguage',
	),
	'emailTemplates.deleteVersion': birdSchemaEntry(
		'emailTemplates.deleteVersion',
	),
	'emailTemplates.get': birdSchemaEntry('emailTemplates.get'),
	'emailTemplates.getLanguage': birdSchemaEntry('emailTemplates.getLanguage'),
	'emailTemplates.getParameters': birdSchemaEntry(
		'emailTemplates.getParameters',
	),
	'emailTemplates.getPreview': birdSchemaEntry('emailTemplates.getPreview'),
	'emailTemplates.getVersion': birdSchemaEntry('emailTemplates.getVersion'),
	'emailTemplates.list': birdSchemaEntry('emailTemplates.list'),
	'emailTemplates.listBroadcasts': birdSchemaEntry(
		'emailTemplates.listBroadcasts',
	),
	'emailTemplates.listVersionLanguages': birdSchemaEntry(
		'emailTemplates.listVersionLanguages',
	),
	'emailTemplates.listVersions': birdSchemaEntry('emailTemplates.listVersions'),
	'emailTemplates.submitVersion': birdSchemaEntry(
		'emailTemplates.submitVersion',
	),
	'emailTemplates.update': birdSchemaEntry('emailTemplates.update'),
	'emailTemplates.updateLanguage': birdSchemaEntry(
		'emailTemplates.updateLanguage',
	),
	'emailTemplates.upsertLanguage': birdSchemaEntry(
		'emailTemplates.upsertLanguage',
	),
	'emailThreads.cancelMailboxScheduledMessage': birdSchemaEntry(
		'emailThreads.cancelMailboxScheduledMessage',
	),
	'emailThreads.createMailboxMessage': birdSchemaEntry(
		'emailThreads.createMailboxMessage',
	),
	'emailThreads.createReplyEmailThreadMessage': birdSchemaEntry(
		'emailThreads.createReplyEmailThreadMessage',
	),
	'emailThreads.createRestoreEmailThread': birdSchemaEntry(
		'emailThreads.createRestoreEmailThread',
	),
	'emailThreads.delete': birdSchemaEntry('emailThreads.delete'),
	'emailThreads.deleteMessage': birdSchemaEntry('emailThreads.deleteMessage'),
	'emailThreads.get': birdSchemaEntry('emailThreads.get'),
	'emailThreads.getMailboxScheduledMessage': birdSchemaEntry(
		'emailThreads.getMailboxScheduledMessage',
	),
	'emailThreads.getMessage': birdSchemaEntry('emailThreads.getMessage'),
	'emailThreads.getMessageAttachment': birdSchemaEntry(
		'emailThreads.getMessageAttachment',
	),
	'emailThreads.getMessageBody': birdSchemaEntry('emailThreads.getMessageBody'),
	'emailThreads.getMessageRaw': birdSchemaEntry('emailThreads.getMessageRaw'),
	'emailThreads.list': birdSchemaEntry('emailThreads.list'),
	'emailThreads.listMailboxMessages': birdSchemaEntry(
		'emailThreads.listMailboxMessages',
	),
	'emailThreads.listMailboxScheduledMessages': birdSchemaEntry(
		'emailThreads.listMailboxScheduledMessages',
	),
	'emailThreads.listMessageAttachments': birdSchemaEntry(
		'emailThreads.listMessageAttachments',
	),
	'emailThreads.listMessages': birdSchemaEntry('emailThreads.listMessages'),
	'emailThreads.update': birdSchemaEntry('emailThreads.update'),
	'emailThreads.updateMessage': birdSchemaEntry('emailThreads.updateMessage'),
	'esimOffers.get': birdSchemaEntry('esimOffers.get'),
	'esimOffers.getRequirements': birdSchemaEntry('esimOffers.getRequirements'),
	'esimOffers.list': birdSchemaEntry('esimOffers.list'),
	'esimZones.get': birdSchemaEntry('esimZones.get'),
	'esimZones.list': birdSchemaEntry('esimZones.list'),
	'esims.cancelOrder': birdSchemaEntry('esims.cancelOrder'),
	'esims.cancelRecurringSubscription': birdSchemaEntry(
		'esims.cancelRecurringSubscription',
	),
	'esims.createAssignment': birdSchemaEntry('esims.createAssignment'),
	'esims.createDeliverEsimCredentials': birdSchemaEntry(
		'esims.createDeliverEsimCredentials',
	),
	'esims.createInstallLink': birdSchemaEntry('esims.createInstallLink'),
	'esims.createOrder': birdSchemaEntry('esims.createOrder'),
	'esims.createRecurringSubscription': birdSchemaEntry(
		'esims.createRecurringSubscription',
	),
	'esims.createSubscriber': birdSchemaEntry('esims.createSubscriber'),
	'esims.createSuspendEsim': birdSchemaEntry('esims.createSuspendEsim'),
	'esims.deleteInstallLink': birdSchemaEntry('esims.deleteInstallLink'),
	'esims.deletePackage': birdSchemaEntry('esims.deletePackage'),
	'esims.deleteReleaseEsim': birdSchemaEntry('esims.deleteReleaseEsim'),
	'esims.get': birdSchemaEntry('esims.get'),
	'esims.getAssignment': birdSchemaEntry('esims.getAssignment'),
	'esims.getCredentials': birdSchemaEntry('esims.getCredentials'),
	'esims.getOfferCheckoutOptions': birdSchemaEntry(
		'esims.getOfferCheckoutOptions',
	),
	'esims.getOfferRecurrence': birdSchemaEntry('esims.getOfferRecurrence'),
	'esims.getOrder': birdSchemaEntry('esims.getOrder'),
	'esims.getPackage': birdSchemaEntry('esims.getPackage'),
	'esims.getRecurringSubscription': birdSchemaEntry(
		'esims.getRecurringSubscription',
	),
	'esims.getSettings': birdSchemaEntry('esims.getSettings'),
	'esims.getSubscriber': birdSchemaEntry('esims.getSubscriber'),
	'esims.list': birdSchemaEntry('esims.list'),
	'esims.listCompatibleOffers': birdSchemaEntry('esims.listCompatibleOffers'),
	'esims.listDeliveries': birdSchemaEntry('esims.listDeliveries'),
	'esims.listOrders': birdSchemaEntry('esims.listOrders'),
	'esims.listPackages': birdSchemaEntry('esims.listPackages'),
	'esims.listRecurringPeriods': birdSchemaEntry('esims.listRecurringPeriods'),
	'esims.listRecurringSubscriptions': birdSchemaEntry(
		'esims.listRecurringSubscriptions',
	),
	'esims.listSubscribers': birdSchemaEntry('esims.listSubscribers'),
	'esims.resume': birdSchemaEntry('esims.resume'),
	'esims.update': birdSchemaEntry('esims.update'),
	'esims.updateSettings': birdSchemaEntry('esims.updateSettings'),
	'labels.create': birdSchemaEntry('labels.create'),
	'labels.delete': birdSchemaEntry('labels.delete'),
	'labels.get': birdSchemaEntry('labels.get'),
	'labels.list': birdSchemaEntry('labels.list'),
	'labels.update': birdSchemaEntry('labels.update'),
	'lookup.createEmailLookup': birdSchemaEntry('lookup.createEmailLookup'),
	'lookup.createEmailLookupBatch': birdSchemaEntry(
		'lookup.createEmailLookupBatch',
	),
	'lookup.createPhoneNumberLookup': birdSchemaEntry(
		'lookup.createPhoneNumberLookup',
	),
	'lookup.getEmailLookup': birdSchemaEntry('lookup.getEmailLookup'),
	'lookup.getPhoneNumberLookup': birdSchemaEntry('lookup.getPhoneNumberLookup'),
	'numbers.cancelWorkspaceNumber': birdSchemaEntry(
		'numbers.cancelWorkspaceNumber',
	),
	'numbers.cancelWorkspaceNumberBulk': birdSchemaEntry(
		'numbers.cancelWorkspaceNumberBulk',
	),
	'numbers.createOrder': birdSchemaEntry('numbers.createOrder'),
	'numbers.createReleaseWorkspaceNumber': birdSchemaEntry(
		'numbers.createReleaseWorkspaceNumber',
	),
	'numbers.getAvailableNumber': birdSchemaEntry('numbers.getAvailableNumber'),
	'numbers.getOrder': birdSchemaEntry('numbers.getOrder'),
	'numbers.getWorkspaceNumber': birdSchemaEntry('numbers.getWorkspaceNumber'),
	'numbers.listAvailableNumbers': birdSchemaEntry(
		'numbers.listAvailableNumbers',
	),
	'numbers.listOrders': birdSchemaEntry('numbers.listOrders'),
	'numbers.listWorkspaceNumbers': birdSchemaEntry(
		'numbers.listWorkspaceNumbers',
	),
	'numbers.updateWorkspaceNumber': birdSchemaEntry(
		'numbers.updateWorkspaceNumber',
	),
	'preferences.create': birdSchemaEntry('preferences.create'),
	'preferences.delete': birdSchemaEntry('preferences.delete'),
	'preferences.get': birdSchemaEntry('preferences.get'),
	'preferences.list': birdSchemaEntry('preferences.list'),
	'preferences.listContactPreferences': birdSchemaEntry(
		'preferences.listContactPreferences',
	),
	'quotas.listWorkspaceQuotas': birdSchemaEntry('quotas.listWorkspaceQuotas'),
	'rateLimits.listWorkspaceRateLimits': birdSchemaEntry(
		'rateLimits.listWorkspaceRateLimits',
	),
	'realtimeApps.create': birdSchemaEntry('realtimeApps.create'),
	'realtimeApps.createKey': birdSchemaEntry('realtimeApps.createKey'),
	'realtimeApps.delete': birdSchemaEntry('realtimeApps.delete'),
	'realtimeApps.get': birdSchemaEntry('realtimeApps.get'),
	'realtimeApps.list': birdSchemaEntry('realtimeApps.list'),
	'realtimeApps.listKeys': birdSchemaEntry('realtimeApps.listKeys'),
	'realtimeApps.listRegions': birdSchemaEntry('realtimeApps.listRegions'),
	'realtimeApps.revokeKey': birdSchemaEntry('realtimeApps.revokeKey'),
	'realtimeApps.update': birdSchemaEntry('realtimeApps.update'),
	'smsKeywordRules.create': birdSchemaEntry('smsKeywordRules.create'),
	'smsKeywordRules.delete': birdSchemaEntry('smsKeywordRules.delete'),
	'smsKeywordRules.get': birdSchemaEntry('smsKeywordRules.get'),
	'smsKeywordRules.list': birdSchemaEntry('smsKeywordRules.list'),
	'smsKeywordRules.update': birdSchemaEntry('smsKeywordRules.update'),
	'smsMessages.createBatch': birdSchemaEntry('smsMessages.createBatch'),
	'smsMessages.get': birdSchemaEntry('smsMessages.get'),
	'smsMessages.getMedia': birdSchemaEntry('smsMessages.getMedia'),
	'smsMessages.list': birdSchemaEntry('smsMessages.list'),
	'smsMessages.listEvents': birdSchemaEntry('smsMessages.listEvents'),
	'smsMessages.send': birdSchemaEntry('smsMessages.send'),
	'smsMessagingProfiles.create': birdSchemaEntry('smsMessagingProfiles.create'),
	'smsMessagingProfiles.delete': birdSchemaEntry('smsMessagingProfiles.delete'),
	'smsMessagingProfiles.get': birdSchemaEntry('smsMessagingProfiles.get'),
	'smsMessagingProfiles.list': birdSchemaEntry('smsMessagingProfiles.list'),
	'smsMessagingProfiles.update': birdSchemaEntry('smsMessagingProfiles.update'),
	'smsSenders.createWorkspaceSmsSender': birdSchemaEntry(
		'smsSenders.createWorkspaceSmsSender',
	),
	'smsSenders.createWorkspaceSmsSenderRegistration': birdSchemaEntry(
		'smsSenders.createWorkspaceSmsSenderRegistration',
	),
	'smsSenders.getWorkspaceSmsSender': birdSchemaEntry(
		'smsSenders.getWorkspaceSmsSender',
	),
	'smsSenders.listWorkspaceSmsSenderRequirements': birdSchemaEntry(
		'smsSenders.listWorkspaceSmsSenderRequirements',
	),
	'smsSenders.listWorkspaceSmsSenders': birdSchemaEntry(
		'smsSenders.listWorkspaceSmsSenders',
	),
	'smsStats.getByCarrier': birdSchemaEntry('smsStats.getByCarrier'),
	'smsStats.getByCategory': birdSchemaEntry('smsStats.getByCategory'),
	'smsStats.getByContentType': birdSchemaEntry('smsStats.getByContentType'),
	'smsStats.getByCostCenter': birdSchemaEntry('smsStats.getByCostCenter'),
	'smsStats.getByCountry': birdSchemaEntry('smsStats.getByCountry'),
	'smsStats.getByErrorCode': birdSchemaEntry('smsStats.getByErrorCode'),
	'smsStats.getByOriginator': birdSchemaEntry('smsStats.getByOriginator'),
	'smsStats.getByStatus': birdSchemaEntry('smsStats.getByStatus'),
	'smsStats.getByTag': birdSchemaEntry('smsStats.getByTag'),
	'smsStats.getDaily': birdSchemaEntry('smsStats.getDaily'),
	'smsStats.getHourly': birdSchemaEntry('smsStats.getHourly'),
	'smsStats.getInboundStatsByContentType': birdSchemaEntry(
		'smsStats.getInboundStatsByContentType',
	),
	'smsStats.getInboundStatsByCountry': birdSchemaEntry(
		'smsStats.getInboundStatsByCountry',
	),
	'smsStats.getInboundStatsByNumber': birdSchemaEntry(
		'smsStats.getInboundStatsByNumber',
	),
	'smsStats.getInboundStatsByOperator': birdSchemaEntry(
		'smsStats.getInboundStatsByOperator',
	),
	'smsStats.getInboundStatsDaily': birdSchemaEntry(
		'smsStats.getInboundStatsDaily',
	),
	'smsStats.getInboundStatsHourly': birdSchemaEntry(
		'smsStats.getInboundStatsHourly',
	),
	'smsStats.getInboundStatsSummary': birdSchemaEntry(
		'smsStats.getInboundStatsSummary',
	),
	'smsStats.getSummary': birdSchemaEntry('smsStats.getSummary'),
	'smsSuppressions.create': birdSchemaEntry('smsSuppressions.create'),
	'smsSuppressions.delete': birdSchemaEntry('smsSuppressions.delete'),
	'smsSuppressions.get': birdSchemaEntry('smsSuppressions.get'),
	'smsSuppressions.list': birdSchemaEntry('smsSuppressions.list'),
	'smsTemplates.get': birdSchemaEntry('smsTemplates.get'),
	'smsTemplates.getVersion': birdSchemaEntry('smsTemplates.getVersion'),
	'smsTemplates.getVersionLanguage': birdSchemaEntry(
		'smsTemplates.getVersionLanguage',
	),
	'smsTemplates.list': birdSchemaEntry('smsTemplates.list'),
	'smsTemplates.listVersionLanguages': birdSchemaEntry(
		'smsTemplates.listVersionLanguages',
	),
	'smsTemplates.listVersions': birdSchemaEntry('smsTemplates.listVersions'),
	'verifyVerifications.create': birdSchemaEntry('verifyVerifications.create'),
	'verifyVerifications.createCheck': birdSchemaEntry(
		'verifyVerifications.createCheck',
	),
	'verifyVerifications.createNextChannel': birdSchemaEntry(
		'verifyVerifications.createNextChannel',
	),
	'voiceCalls.create': birdSchemaEntry('voiceCalls.create'),
	'voiceCalls.getTranscript': birdSchemaEntry('voiceCalls.getTranscript'),
	'voiceCalls.listRecordings': birdSchemaEntry('voiceCalls.listRecordings'),
	'voiceDestinations.list': birdSchemaEntry('voiceDestinations.list'),
	'voiceDestinations.update': birdSchemaEntry('voiceDestinations.update'),
	'voiceLegs.get': birdSchemaEntry('voiceLegs.get'),
	'voiceLegs.getRecordingAudio': birdSchemaEntry('voiceLegs.getRecordingAudio'),
	'voiceLegs.list': birdSchemaEntry('voiceLegs.list'),
	'voiceNumbers.get': birdSchemaEntry('voiceNumbers.get'),
	'voiceNumbers.getSettings': birdSchemaEntry('voiceNumbers.getSettings'),
	'voiceNumbers.list': birdSchemaEntry('voiceNumbers.list'),
	'voiceNumbers.update': birdSchemaEntry('voiceNumbers.update'),
	'voiceNumbers.updateSettings': birdSchemaEntry('voiceNumbers.updateSettings'),
	'voiceRingGroups.create': birdSchemaEntry('voiceRingGroups.create'),
	'voiceRingGroups.createMember': birdSchemaEntry(
		'voiceRingGroups.createMember',
	),
	'voiceRingGroups.delete': birdSchemaEntry('voiceRingGroups.delete'),
	'voiceRingGroups.deleteMember': birdSchemaEntry(
		'voiceRingGroups.deleteMember',
	),
	'voiceRingGroups.get': birdSchemaEntry('voiceRingGroups.get'),
	'voiceRingGroups.list': birdSchemaEntry('voiceRingGroups.list'),
	'voiceRingGroups.listMembers': birdSchemaEntry('voiceRingGroups.listMembers'),
	'voiceRingGroups.update': birdSchemaEntry('voiceRingGroups.update'),
	'voiceTrunks.create': birdSchemaEntry('voiceTrunks.create'),
	'voiceTrunks.createGateway': birdSchemaEntry('voiceTrunks.createGateway'),
	'voiceTrunks.createSessionCredential': birdSchemaEntry(
		'voiceTrunks.createSessionCredential',
	),
	'voiceTrunks.delete': birdSchemaEntry('voiceTrunks.delete'),
	'voiceTrunks.deleteGateway': birdSchemaEntry('voiceTrunks.deleteGateway'),
	'voiceTrunks.get': birdSchemaEntry('voiceTrunks.get'),
	'voiceTrunks.getGateway': birdSchemaEntry('voiceTrunks.getGateway'),
	'voiceTrunks.list': birdSchemaEntry('voiceTrunks.list'),
	'voiceTrunks.listGateways': birdSchemaEntry('voiceTrunks.listGateways'),
	'voiceTrunks.update': birdSchemaEntry('voiceTrunks.update'),
	'voiceTrunks.updateGateway': birdSchemaEntry('voiceTrunks.updateGateway'),
	'voiceVerifiedNumbers.create': birdSchemaEntry('voiceVerifiedNumbers.create'),
	'voiceVerifiedNumbers.delete': birdSchemaEntry('voiceVerifiedNumbers.delete'),
	'voiceVerifiedNumbers.get': birdSchemaEntry('voiceVerifiedNumbers.get'),
	'voiceVerifiedNumbers.list': birdSchemaEntry('voiceVerifiedNumbers.list'),
	'voiceVerifiedNumbers.update': birdSchemaEntry('voiceVerifiedNumbers.update'),
	'voiceVerifiedNumbers.verify': birdSchemaEntry('voiceVerifiedNumbers.verify'),
	'webhooks.create': birdSchemaEntry('webhooks.create'),
	'webhooks.createCallbackReplay': birdSchemaEntry(
		'webhooks.createCallbackReplay',
	),
	'webhooks.createWorkspaceWebhookClientCertificateSigningRequest':
		birdSchemaEntry(
			'webhooks.createWorkspaceWebhookClientCertificateSigningRequest',
		),
	'webhooks.delete': birdSchemaEntry('webhooks.delete'),
	'webhooks.get': birdSchemaEntry('webhooks.get'),
	'webhooks.getWorkspaceWebhookClientCertificate': birdSchemaEntry(
		'webhooks.getWorkspaceWebhookClientCertificate',
	),
	'webhooks.list': birdSchemaEntry('webhooks.list'),
	'webhooks.listAttempts': birdSchemaEntry('webhooks.listAttempts'),
	'webhooks.listCallbackAttempts': birdSchemaEntry(
		'webhooks.listCallbackAttempts',
	),
	'webhooks.replay': birdSchemaEntry('webhooks.replay'),
	'webhooks.rotateCallbackSigningSecret': birdSchemaEntry(
		'webhooks.rotateCallbackSigningSecret',
	),
	'webhooks.rotateSecret': birdSchemaEntry('webhooks.rotateSecret'),
	'webhooks.submitWorkspaceWebhookClientCertificate': birdSchemaEntry(
		'webhooks.submitWorkspaceWebhookClientCertificate',
	),
	'webhooks.test': birdSchemaEntry('webhooks.test'),
	'webhooks.update': birdSchemaEntry('webhooks.update'),
	'webhooks.updateWorkspaceWebhookClientCertificate': birdSchemaEntry(
		'webhooks.updateWorkspaceWebhookClientCertificate',
	),
	'whatsappAgentNotifications.create': birdSchemaEntry(
		'whatsappAgentNotifications.create',
	),
	'whatsappAgentNotifications.get': birdSchemaEntry(
		'whatsappAgentNotifications.get',
	),
	'whatsappAgentNotifications.list': birdSchemaEntry(
		'whatsappAgentNotifications.list',
	),
	'whatsappBusinessAccounts.get': birdSchemaEntry(
		'whatsappBusinessAccounts.get',
	),
	'whatsappBusinessAccounts.getReachEstimate': birdSchemaEntry(
		'whatsappBusinessAccounts.getReachEstimate',
	),
	'whatsappBusinessAccounts.list': birdSchemaEntry(
		'whatsappBusinessAccounts.list',
	),
	'whatsappConversations.get': birdSchemaEntry('whatsappConversations.get'),
	'whatsappConversations.getMessage': birdSchemaEntry(
		'whatsappConversations.getMessage',
	),
	'whatsappConversations.list': birdSchemaEntry('whatsappConversations.list'),
	'whatsappConversations.listEvents': birdSchemaEntry(
		'whatsappConversations.listEvents',
	),
	'whatsappConversations.listMessages': birdSchemaEntry(
		'whatsappConversations.listMessages',
	),
	'whatsappConversations.update': birdSchemaEntry(
		'whatsappConversations.update',
	),
	'whatsappGroups.create': birdSchemaEntry('whatsappGroups.create'),
	'whatsappGroups.createApproveWhatsappGroupJoinRequests': birdSchemaEntry(
		'whatsappGroups.createApproveWhatsappGroupJoinRequests',
	),
	'whatsappGroups.createPinnedMessage': birdSchemaEntry(
		'whatsappGroups.createPinnedMessage',
	),
	'whatsappGroups.createRejectWhatsappGroupJoinRequests': birdSchemaEntry(
		'whatsappGroups.createRejectWhatsappGroupJoinRequests',
	),
	'whatsappGroups.delete': birdSchemaEntry('whatsappGroups.delete'),
	'whatsappGroups.deleteParticipant': birdSchemaEntry(
		'whatsappGroups.deleteParticipant',
	),
	'whatsappGroups.deletePinnedMessage': birdSchemaEntry(
		'whatsappGroups.deletePinnedMessage',
	),
	'whatsappGroups.get': birdSchemaEntry('whatsappGroups.get'),
	'whatsappGroups.list': birdSchemaEntry('whatsappGroups.list'),
	'whatsappGroups.listJoinRequests': birdSchemaEntry(
		'whatsappGroups.listJoinRequests',
	),
	'whatsappGroups.rotateInviteLink': birdSchemaEntry(
		'whatsappGroups.rotateInviteLink',
	),
	'whatsappGroups.update': birdSchemaEntry('whatsappGroups.update'),
	'whatsappKeywordRules.create': birdSchemaEntry('whatsappKeywordRules.create'),
	'whatsappKeywordRules.delete': birdSchemaEntry('whatsappKeywordRules.delete'),
	'whatsappKeywordRules.get': birdSchemaEntry('whatsappKeywordRules.get'),
	'whatsappKeywordRules.list': birdSchemaEntry('whatsappKeywordRules.list'),
	'whatsappKeywordRules.update': birdSchemaEntry('whatsappKeywordRules.update'),
	'whatsappMessages.createFile': birdSchemaEntry('whatsappMessages.createFile'),
	'whatsappMessages.deleteReaction': birdSchemaEntry(
		'whatsappMessages.deleteReaction',
	),
	'whatsappMessages.get': birdSchemaEntry('whatsappMessages.get'),
	'whatsappMessages.getFile': birdSchemaEntry('whatsappMessages.getFile'),
	'whatsappMessages.getFileContent': birdSchemaEntry(
		'whatsappMessages.getFileContent',
	),
	'whatsappMessages.getMedia': birdSchemaEntry('whatsappMessages.getMedia'),
	'whatsappMessages.list': birdSchemaEntry('whatsappMessages.list'),
	'whatsappMessages.listEvents': birdSchemaEntry('whatsappMessages.listEvents'),
	'whatsappMessages.listReactionEvents': birdSchemaEntry(
		'whatsappMessages.listReactionEvents',
	),
	'whatsappMessages.send': birdSchemaEntry('whatsappMessages.send'),
	'whatsappMessages.sendReadReceipt': birdSchemaEntry(
		'whatsappMessages.sendReadReceipt',
	),
	'whatsappMessages.upsertReaction': birdSchemaEntry(
		'whatsappMessages.upsertReaction',
	),
	'whatsappNumbers.create': birdSchemaEntry('whatsappNumbers.create'),
	'whatsappNumbers.createOrganizationWorkspaceWhatsappNumber': birdSchemaEntry(
		'whatsappNumbers.createOrganizationWorkspaceWhatsappNumber',
	),
	'whatsappNumbers.delete': birdSchemaEntry('whatsappNumbers.delete'),
	'whatsappNumbers.get': birdSchemaEntry('whatsappNumbers.get'),
	'whatsappNumbers.getProfile': birdSchemaEntry('whatsappNumbers.getProfile'),
	'whatsappNumbers.list': birdSchemaEntry('whatsappNumbers.list'),
	'whatsappNumbers.listEvents': birdSchemaEntry('whatsappNumbers.listEvents'),
	'whatsappNumbers.update': birdSchemaEntry('whatsappNumbers.update'),
	'whatsappStats.getByCountry': birdSchemaEntry('whatsappStats.getByCountry'),
	'whatsappStats.getByErrorCode': birdSchemaEntry(
		'whatsappStats.getByErrorCode',
	),
	'whatsappStats.getByPhoneNumber': birdSchemaEntry(
		'whatsappStats.getByPhoneNumber',
	),
	'whatsappStats.getByTag': birdSchemaEntry('whatsappStats.getByTag'),
	'whatsappStats.getByTemplate': birdSchemaEntry('whatsappStats.getByTemplate'),
	'whatsappStats.getByTemplateCategory': birdSchemaEntry(
		'whatsappStats.getByTemplateCategory',
	),
	'whatsappStats.getDaily': birdSchemaEntry('whatsappStats.getDaily'),
	'whatsappStats.getHourly': birdSchemaEntry('whatsappStats.getHourly'),
	'whatsappStats.getInboundStatsByAd': birdSchemaEntry(
		'whatsappStats.getInboundStatsByAd',
	),
	'whatsappStats.getInboundStatsByPhoneNumber': birdSchemaEntry(
		'whatsappStats.getInboundStatsByPhoneNumber',
	),
	'whatsappStats.getInboundStatsByPost': birdSchemaEntry(
		'whatsappStats.getInboundStatsByPost',
	),
	'whatsappStats.getInboundStatsDaily': birdSchemaEntry(
		'whatsappStats.getInboundStatsDaily',
	),
	'whatsappStats.getInboundStatsHourly': birdSchemaEntry(
		'whatsappStats.getInboundStatsHourly',
	),
	'whatsappStats.getInboundStatsSummary': birdSchemaEntry(
		'whatsappStats.getInboundStatsSummary',
	),
	'whatsappStats.getSummary': birdSchemaEntry('whatsappStats.getSummary'),
	'whatsappSuppressions.create': birdSchemaEntry('whatsappSuppressions.create'),
	'whatsappSuppressions.delete': birdSchemaEntry('whatsappSuppressions.delete'),
	'whatsappSuppressions.get': birdSchemaEntry('whatsappSuppressions.get'),
	'whatsappSuppressions.list': birdSchemaEntry('whatsappSuppressions.list'),
	'whatsappTemplates.create': birdSchemaEntry('whatsappTemplates.create'),
	'whatsappTemplates.createDiscardWhatsappTemplateLanguageEdits':
		birdSchemaEntry(
			'whatsappTemplates.createDiscardWhatsappTemplateLanguageEdits',
		),
	'whatsappTemplates.createDraft': birdSchemaEntry(
		'whatsappTemplates.createDraft',
	),
	'whatsappTemplates.createDuplicateWhatsappTemplate': birdSchemaEntry(
		'whatsappTemplates.createDuplicateWhatsappTemplate',
	),
	'whatsappTemplates.delete': birdSchemaEntry('whatsappTemplates.delete'),
	'whatsappTemplates.deleteLanguage': birdSchemaEntry(
		'whatsappTemplates.deleteLanguage',
	),
	'whatsappTemplates.deleteVersion': birdSchemaEntry(
		'whatsappTemplates.deleteVersion',
	),
	'whatsappTemplates.get': birdSchemaEntry('whatsappTemplates.get'),
	'whatsappTemplates.getVersion': birdSchemaEntry(
		'whatsappTemplates.getVersion',
	),
	'whatsappTemplates.getVersionLanguage': birdSchemaEntry(
		'whatsappTemplates.getVersionLanguage',
	),
	'whatsappTemplates.list': birdSchemaEntry('whatsappTemplates.list'),
	'whatsappTemplates.listEvents': birdSchemaEntry(
		'whatsappTemplates.listEvents',
	),
	'whatsappTemplates.listVersionLanguages': birdSchemaEntry(
		'whatsappTemplates.listVersionLanguages',
	),
	'whatsappTemplates.listVersions': birdSchemaEntry(
		'whatsappTemplates.listVersions',
	),
	'whatsappTemplates.submitVersion': birdSchemaEntry(
		'whatsappTemplates.submitVersion',
	),
	'whatsappTemplates.update': birdSchemaEntry('whatsappTemplates.update'),
	'whatsappTemplates.upsertLanguage': birdSchemaEntry(
		'whatsappTemplates.upsertLanguage',
	),
	'workspaces.create': birdSchemaEntry('workspaces.create'),
	'workspaces.delete': birdSchemaEntry('workspaces.delete'),
	'workspaces.get': birdSchemaEntry('workspaces.get'),
	'workspaces.getCurrent': birdSchemaEntry('workspaces.getCurrent'),
	'workspaces.list': birdSchemaEntry('workspaces.list'),
	'workspaces.update': birdSchemaEntry('workspaces.update'),
} satisfies RequiredPluginEndpointSchemas<typeof birdEndpointsNested>;

export const birdEndpointMeta = {
	'accessRestrictions.createWorkspaceMtlsCertificateAuthority': {
		riskLevel: 'destructive',
		description: 'Add an mTLS certificate authority.',
	},
	'accessRestrictions.deleteWorkspaceMtlsCertificateAuthority': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove an mTLS certificate authority.',
	},
	'accessRestrictions.getWorkspaceMtlsCertificateAuthority': {
		riskLevel: 'read',
		description: 'Get an mTLS certificate authority.',
	},
	'accessRestrictions.getWorkspaceMtlsSettings': {
		riskLevel: 'read',
		description: 'Get the mTLS settings.',
	},
	'accessRestrictions.listWorkspaceMtlsCertificateAuthorities': {
		riskLevel: 'read',
		description: 'List mTLS certificate authorities.',
	},
	'accessRestrictions.updateWorkspaceMtlsSettings': {
		riskLevel: 'destructive',
		description: 'Update the mTLS settings.',
	},
	'ambBusinessAccounts.create': {
		riskLevel: 'write',
		description: 'Create an Apple Messages for Business record.',
	},
	'ambBusinessAccounts.createRestoreAmbBusinessAccount': {
		riskLevel: 'write',
		description: 'Reconnect an Apple business account.',
	},
	'ambBusinessAccounts.createSubmission': {
		riskLevel: 'write',
		description: 'Submit an Apple Messages for Business business for review.',
	},
	'ambBusinessAccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disconnect an Apple business account.',
	},
	'ambBusinessAccounts.get': {
		riskLevel: 'read',
		description: 'Get an Apple Messages for Business record.',
	},
	'ambBusinessAccounts.getChannelSettings': {
		riskLevel: 'read',
		description: 'Get Apple Messages for Business channel settings.',
	},
	'ambBusinessAccounts.list': {
		riskLevel: 'read',
		description: 'List Apple Messages for Business records.',
	},
	'ambBusinessAccounts.listEvents': {
		riskLevel: 'read',
		description: 'List Apple business account events.',
	},
	'ambBusinessAccounts.listSubmissions': {
		riskLevel: 'read',
		description: 'List Apple Messages for Business submissions.',
	},
	'ambBusinessAccounts.update': {
		riskLevel: 'write',
		description: 'Update an Apple Messages for Business record.',
	},
	'ambBusinessAccounts.updateChannelSettings': {
		riskLevel: 'write',
		description: 'Update Apple Messages for Business channel settings.',
	},
	'ambConversations.createAuthentication': {
		riskLevel: 'write',
		description: 'Request conversation authentication.',
	},
	'ambConversations.createTyping': {
		riskLevel: 'destructive',
		description: 'Send a typing indicator.',
	},
	'ambConversations.get': {
		riskLevel: 'read',
		description: 'Get a conversation using the Bird API.',
	},
	'ambConversations.getAuthentication': {
		riskLevel: 'read',
		description: 'Get an authentication request.',
	},
	'ambConversations.list': {
		riskLevel: 'read',
		description: 'List conversations using the Bird API.',
	},
	'ambConversations.listMessages': {
		riskLevel: 'read',
		description: 'List messages in a conversation.',
	},
	'ambConversations.update': {
		riskLevel: 'write',
		description: 'Update a conversation.',
	},
	'ambMessages.create': {
		riskLevel: 'destructive',
		description: 'Send a message using the Bird API.',
	},
	'ambMessages.createAttachment': {
		riskLevel: 'destructive',
		description: 'Upload an attachment.',
	},
	'ambMessages.get': {
		riskLevel: 'read',
		description: 'Get a message using the Bird API.',
	},
	'ambMessages.getAMBMessageAttachment': {
		riskLevel: 'read',
		description: 'Get a message attachment.',
	},
	'ambMessages.getAttachment': {
		riskLevel: 'read',
		description: 'Get an attachment using the Bird API.',
	},
	'ambMessages.getAttachmentContent': {
		riskLevel: 'read',
		description: 'Download an attachment.',
	},
	'ambMessages.list': {
		riskLevel: 'read',
		description: 'List messages using the Bird API.',
	},
	'ambMessages.listEvents': {
		riskLevel: 'read',
		description: 'List events for a message.',
	},
	'ambRoutingRules.create': {
		riskLevel: 'write',
		description: 'Create an Apple Messages for Business routing rule.',
	},
	'ambRoutingRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an Apple Messages for Business routing rule.',
	},
	'ambRoutingRules.get': {
		riskLevel: 'read',
		description: 'Get an Apple Messages for Business routing rule.',
	},
	'ambRoutingRules.list': {
		riskLevel: 'read',
		description: 'List Apple Messages for Business routing rules.',
	},
	'ambRoutingRules.update': {
		riskLevel: 'write',
		description: 'Update an Apple Messages for Business routing rule.',
	},
	'ambStats.getByBusiness': {
		riskLevel: 'read',
		description:
			'Get outbound Apple Messages for Business statistics by business.',
	},
	'ambStats.getByCategory': {
		riskLevel: 'read',
		description:
			'Get outbound Apple Messages for Business statistics by category.',
	},
	'ambStats.getByErrorCode': {
		riskLevel: 'read',
		description:
			'Get outbound Apple Messages for Business statistics by error code.',
	},
	'ambStats.getByGroup': {
		riskLevel: 'read',
		description:
			'Get outbound Apple Messages for Business statistics by group.',
	},
	'ambStats.getByIntent': {
		riskLevel: 'read',
		description:
			'Get outbound Apple Messages for Business statistics by intent.',
	},
	'ambStats.getByMessageKind': {
		riskLevel: 'read',
		description:
			'Get outbound Apple Messages for Business statistics by message kind.',
	},
	'ambStats.getByTag': {
		riskLevel: 'read',
		description: 'Get outbound Apple Messages for Business statistics by tag.',
	},
	'ambStats.getConversationStatsDaily': {
		riskLevel: 'read',
		description:
			'Get daily Apple Messages for Business conversation statistics.',
	},
	'ambStats.getConversationStatsHourly': {
		riskLevel: 'read',
		description:
			'Get hourly Apple Messages for Business conversation statistics.',
	},
	'ambStats.getConversationStatsSummary': {
		riskLevel: 'read',
		description:
			'Get aggregate Apple Messages for Business conversation statistics.',
	},
	'ambStats.getDaily': {
		riskLevel: 'read',
		description: 'Get daily outbound Apple Messages for Business statistics.',
	},
	'ambStats.getHourly': {
		riskLevel: 'read',
		description: 'Get hourly outbound Apple Messages for Business statistics.',
	},
	'ambStats.getInboundStatsByBusiness': {
		riskLevel: 'read',
		description:
			'Get inbound Apple Messages for Business statistics by business.',
	},
	'ambStats.getInboundStatsByIntent': {
		riskLevel: 'read',
		description:
			'Get inbound Apple Messages for Business statistics by intent.',
	},
	'ambStats.getInboundStatsDaily': {
		riskLevel: 'read',
		description: 'Get daily inbound Apple Messages for Business statistics.',
	},
	'ambStats.getInboundStatsHourly': {
		riskLevel: 'read',
		description: 'Get hourly inbound Apple Messages for Business statistics.',
	},
	'ambStats.getInboundStatsSummary': {
		riskLevel: 'read',
		description:
			'Get aggregate inbound Apple Messages for Business statistics.',
	},
	'ambStats.getSummary': {
		riskLevel: 'read',
		description:
			'Get aggregate outbound Apple Messages for Business statistics.',
	},
	'ambSuppressions.create': {
		riskLevel: 'write',
		description: 'Create an Apple Messages for Business suppression.',
	},
	'ambSuppressions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'End an Apple Messages for Business suppression.',
	},
	'ambSuppressions.get': {
		riskLevel: 'read',
		description: 'Get an Apple Messages for Business suppression.',
	},
	'ambSuppressions.list': {
		riskLevel: 'read',
		description: 'List Apple Messages for Business suppressions.',
	},
	'ambTemplates.get': {
		riskLevel: 'read',
		description: 'Get an Apple Messages template.',
	},
	'ambTemplates.getVersion': {
		riskLevel: 'read',
		description: 'Get an Apple Messages template version.',
	},
	'ambTemplates.getVersionLanguage': {
		riskLevel: 'read',
		description: "Get an Apple Messages template version's language.",
	},
	'ambTemplates.list': {
		riskLevel: 'read',
		description: 'List Apple Messages templates.',
	},
	'ambTemplates.listVersionLanguages': {
		riskLevel: 'read',
		description: "List an Apple Messages template version's languages.",
	},
	'ambTemplates.listVersions': {
		riskLevel: 'read',
		description: "List an Apple Messages template's versions.",
	},
	'assetFolders.create': {
		riskLevel: 'write',
		description: 'Create a folder in the media library.',
	},
	'assetFolders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a folder and move its contents up.',
	},
	'assetFolders.get': {
		riskLevel: 'read',
		description: 'Get a media-library folder by ID.',
	},
	'assetFolders.list': {
		riskLevel: 'read',
		description: 'List workspace media-library folders.',
	},
	'assetFolders.update': {
		riskLevel: 'write',
		description: 'Rename or move a media-library folder.',
	},
	'assetUploads.cancelSession': {
		riskLevel: 'write',
		description: 'Cancel a media-library upload.',
	},
	'assetUploads.createBrowserHandoff': {
		riskLevel: 'write',
		description: 'Open a browser fallback for a media upload.',
	},
	'assetUploads.createInstruction': {
		riskLevel: 'write',
		description: 'Refresh a media-library upload instruction.',
	},
	'assetUploads.createSession': {
		riskLevel: 'write',
		description: 'Create a media-library upload session.',
	},
	'assetUploads.getSession': {
		riskLevel: 'read',
		description: 'Get a media-library upload session.',
	},
	'assetUploads.publishSession': {
		riskLevel: 'destructive',
		description: 'Complete a media-library upload.',
	},
	'assets.create': {
		riskLevel: 'write',
		description: 'Create a media-library asset.',
	},
	'assets.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove an asset from the media library.',
	},
	'assets.get': {
		riskLevel: 'read',
		description: 'Get a media-library asset by ID.',
	},
	'assets.list': {
		riskLevel: 'read',
		description: 'List workspace media-library assets.',
	},
	'assets.listReferences': {
		riskLevel: 'read',
		description: 'List editable resources that use an asset.',
	},
	'assets.update': {
		riskLevel: 'write',
		description: 'Update asset metadata or folder placement.',
	},
	'attachments.createComplianceAttachment': {
		riskLevel: 'write',
		description: 'Create a registration attachment.',
	},
	'attachments.deleteComplianceAttachment': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a registration attachment.',
	},
	'attachments.getComplianceAttachment': {
		riskLevel: 'read',
		description: 'Get a registration attachment.',
	},
	'attachments.listComplianceAttachments': {
		riskLevel: 'read',
		description: 'List registration attachments.',
	},
	'billing.getAmbRatesExport': {
		riskLevel: 'read',
		description: 'Get Apple Messages for Business rates as CSV.',
	},
	'billing.getEmailRatesExport': {
		riskLevel: 'read',
		description: 'Get email rates as CSV.',
	},
	'billing.getLookupEmailRatesExport': {
		riskLevel: 'read',
		description: 'Get email lookup rates as CSV.',
	},
	'billing.getLookupPhoneNumberRatesExport': {
		riskLevel: 'read',
		description: 'Get phone number lookup rates as CSV.',
	},
	'billing.getMmsInboundRatesExport': {
		riskLevel: 'read',
		description: 'Get MMS receiving rates as CSV.',
	},
	'billing.getMmsOutboundRatesExport': {
		riskLevel: 'read',
		description: 'Get MMS sending rates as CSV.',
	},
	'billing.getSms10DlcRatesExport': {
		riskLevel: 'read',
		description: 'Get US 10DLC registration rates as CSV.',
	},
	'billing.getSmsInboundRatesExport': {
		riskLevel: 'read',
		description: 'Get SMS receiving rates as CSV.',
	},
	'billing.getSmsOutboundRatesExport': {
		riskLevel: 'read',
		description: 'Get SMS sending rates as CSV.',
	},
	'billing.getSmsSenderRatesExport': {
		riskLevel: 'read',
		description: 'Get SMS sender rates as CSV.',
	},
	'billing.getVoiceFeatureRatesExport': {
		riskLevel: 'read',
		description: 'Get call feature rates as CSV.',
	},
	'billing.getVoiceInboundRatesExport': {
		riskLevel: 'read',
		description: 'Get inbound call rates as CSV.',
	},
	'billing.getVoiceOutboundRatePrefixes': {
		riskLevel: 'read',
		description: 'Get the dialled prefixes of voice breakout codes as CSV.',
	},
	'billing.getVoiceOutboundRatesExport': {
		riskLevel: 'read',
		description: 'Get outbound call rates as CSV.',
	},
	'billing.getWhatsappOutboundRatesExport': {
		riskLevel: 'read',
		description: 'Get WhatsApp sending rates as CSV.',
	},
	'billing.listAmbRates': {
		riskLevel: 'read',
		description: 'List Apple Messages for Business rates.',
	},
	'billing.listEmailRates': {
		riskLevel: 'read',
		description: 'List email rates using the Bird API.',
	},
	'billing.listLookupEmailRates': {
		riskLevel: 'read',
		description: 'List email lookup rates.',
	},
	'billing.listLookupPhoneNumberRates': {
		riskLevel: 'read',
		description: 'List phone number lookup rates.',
	},
	'billing.listMmsInboundRates': {
		riskLevel: 'read',
		description: 'List MMS receiving rates.',
	},
	'billing.listMmsOutboundRates': {
		riskLevel: 'read',
		description: 'List MMS sending rates.',
	},
	'billing.listNumberRates': {
		riskLevel: 'read',
		description: 'List number rates using the Bird API.',
	},
	'billing.listOperatorNetworks': {
		riskLevel: 'read',
		description: 'List operator networks.',
	},
	'billing.listSms10DlcRates': {
		riskLevel: 'read',
		description: 'List US 10DLC registration rates.',
	},
	'billing.listSmsInboundRates': {
		riskLevel: 'read',
		description: 'List SMS receiving rates.',
	},
	'billing.listSmsOutboundRates': {
		riskLevel: 'read',
		description: 'List SMS sending rates.',
	},
	'billing.listSmsSenderRates': {
		riskLevel: 'read',
		description: 'List SMS sender rates.',
	},
	'billing.listVoiceFeatureRates': {
		riskLevel: 'read',
		description: 'List call feature rates.',
	},
	'billing.listVoiceInboundRates': {
		riskLevel: 'read',
		description: 'List inbound call rates.',
	},
	'billing.listVoiceOutboundRates': {
		riskLevel: 'read',
		description: 'List outbound call rates.',
	},
	'billing.listWallets': {
		riskLevel: 'read',
		description: 'List wallets using the Bird API.',
	},
	'billing.listWhatsappOutboundRates': {
		riskLevel: 'read',
		description: 'List WhatsApp sending rates.',
	},
	'compliance.createIdentity': {
		riskLevel: 'write',
		description: 'Create an identity using the Bird API.',
	},
	'compliance.createWorkspaceComplianceSubmission': {
		riskLevel: 'write',
		description: 'Create a registration submission.',
	},
	'compliance.deleteIdentity': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an identity using the Bird API.',
	},
	'compliance.getDocumentTemplate': {
		riskLevel: 'read',
		description: 'Get a blank registration form.',
	},
	'compliance.getIdentity': {
		riskLevel: 'read',
		description: 'Get an identity using the Bird API.',
	},
	'compliance.getWorkspaceComplianceRequirements': {
		riskLevel: 'read',
		description: 'Get what a registration needs.',
	},
	'compliance.getWorkspaceComplianceSubmission': {
		riskLevel: 'read',
		description: 'Get a submission using the Bird API.',
	},
	'compliance.listIdentities': {
		riskLevel: 'read',
		description: 'List identities using the Bird API.',
	},
	'compliance.sendWorkspaceComplianceSubmissionContactConfirmation': {
		riskLevel: 'destructive',
		description: "Send the contact's confirmation link again.",
	},
	'compliance.updateIdentity': {
		riskLevel: 'write',
		description: 'Update an identity name.',
	},
	'compliance.updateWorkspaceComplianceSubmission': {
		riskLevel: 'write',
		description: 'Update compliance answers.',
	},
	'docs.getPage': {
		riskLevel: 'read',
		description: 'Get a documentation page.',
	},
	'docs.getSearch': {
		riskLevel: 'read',
		description: 'Get documentation search results.',
	},
	'domains.create': {
		riskLevel: 'destructive',
		description: 'Create a sending domain.',
	},
	'domains.createReleaseTrackingDomain': {
		riskLevel: 'write',
		description: 'Release link tracking configuration.',
	},
	'domains.createShareDomainDnsRecords': {
		riskLevel: 'write',
		description: "Share a domain's DNS records by email.",
	},
	'domains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a sending domain.',
	},
	'domains.get': {
		riskLevel: 'read',
		description: 'Get a sending domain.',
	},
	'domains.list': {
		riskLevel: 'read',
		description: 'List sending domains.',
	},
	'domains.listEvents': {
		riskLevel: 'read',
		description: 'List domain events using the Bird API.',
	},
	'domains.update': {
		riskLevel: 'destructive',
		description: 'Update a sending domain.',
	},
	'domains.verify': {
		riskLevel: 'write',
		description: 'Verify a domain using the Bird API.',
	},
	'emailAudiences.assignContacts': {
		riskLevel: 'write',
		description: 'Assign contacts to an audience.',
	},
	'emailAudiences.create': {
		riskLevel: 'write',
		description: 'Create an audience using the Bird API.',
	},
	'emailAudiences.createUnassignAudienceContacts': {
		riskLevel: 'write',
		description: 'Unassign contacts from an audience.',
	},
	'emailAudiences.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an audience using the Bird API.',
	},
	'emailAudiences.deleteUnassignAudienceContact': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unassign a contact from an audience.',
	},
	'emailAudiences.get': {
		riskLevel: 'read',
		description: 'Get an audience using the Bird API.',
	},
	'emailAudiences.getMembership': {
		riskLevel: 'read',
		description: 'Get audience membership.',
	},
	'emailAudiences.getMembershipStatistics': {
		riskLevel: 'read',
		description: 'Get audience membership statistics.',
	},
	'emailAudiences.list': {
		riskLevel: 'read',
		description: 'List audiences using the Bird API.',
	},
	'emailAudiences.listContacts': {
		riskLevel: 'read',
		description: "List an audience's contacts.",
	},
	'emailAudiences.update': {
		riskLevel: 'write',
		description: 'Update an audience using the Bird API.',
	},
	'emailBlocks.create': {
		riskLevel: 'write',
		description: 'Create a reusable email block.',
	},
	'emailBlocks.createDuplicateEmailBlock': {
		riskLevel: 'write',
		description: 'Duplicate a reusable email block.',
	},
	'emailBlocks.deleteLanguage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a reusable block language.',
	},
	'emailBlocks.get': {
		riskLevel: 'read',
		description: 'Get a reusable email block.',
	},
	'emailBlocks.getLanguage': {
		riskLevel: 'read',
		description: 'Get a reusable block language.',
	},
	'emailBlocks.getRevision': {
		riskLevel: 'read',
		description: 'Get a published block revision.',
	},
	'emailBlocks.list': {
		riskLevel: 'read',
		description: 'List reusable email blocks.',
	},
	'emailBlocks.listLanguages': {
		riskLevel: 'read',
		description: 'List reusable block languages.',
	},
	'emailBlocks.listRevisions': {
		riskLevel: 'read',
		description: 'List published block revisions.',
	},
	'emailBlocks.publish': {
		riskLevel: 'destructive',
		description: 'Publish a reusable email block.',
	},
	'emailBlocks.update': {
		riskLevel: 'write',
		description: 'Update a reusable email block.',
	},
	'emailBlocks.upsertLanguage': {
		riskLevel: 'write',
		description: 'Upsert a reusable block language.',
	},
	'emailBlocks.validateFragment': {
		riskLevel: 'read',
		description: 'Validate a reusable email section.',
	},
	'emailBroadcasts.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a broadcast using the Bird API.',
	},
	'emailBroadcasts.create': {
		riskLevel: 'destructive',
		description: 'Create a broadcast using the Bird API.',
	},
	'emailBroadcasts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a broadcast using the Bird API.',
	},
	'emailBroadcasts.get': {
		riskLevel: 'read',
		description: 'Get a broadcast using the Bird API.',
	},
	'emailBroadcasts.getCounts': {
		riskLevel: 'read',
		description: "Get a broadcast's audience counts.",
	},
	'emailBroadcasts.getExport': {
		riskLevel: 'read',
		description: 'Export broadcasts as CSV.',
	},
	'emailBroadcasts.getRecipientsExport': {
		riskLevel: 'read',
		description: "Export a broadcast's recipients as CSV.",
	},
	'emailBroadcasts.getSendQuota': {
		riskLevel: 'read',
		description: 'Get the email send allowance for a broadcast.',
	},
	'emailBroadcasts.list': {
		riskLevel: 'read',
		description: 'List broadcasts using the Bird API.',
	},
	'emailBroadcasts.listClickedLinks': {
		riskLevel: 'read',
		description: "List a broadcast's clicked links.",
	},
	'emailBroadcasts.listEvents': {
		riskLevel: 'read',
		description: 'List events for a broadcast.',
	},
	'emailBroadcasts.listRecipients': {
		riskLevel: 'read',
		description: 'List recipients of a broadcast.',
	},
	'emailBroadcasts.preview': {
		riskLevel: 'read',
		description: 'Preview a broadcast for a contact.',
	},
	'emailBroadcasts.resume': {
		riskLevel: 'destructive',
		description: 'Resume a broadcast using the Bird API.',
	},
	'emailBroadcasts.send': {
		riskLevel: 'destructive',
		description: 'Send a broadcast using the Bird API.',
	},
	'emailBroadcasts.sendTest': {
		riskLevel: 'destructive',
		description: 'Send a rendered broadcast test.',
	},
	'emailBroadcasts.update': {
		riskLevel: 'destructive',
		description: 'Update a broadcast using the Bird API.',
	},
	'emailBroadcasts.validate': {
		riskLevel: 'read',
		description: 'Validate a broadcast.',
	},
	'emailCompetitive.createWatchlistBrand': {
		riskLevel: 'write',
		description: 'Add a competitor brand to the watchlist.',
	},
	'emailCompetitive.deleteWatchlistBrand': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a competitor brand from the watchlist.',
	},
	'emailCompetitive.getBrand': {
		riskLevel: 'read',
		description: "Get a watched brand's figures.",
	},
	'emailCompetitive.getBrandCampaign': {
		riskLevel: 'read',
		description: 'Get one campaign a watched brand sent.',
	},
	'emailCompetitive.getBrandCampaigns': {
		riskLevel: 'read',
		description: 'Get the campaigns a watched brand sent.',
	},
	'emailCompetitive.getBrandSendTime': {
		riskLevel: 'read',
		description: 'Get when a watched brand sends.',
	},
	'emailCompetitive.getNotableCampaigns': {
		riskLevel: 'read',
		description: 'Get the notable campaigns across watched brands.',
	},
	'emailCompetitive.getVolumeSeries': {
		riskLevel: 'read',
		description: 'Get send volume over time for watched brands.',
	},
	'emailCompetitive.getWatchlist': {
		riskLevel: 'read',
		description: 'Get the competitor watchlist with its latest figures.',
	},
	'emailCompetitive.searchBrands': {
		riskLevel: 'read',
		description: 'Search brands to add to the watchlist.',
	},
	'emailContacts.create': {
		riskLevel: 'write',
		description: 'Create a contact using the Bird API.',
	},
	'emailContacts.createArchiveContactProperty': {
		riskLevel: 'write',
		description: 'Archive a contact property.',
	},
	'emailContacts.createBatch': {
		riskLevel: 'write',
		description: 'Create or update contacts in bulk.',
	},
	'emailContacts.createProperty': {
		riskLevel: 'write',
		description: 'Create a contact property.',
	},
	'emailContacts.createUnarchiveContactProperty': {
		riskLevel: 'write',
		description: 'Unarchive a contact property.',
	},
	'emailContacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a contact using the Bird API.',
	},
	'emailContacts.get': {
		riskLevel: 'read',
		description: 'Get a contact using the Bird API.',
	},
	'emailContacts.getProperty': {
		riskLevel: 'read',
		description: 'Get a contact property.',
	},
	'emailContacts.list': {
		riskLevel: 'read',
		description: 'List contacts using the Bird API.',
	},
	'emailContacts.listProperties': {
		riskLevel: 'read',
		description: 'List contact properties.',
	},
	'emailContacts.update': {
		riskLevel: 'write',
		description: 'Update a contact using the Bird API.',
	},
	'emailContacts.updateProperty': {
		riskLevel: 'write',
		description: 'Update a contact property.',
	},
	'emailInboundAddresses.createAddress': {
		riskLevel: 'write',
		description: 'Create an inbound address.',
	},
	'emailInboundAddresses.deleteAddress': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an inbound address.',
	},
	'emailInboundAddresses.getAddress': {
		riskLevel: 'read',
		description: 'Get an inbound address.',
	},
	'emailInboundAddresses.list': {
		riskLevel: 'read',
		description: 'List inbound addresses.',
	},
	'emailInboundAddresses.updateAddress': {
		riskLevel: 'write',
		description: 'Update an inbound address.',
	},
	'emailInboundMessages.get': {
		riskLevel: 'read',
		description: 'Get a received email.',
	},
	'emailInboundMessages.getAttachment': {
		riskLevel: 'read',
		description: "Get a received email's attachment.",
	},
	'emailInboundMessages.getBody': {
		riskLevel: 'read',
		description: "Get a received email's body.",
	},
	'emailInboundMessages.getRaw': {
		riskLevel: 'read',
		description: "Get a received email's raw content.",
	},
	'emailInboundMessages.list': {
		riskLevel: 'read',
		description: 'List received emails.',
	},
	'emailInboundMessages.listAttachments': {
		riskLevel: 'read',
		description: "List a received email's attachments.",
	},
	'emailInboundRoutes.create': {
		riskLevel: 'write',
		description: 'Create an inbound route.',
	},
	'emailInboundRoutes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an inbound route.',
	},
	'emailInboundRoutes.get': {
		riskLevel: 'read',
		description: 'Get an inbound route.',
	},
	'emailInboundRoutes.list': {
		riskLevel: 'read',
		description: 'List inbound routes using the Bird API.',
	},
	'emailInboundRoutes.update': {
		riskLevel: 'write',
		description: 'Update an inbound route.',
	},
	'emailInboxInsights.createSeedTest': {
		riskLevel: 'write',
		description: 'Register a seed test and get its addresses.',
	},
	'emailInboxInsights.getAuthentication': {
		riskLevel: 'read',
		description: 'Get email authentication standing for a sending domain.',
	},
	'emailInboxInsights.getBlocklists': {
		riskLevel: 'read',
		description:
			"Check whether a sending domain's infrastructure is blocklisted.",
	},
	'emailInboxInsights.getComplaints': {
		riskLevel: 'read',
		description: 'Get the Google-reported spam rate for a sending domain.',
	},
	'emailInboxInsights.getDomains': {
		riskLevel: 'read',
		description: 'List sending domains and their Inbox Insights status.',
	},
	'emailInboxInsights.getIndustryBenchmark': {
		riskLevel: 'read',
		description: 'Get the industry placement benchmark for a sending domain.',
	},
	'emailInboxInsights.getPlacement': {
		riskLevel: 'read',
		description: 'Get inbox placement for a sending domain.',
	},
	'emailInboxInsights.getSeedTestConfiguration': {
		riskLevel: 'read',
		description: 'Get the choices available for a new seed test.',
	},
	'emailInboxInsights.getSeedTests': {
		riskLevel: 'read',
		description: 'Get seed tests for a sending domain.',
	},
	'emailInboxInsights.getSpamTraps': {
		riskLevel: 'read',
		description: 'Get spam-trap hits for a sending domain.',
	},
	'emailInboxInsights.updateDomain': {
		riskLevel: 'destructive',
		description: 'Switch Inbox Insights on or off for a sending domain.',
	},
	'emailInboxInsights.upsertDomainMonitoring': {
		riskLevel: 'destructive',
		description:
			"Switch Inbox Insights on for the workspace's main sending domain.",
	},
	'emailMailboxes.createMailbox': {
		riskLevel: 'write',
		description: 'Create a mailbox using the Bird API.',
	},
	'emailMailboxes.createMailboxForwardingAddress': {
		riskLevel: 'write',
		description: 'Create a mailbox forwarding address.',
	},
	'emailMailboxes.createMailboxReceiveRule': {
		riskLevel: 'write',
		description: 'Create a receive rule.',
	},
	'emailMailboxes.createRestoreMailbox': {
		riskLevel: 'write',
		description: 'Restore a deleted mailbox.',
	},
	'emailMailboxes.deleteMailbox': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a mailbox using the Bird API.',
	},
	'emailMailboxes.deleteMailboxReceiveRule': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a receive rule.',
	},
	'emailMailboxes.getMailbox': {
		riskLevel: 'read',
		description: 'Get a mailbox using the Bird API.',
	},
	'emailMailboxes.getMailboxStats': {
		riskLevel: 'read',
		description: 'Get mailbox email statistics.',
	},
	'emailMailboxes.list': {
		riskLevel: 'read',
		description: 'List mailboxes using the Bird API.',
	},
	'emailMailboxes.listMailboxReceiveRules': {
		riskLevel: 'read',
		description: 'List receive rules using the Bird API.',
	},
	'emailMailboxes.resumeMailbox': {
		riskLevel: 'destructive',
		description: 'Resume a suspended mailbox.',
	},
	'emailMailboxes.updateMailbox': {
		riskLevel: 'write',
		description: 'Update a mailbox using the Bird API.',
	},
	'emailMessages.cancel': {
		riskLevel: 'destructive',
		description: 'Cancel a scheduled message.',
	},
	'emailMessages.createBatch': {
		riskLevel: 'destructive',
		description: 'Create a batch of email messages.',
	},
	'emailMessages.get': {
		riskLevel: 'read',
		description: 'Get a message using the Bird API.',
	},
	'emailMessages.getAttachment': {
		riskLevel: 'read',
		description: 'Get a message attachment.',
	},
	'emailMessages.getContent': {
		riskLevel: 'read',
		description: 'Get stored message content.',
	},
	'emailMessages.list': {
		riskLevel: 'read',
		description: 'List messages using the Bird API.',
	},
	'emailMessages.listEvents': {
		riskLevel: 'read',
		description: 'List events for a message.',
	},
	'emailMessages.listRecipients': {
		riskLevel: 'read',
		description: 'List recipients of a message.',
	},
	'emailMessages.send': {
		riskLevel: 'destructive',
		description: 'Create an email message.',
	},
	'emailSeeding.cancelAutomaticSeedingRun': {
		riskLevel: 'write',
		description: 'Cancel a seeding run.',
	},
	'emailSeeding.getAutomaticSeedingRun': {
		riskLevel: 'read',
		description: 'Get a seeding run using the Bird API.',
	},
	'emailSeeding.getAutomaticSeedingSettings': {
		riskLevel: 'read',
		description: 'Get automatic seeding settings.',
	},
	'emailSeeding.listAutomaticSeedingRuns': {
		riskLevel: 'read',
		description: 'List seeding runs using the Bird API.',
	},
	'emailSeeding.listAutomaticSeedingSources': {
		riskLevel: 'read',
		description: 'List automatic seeding source observations.',
	},
	'emailSeeding.rotateAutomaticSeedingAddress': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Rotate the automatic seeding address.',
	},
	'emailSeeding.updateAutomaticSeedingSettings': {
		riskLevel: 'write',
		description: 'Update automatic seeding settings.',
	},
	'emailSmtpConfigs.get': {
		riskLevel: 'read',
		description: 'Get an SMTP config using the Bird API.',
	},
	'emailSmtpConfigs.list': {
		riskLevel: 'read',
		description: 'List SMTP configs using the Bird API.',
	},
	'emailSmtpConfigs.update': {
		riskLevel: 'write',
		description: 'Update the SMTP config for an API key.',
	},
	'emailStats.getByBounceCode': {
		riskLevel: 'read',
		description: 'Get bounces by SMTP error code.',
	},
	'emailStats.getByBrand': {
		riskLevel: 'read',
		description: 'Get statistics by Brand.',
	},
	'emailStats.getByBroadcast': {
		riskLevel: 'read',
		description: 'Get statistics by broadcast.',
	},
	'emailStats.getByCategory': {
		riskLevel: 'read',
		description: 'Get statistics by category.',
	},
	'emailStats.getByClient': {
		riskLevel: 'read',
		description: 'Get engagement by email client.',
	},
	'emailStats.getByComplaintType': {
		riskLevel: 'read',
		description: 'Get complaints by type.',
	},
	'emailStats.getByLocation': {
		riskLevel: 'read',
		description: 'Get engagement by location.',
	},
	'emailStats.getByMailboxProvider': {
		riskLevel: 'read',
		description: 'Get statistics by mailbox provider.',
	},
	'emailStats.getByMailboxProviderRegion': {
		riskLevel: 'read',
		description: 'Get statistics by mailbox provider region.',
	},
	'emailStats.getByRecipientDomain': {
		riskLevel: 'read',
		description: 'Get statistics by recipient domain.',
	},
	'emailStats.getBySendingDomain': {
		riskLevel: 'read',
		description: 'Get statistics by sending domain.',
	},
	'emailStats.getBySendingIp': {
		riskLevel: 'read',
		description: 'Get statistics by sending IP.',
	},
	'emailStats.getByTag': {
		riskLevel: 'read',
		description: 'Get statistics by tag.',
	},
	'emailStats.getByTemplate': {
		riskLevel: 'read',
		description: 'Get statistics by template.',
	},
	'emailStats.getDaily': {
		riskLevel: 'read',
		description: 'Get daily sending statistics.',
	},
	'emailStats.getHealth': {
		riskLevel: 'read',
		description: 'Get sending health and deliverability limits.',
	},
	'emailStats.getHourly': {
		riskLevel: 'read',
		description: 'Get hourly sending statistics.',
	},
	'emailStats.getQuery': {
		riskLevel: 'write',
		description: 'Query email delivery and engagement metrics.',
	},
	'emailStats.getSummary': {
		riskLevel: 'read',
		description: 'Get aggregate email statistics.',
	},
	'emailSuppressions.create': {
		riskLevel: 'write',
		description: 'Create an email suppression.',
	},
	'emailSuppressions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an email suppression.',
	},
	'emailSuppressions.get': {
		riskLevel: 'read',
		description: 'Get an email suppression.',
	},
	'emailSuppressions.list': {
		riskLevel: 'read',
		description: 'List email suppressions.',
	},
	'emailTemplates.create': {
		riskLevel: 'write',
		description: 'Create an email template.',
	},
	'emailTemplates.createDuplicateEmailTemplate': {
		riskLevel: 'write',
		description: 'Duplicate an email template.',
	},
	'emailTemplates.createRollbackEmailTemplate': {
		riskLevel: 'write',
		description: 'Roll back an email template.',
	},
	'emailTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an email template.',
	},
	'emailTemplates.deleteLanguage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete one language from a draft.',
	},
	'emailTemplates.deleteVersion': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an email template draft.',
	},
	'emailTemplates.get': {
		riskLevel: 'read',
		description: 'Get an email template.',
	},
	'emailTemplates.getLanguage': {
		riskLevel: 'read',
		description: 'Get one language of a version.',
	},
	'emailTemplates.getParameters': {
		riskLevel: 'read',
		description: 'Get published email template parameters.',
	},
	'emailTemplates.getPreview': {
		riskLevel: 'write',
		description: 'Get an email template preview.',
	},
	'emailTemplates.getVersion': {
		riskLevel: 'read',
		description: 'Get an email template version.',
	},
	'emailTemplates.list': {
		riskLevel: 'read',
		description: 'List email templates.',
	},
	'emailTemplates.listBroadcasts': {
		riskLevel: 'read',
		description: 'List the broadcasts blocking a template delete.',
	},
	'emailTemplates.listVersionLanguages': {
		riskLevel: 'read',
		description: "List a version's languages.",
	},
	'emailTemplates.listVersions': {
		riskLevel: 'read',
		description: 'List email template versions.',
	},
	'emailTemplates.submitVersion': {
		riskLevel: 'write',
		description: 'Submit an email template version.',
	},
	'emailTemplates.update': {
		riskLevel: 'write',
		description: 'Update an email template.',
	},
	'emailTemplates.updateLanguage': {
		riskLevel: 'write',
		description: 'Update one language of a draft.',
	},
	'emailTemplates.upsertLanguage': {
		riskLevel: 'write',
		description: 'Upsert one language of a draft.',
	},
	'emailThreads.cancelMailboxScheduledMessage': {
		riskLevel: 'destructive',
		description: 'Cancel a scheduled mailbox send.',
	},
	'emailThreads.createMailboxMessage': {
		riskLevel: 'write',
		description: 'Create a message from a mailbox.',
	},
	'emailThreads.createReplyEmailThreadMessage': {
		riskLevel: 'write',
		description: 'Reply to a thread message.',
	},
	'emailThreads.createRestoreEmailThread': {
		riskLevel: 'write',
		description: 'Restore a thread from trash.',
	},
	'emailThreads.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a thread using the Bird API.',
	},
	'emailThreads.deleteMessage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a message in a thread.',
	},
	'emailThreads.get': {
		riskLevel: 'read',
		description: 'Get a thread using the Bird API.',
	},
	'emailThreads.getMailboxScheduledMessage': {
		riskLevel: 'read',
		description: 'Get a scheduled mailbox send.',
	},
	'emailThreads.getMessage': {
		riskLevel: 'read',
		description: 'Get a message in a thread.',
	},
	'emailThreads.getMessageAttachment': {
		riskLevel: 'read',
		description: "Get a thread message's attachment.",
	},
	'emailThreads.getMessageBody': {
		riskLevel: 'read',
		description: "Get a thread message's original body.",
	},
	'emailThreads.getMessageRaw': {
		riskLevel: 'read',
		description: "Get a thread message's raw content.",
	},
	'emailThreads.list': {
		riskLevel: 'read',
		description: 'List threads using the Bird API.',
	},
	'emailThreads.listMailboxMessages': {
		riskLevel: 'read',
		description: "List a mailbox's messages.",
	},
	'emailThreads.listMailboxScheduledMessages': {
		riskLevel: 'read',
		description: 'List scheduled mailbox sends.',
	},
	'emailThreads.listMessageAttachments': {
		riskLevel: 'read',
		description: "List a thread message's attachments.",
	},
	'emailThreads.listMessages': {
		riskLevel: 'read',
		description: 'List messages in a thread.',
	},
	'emailThreads.update': {
		riskLevel: 'write',
		description: 'Update a thread using the Bird API.',
	},
	'emailThreads.updateMessage': {
		riskLevel: 'write',
		description: 'Update a message in a thread.',
	},
	'esimOffers.get': {
		riskLevel: 'read',
		description: 'Get an eSIM offer using the Bird API.',
	},
	'esimOffers.getRequirements': {
		riskLevel: 'read',
		description: 'Get country identification requirements for an eSIM offer.',
	},
	'esimOffers.list': {
		riskLevel: 'read',
		description: 'List eSIM offers using the Bird API.',
	},
	'esimZones.get': {
		riskLevel: 'read',
		description: 'Get an eSIM coverage zone.',
	},
	'esimZones.list': {
		riskLevel: 'read',
		description: 'List eSIM coverage zones.',
	},
	'esims.cancelOrder': {
		riskLevel: 'destructive',
		description: 'Cancel an unfunded order.',
	},
	'esims.cancelRecurringSubscription': {
		riskLevel: 'destructive',
		description: 'Cancel recurring eSIM renewal.',
	},
	'esims.createAssignment': {
		riskLevel: 'destructive',
		description: 'Assign an eSIM to a person.',
	},
	'esims.createDeliverEsimCredentials': {
		riskLevel: 'destructive',
		description: 'Send install credentials to the traveler.',
	},
	'esims.createInstallLink': {
		riskLevel: 'destructive',
		description: 'Create a hosted install link.',
	},
	'esims.createOrder': {
		riskLevel: 'destructive',
		description: 'Order a data package.',
	},
	'esims.createRecurringSubscription': {
		riskLevel: 'destructive',
		description: 'Create a recurring eSIM subscription.',
	},
	'esims.createSubscriber': {
		riskLevel: 'destructive',
		description: 'Create an eSIM subscriber.',
	},
	'esims.createSuspendEsim': {
		riskLevel: 'destructive',
		description: 'Suspend an eSIM using the Bird API.',
	},
	'esims.deleteInstallLink': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke a hosted install link.',
	},
	'esims.deletePackage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a data package.',
	},
	'esims.deleteReleaseEsim': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Release an eSIM using the Bird API.',
	},
	'esims.get': {
		riskLevel: 'read',
		description: 'Get an eSIM using the Bird API.',
	},
	'esims.getAssignment': {
		riskLevel: 'read',
		description: 'Get an eSIM assignment.',
	},
	'esims.getCredentials': {
		riskLevel: 'destructive',
		description: 'Get eSIM install credentials.',
	},
	'esims.getOfferCheckoutOptions': {
		riskLevel: 'read',
		description: 'Get eSIM checkout options.',
	},
	'esims.getOfferRecurrence': {
		riskLevel: 'read',
		description: 'Get recurring eSIM offer terms.',
	},
	'esims.getOrder': {
		riskLevel: 'read',
		description: 'Get an order using the Bird API.',
	},
	'esims.getPackage': {
		riskLevel: 'read',
		description: 'Get a data package using the Bird API.',
	},
	'esims.getRecurringSubscription': {
		riskLevel: 'read',
		description: 'Get a recurring eSIM subscription.',
	},
	'esims.getSettings': {
		riskLevel: 'read',
		description: 'Get the eSIM settings.',
	},
	'esims.getSubscriber': {
		riskLevel: 'read',
		description: 'Get an eSIM subscriber.',
	},
	'esims.list': {
		riskLevel: 'read',
		description: 'List eSIMs using the Bird API.',
	},
	'esims.listCompatibleOffers': {
		riskLevel: 'read',
		description: 'List offers an eSIM can take.',
	},
	'esims.listDeliveries': {
		riskLevel: 'read',
		description: "List an eSIM's credential deliveries.",
	},
	'esims.listOrders': {
		riskLevel: 'read',
		description: 'List orders using the Bird API.',
	},
	'esims.listPackages': {
		riskLevel: 'read',
		description: "List an eSIM's data packages.",
	},
	'esims.listRecurringPeriods': {
		riskLevel: 'read',
		description: 'List recurring eSIM periods.',
	},
	'esims.listRecurringSubscriptions': {
		riskLevel: 'read',
		description: 'List recurring eSIM subscriptions.',
	},
	'esims.listSubscribers': {
		riskLevel: 'read',
		description: 'List eSIM subscribers.',
	},
	'esims.resume': {
		riskLevel: 'destructive',
		description: 'Resume an eSIM using the Bird API.',
	},
	'esims.update': {
		riskLevel: 'destructive',
		description: 'Update an eSIM using the Bird API.',
	},
	'esims.updateSettings': {
		riskLevel: 'destructive',
		description: 'Update the eSIM settings.',
	},
	'labels.create': {
		riskLevel: 'write',
		description: 'Create a label using the Bird API.',
	},
	'labels.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a label using the Bird API.',
	},
	'labels.get': {
		riskLevel: 'read',
		description: 'Get a label using the Bird API.',
	},
	'labels.list': {
		riskLevel: 'read',
		description: 'List labels using the Bird API.',
	},
	'labels.update': {
		riskLevel: 'write',
		description: 'Update a label using the Bird API.',
	},
	'lookup.createEmailLookup': {
		riskLevel: 'write',
		description: 'Create an email address lookup.',
	},
	'lookup.createEmailLookupBatch': {
		riskLevel: 'write',
		description: 'Create a batch of email address lookups.',
	},
	'lookup.createPhoneNumberLookup': {
		riskLevel: 'write',
		description: 'Create a phone number lookup.',
	},
	'lookup.getEmailLookup': {
		riskLevel: 'read',
		description: 'Get an email address lookup by URL.',
	},
	'lookup.getPhoneNumberLookup': {
		riskLevel: 'read',
		description: 'Get a phone number lookup by URL.',
	},
	'numbers.cancelWorkspaceNumber': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a dedicated number.',
	},
	'numbers.cancelWorkspaceNumberBulk': {
		riskLevel: 'destructive',
		description: 'Cancel multiple dedicated numbers.',
	},
	'numbers.createOrder': {
		riskLevel: 'destructive',
		description: 'Create a number order.',
	},
	'numbers.createReleaseWorkspaceNumber': {
		riskLevel: 'destructive',
		description: 'Release a dedicated number.',
	},
	'numbers.getAvailableNumber': {
		riskLevel: 'read',
		description: 'Get an available phone number.',
	},
	'numbers.getOrder': {
		riskLevel: 'read',
		description: 'Get a number order using the Bird API.',
	},
	'numbers.getWorkspaceNumber': {
		riskLevel: 'read',
		description: 'Get an allocated number.',
	},
	'numbers.listAvailableNumbers': {
		riskLevel: 'read',
		description: 'List available phone numbers.',
	},
	'numbers.listOrders': {
		riskLevel: 'read',
		description: 'List your number orders.',
	},
	'numbers.listWorkspaceNumbers': {
		riskLevel: 'read',
		description: 'List your allocated numbers.',
	},
	'numbers.updateWorkspaceNumber': {
		riskLevel: 'destructive',
		description: 'Update an allocated number.',
	},
	'preferences.create': {
		riskLevel: 'write',
		description: 'Record a preference using the Bird API.',
	},
	'preferences.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a preference using the Bird API.',
	},
	'preferences.get': {
		riskLevel: 'read',
		description: 'Get a preference using the Bird API.',
	},
	'preferences.list': {
		riskLevel: 'read',
		description: 'List preferences using the Bird API.',
	},
	'preferences.listContactPreferences': {
		riskLevel: 'read',
		description: "List a contact's preferences.",
	},
	'quotas.listWorkspaceQuotas': {
		riskLevel: 'read',
		description: 'List workspace quotas.',
	},
	'rateLimits.listWorkspaceRateLimits': {
		riskLevel: 'read',
		description: 'List workspace rate limits.',
	},
	'realtimeApps.create': {
		riskLevel: 'write',
		description: 'Create a Realtime app.',
	},
	'realtimeApps.createKey': {
		riskLevel: 'destructive',
		description: 'Create a Realtime app key.',
	},
	'realtimeApps.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Realtime app.',
	},
	'realtimeApps.get': {
		riskLevel: 'read',
		description: 'Get a Realtime app using the Bird API.',
	},
	'realtimeApps.list': {
		riskLevel: 'read',
		description: 'List Realtime apps using the Bird API.',
	},
	'realtimeApps.listKeys': {
		riskLevel: 'destructive',
		description: "List a Realtime app's keys.",
	},
	'realtimeApps.listRegions': {
		riskLevel: 'read',
		description: 'List Realtime regions.',
	},
	'realtimeApps.revokeKey': {
		riskLevel: 'destructive',
		description: 'Revoke a Realtime app key.',
	},
	'realtimeApps.update': {
		riskLevel: 'write',
		description: 'Update a Realtime app.',
	},
	'smsKeywordRules.create': {
		riskLevel: 'write',
		description: 'Create an SMS keyword rule.',
	},
	'smsKeywordRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an SMS keyword rule.',
	},
	'smsKeywordRules.get': {
		riskLevel: 'read',
		description: 'Get an SMS keyword rule.',
	},
	'smsKeywordRules.list': {
		riskLevel: 'read',
		description: 'List SMS keyword rules.',
	},
	'smsKeywordRules.update': {
		riskLevel: 'write',
		description: 'Update an SMS keyword rule.',
	},
	'smsMessages.createBatch': {
		riskLevel: 'destructive',
		description: 'Create a batch of SMS messages.',
	},
	'smsMessages.get': {
		riskLevel: 'read',
		description: 'Get an SMS message using the Bird API.',
	},
	'smsMessages.getMedia': {
		riskLevel: 'read',
		description: "Get an SMS message's media.",
	},
	'smsMessages.list': {
		riskLevel: 'read',
		description: 'List SMS messages using the Bird API.',
	},
	'smsMessages.listEvents': {
		riskLevel: 'read',
		description: 'List events for an SMS message.',
	},
	'smsMessages.send': {
		riskLevel: 'destructive',
		description: 'Create an SMS message.',
	},
	'smsMessagingProfiles.create': {
		riskLevel: 'write',
		description: 'Create an SMS messaging profile.',
	},
	'smsMessagingProfiles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an SMS messaging profile.',
	},
	'smsMessagingProfiles.get': {
		riskLevel: 'read',
		description: 'Get an SMS messaging profile.',
	},
	'smsMessagingProfiles.list': {
		riskLevel: 'read',
		description: 'List SMS messaging profiles.',
	},
	'smsMessagingProfiles.update': {
		riskLevel: 'write',
		description: 'Update an SMS messaging profile.',
	},
	'smsSenders.createWorkspaceSmsSender': {
		riskLevel: 'destructive',
		description: 'Create an SMS sender.',
	},
	'smsSenders.createWorkspaceSmsSenderRegistration': {
		riskLevel: 'destructive',
		description: 'Create a sender registration for a country.',
	},
	'smsSenders.getWorkspaceSmsSender': {
		riskLevel: 'read',
		description: 'Get an SMS sender using the Bird API.',
	},
	'smsSenders.listWorkspaceSmsSenderRequirements': {
		riskLevel: 'read',
		description: 'List what a sender needs to send.',
	},
	'smsSenders.listWorkspaceSmsSenders': {
		riskLevel: 'read',
		description: 'List your SMS senders.',
	},
	'smsStats.getByCarrier': {
		riskLevel: 'read',
		description: 'Get outbound SMS statistics by carrier.',
	},
	'smsStats.getByCategory': {
		riskLevel: 'read',
		description: 'Get outbound SMS statistics by category.',
	},
	'smsStats.getByContentType': {
		riskLevel: 'read',
		description: 'Get outbound SMS statistics by message type.',
	},
	'smsStats.getByCostCenter': {
		riskLevel: 'read',
		description: 'Get outbound SMS statistics by cost center.',
	},
	'smsStats.getByCountry': {
		riskLevel: 'read',
		description: 'Get outbound SMS statistics by country.',
	},
	'smsStats.getByErrorCode': {
		riskLevel: 'read',
		description: 'Get outbound SMS statistics by error code.',
	},
	'smsStats.getByOriginator': {
		riskLevel: 'read',
		description: 'Get outbound SMS statistics by originator.',
	},
	'smsStats.getByStatus': {
		riskLevel: 'read',
		description: 'Get outbound SMS statistics by status.',
	},
	'smsStats.getByTag': {
		riskLevel: 'read',
		description: 'Get outbound SMS statistics by tag.',
	},
	'smsStats.getDaily': {
		riskLevel: 'read',
		description: 'Get daily outbound SMS statistics.',
	},
	'smsStats.getHourly': {
		riskLevel: 'read',
		description: 'Get hourly outbound SMS statistics.',
	},
	'smsStats.getInboundStatsByContentType': {
		riskLevel: 'read',
		description: 'Get inbound SMS statistics by message type.',
	},
	'smsStats.getInboundStatsByCountry': {
		riskLevel: 'read',
		description: 'Get inbound SMS statistics by country.',
	},
	'smsStats.getInboundStatsByNumber': {
		riskLevel: 'read',
		description: 'Get inbound SMS statistics by number.',
	},
	'smsStats.getInboundStatsByOperator': {
		riskLevel: 'read',
		description: 'Get inbound SMS statistics by operator.',
	},
	'smsStats.getInboundStatsDaily': {
		riskLevel: 'read',
		description: 'Get daily inbound SMS statistics.',
	},
	'smsStats.getInboundStatsHourly': {
		riskLevel: 'read',
		description: 'Get hourly inbound SMS statistics.',
	},
	'smsStats.getInboundStatsSummary': {
		riskLevel: 'read',
		description: 'Get aggregate inbound SMS statistics.',
	},
	'smsStats.getSummary': {
		riskLevel: 'read',
		description: 'Get aggregate outbound SMS statistics.',
	},
	'smsSuppressions.create': {
		riskLevel: 'write',
		description: 'Create an SMS suppression.',
	},
	'smsSuppressions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'End an SMS suppression.',
	},
	'smsSuppressions.get': {
		riskLevel: 'read',
		description: 'Get an SMS suppression.',
	},
	'smsSuppressions.list': {
		riskLevel: 'read',
		description: 'List SMS suppressions.',
	},
	'smsTemplates.get': {
		riskLevel: 'read',
		description: 'Get an SMS template using the Bird API.',
	},
	'smsTemplates.getVersion': {
		riskLevel: 'read',
		description: 'Get an SMS template version.',
	},
	'smsTemplates.getVersionLanguage': {
		riskLevel: 'read',
		description: "Get an SMS template version's language.",
	},
	'smsTemplates.list': {
		riskLevel: 'read',
		description: 'List SMS templates using the Bird API.',
	},
	'smsTemplates.listVersionLanguages': {
		riskLevel: 'read',
		description: "List an SMS template version's languages.",
	},
	'smsTemplates.listVersions': {
		riskLevel: 'read',
		description: "List an SMS template's versions.",
	},
	'verifyVerifications.create': {
		riskLevel: 'destructive',
		description: 'Create a verification.',
	},
	'verifyVerifications.createCheck': {
		riskLevel: 'destructive',
		description: 'Create a verification passcode check.',
	},
	'verifyVerifications.createNextChannel': {
		riskLevel: 'destructive',
		description: 'Create the next verification channel attempt.',
	},
	'voiceCalls.create': {
		riskLevel: 'destructive',
		description: 'Create a call using the Bird API.',
	},
	'voiceCalls.getTranscript': {
		riskLevel: 'read',
		description: "Get a call's transcript.",
	},
	'voiceCalls.listRecordings': {
		riskLevel: 'read',
		description: "List a call's recordings and transcripts.",
	},
	'voiceDestinations.list': {
		riskLevel: 'read',
		description: 'List Voice destination countries.',
	},
	'voiceDestinations.update': {
		riskLevel: 'write',
		description: 'Update enabled Voice destination countries.',
	},
	'voiceLegs.get': {
		riskLevel: 'read',
		description: 'Get a leg using the Bird API.',
	},
	'voiceLegs.getRecordingAudio': {
		riskLevel: 'read',
		description: "Get a leg recording's audio.",
	},
	'voiceLegs.list': {
		riskLevel: 'read',
		description: 'List legs using the Bird API.',
	},
	'voiceNumbers.get': {
		riskLevel: 'read',
		description: 'Get a voice number using the Bird API.',
	},
	'voiceNumbers.getSettings': {
		riskLevel: 'read',
		description: 'Get the voice settings.',
	},
	'voiceNumbers.list': {
		riskLevel: 'read',
		description: 'List the numbers you can use for voice.',
	},
	'voiceNumbers.update': {
		riskLevel: 'write',
		description: 'Update a voice number.',
	},
	'voiceNumbers.updateSettings': {
		riskLevel: 'write',
		description: 'Update the voice settings.',
	},
	'voiceRingGroups.create': {
		riskLevel: 'write',
		description: 'Create a ring group using the Bird API.',
	},
	'voiceRingGroups.createMember': {
		riskLevel: 'write',
		description: 'Add a member to a ring group.',
	},
	'voiceRingGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a ring group using the Bird API.',
	},
	'voiceRingGroups.deleteMember': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a member from a ring group.',
	},
	'voiceRingGroups.get': {
		riskLevel: 'read',
		description: 'Get a ring group using the Bird API.',
	},
	'voiceRingGroups.list': {
		riskLevel: 'read',
		description: 'List ring groups using the Bird API.',
	},
	'voiceRingGroups.listMembers': {
		riskLevel: 'read',
		description: "List a ring group's members.",
	},
	'voiceRingGroups.update': {
		riskLevel: 'write',
		description: 'Update a ring group using the Bird API.',
	},
	'voiceTrunks.create': {
		riskLevel: 'write',
		description: 'Create a SIP trunk using the Bird API.',
	},
	'voiceTrunks.createGateway': {
		riskLevel: 'write',
		description: 'Create a gateway on a SIP trunk.',
	},
	'voiceTrunks.createSessionCredential': {
		riskLevel: 'write',
		description: 'Create a SIP session credential.',
	},
	'voiceTrunks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a SIP trunk using the Bird API.',
	},
	'voiceTrunks.deleteGateway': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a SIP trunk gateway.',
	},
	'voiceTrunks.get': {
		riskLevel: 'read',
		description: 'Get a SIP trunk using the Bird API.',
	},
	'voiceTrunks.getGateway': {
		riskLevel: 'read',
		description: 'Get a SIP trunk gateway.',
	},
	'voiceTrunks.list': {
		riskLevel: 'read',
		description: 'List SIP trunks using the Bird API.',
	},
	'voiceTrunks.listGateways': {
		riskLevel: 'read',
		description: "List a SIP trunk's gateways.",
	},
	'voiceTrunks.update': {
		riskLevel: 'write',
		description: 'Update a SIP trunk using the Bird API.',
	},
	'voiceTrunks.updateGateway': {
		riskLevel: 'write',
		description: 'Update a SIP trunk gateway.',
	},
	'voiceVerifiedNumbers.create': {
		riskLevel: 'write',
		description: 'Create a verified number.',
	},
	'voiceVerifiedNumbers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a verified number.',
	},
	'voiceVerifiedNumbers.get': {
		riskLevel: 'read',
		description: 'Get a verified number.',
	},
	'voiceVerifiedNumbers.list': {
		riskLevel: 'read',
		description: 'List verified numbers.',
	},
	'voiceVerifiedNumbers.update': {
		riskLevel: 'write',
		description: 'Update a verified number.',
	},
	'voiceVerifiedNumbers.verify': {
		riskLevel: 'write',
		description: 'Verify number ownership.',
	},
	'webhooks.create': {
		riskLevel: 'write',
		description: 'Create a webhook endpoint.',
	},
	'webhooks.createCallbackReplay': {
		riskLevel: 'write',
		description: 'Replay failed callback deliveries.',
	},
	'webhooks.createWorkspaceWebhookClientCertificateSigningRequest': {
		riskLevel: 'write',
		description: 'Create a webhook client certificate signing request.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a webhook endpoint.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get a webhook endpoint.',
	},
	'webhooks.getWorkspaceWebhookClientCertificate': {
		riskLevel: 'read',
		description: 'Get the webhook client certificate.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'List webhook endpoints.',
	},
	'webhooks.listAttempts': {
		riskLevel: 'read',
		description: 'List delivery attempts.',
	},
	'webhooks.listCallbackAttempts': {
		riskLevel: 'read',
		description: 'List callback delivery attempts.',
	},
	'webhooks.replay': {
		riskLevel: 'destructive',
		description: 'Replay failed deliveries.',
	},
	'webhooks.rotateCallbackSigningSecret': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Rotate callback signing secret.',
	},
	'webhooks.rotateSecret': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Rotate webhook signing secret.',
	},
	'webhooks.submitWorkspaceWebhookClientCertificate': {
		riskLevel: 'write',
		description: 'Upload the webhook client certificate.',
	},
	'webhooks.test': {
		riskLevel: 'destructive',
		description: 'Test a webhook with a sample event.',
	},
	'webhooks.update': {
		riskLevel: 'write',
		description: 'Update a webhook endpoint.',
	},
	'webhooks.updateWorkspaceWebhookClientCertificate': {
		riskLevel: 'write',
		description: 'Update the webhook client certificate settings.',
	},
	'whatsappAgentNotifications.create': {
		riskLevel: 'destructive',
		description: 'Send an agent a notification.',
	},
	'whatsappAgentNotifications.get': {
		riskLevel: 'read',
		description: 'Get a notification sent to an agent.',
	},
	'whatsappAgentNotifications.list': {
		riskLevel: 'read',
		description: 'List the notifications sent to your agents.',
	},
	'whatsappBusinessAccounts.get': {
		riskLevel: 'read',
		description: 'Get a WhatsApp Business Account.',
	},
	'whatsappBusinessAccounts.getReachEstimate': {
		riskLevel: 'read',
		description: 'Estimate marketing reach for a maximum price.',
	},
	'whatsappBusinessAccounts.list': {
		riskLevel: 'read',
		description: 'List WhatsApp Business Accounts.',
	},
	'whatsappConversations.get': {
		riskLevel: 'read',
		description: 'Get a WhatsApp conversation.',
	},
	'whatsappConversations.getMessage': {
		riskLevel: 'read',
		description: 'Get a message in a WhatsApp conversation.',
	},
	'whatsappConversations.list': {
		riskLevel: 'read',
		description: 'List WhatsApp conversations.',
	},
	'whatsappConversations.listEvents': {
		riskLevel: 'read',
		description: 'List WhatsApp conversation events.',
	},
	'whatsappConversations.listMessages': {
		riskLevel: 'read',
		description: 'List messages in a WhatsApp conversation.',
	},
	'whatsappConversations.update': {
		riskLevel: 'write',
		description: 'Update a WhatsApp conversation.',
	},
	'whatsappGroups.create': {
		riskLevel: 'write',
		description: 'Create a WhatsApp group.',
	},
	'whatsappGroups.createApproveWhatsappGroupJoinRequests': {
		riskLevel: 'write',
		description: 'Approve WhatsApp group join requests.',
	},
	'whatsappGroups.createPinnedMessage': {
		riskLevel: 'write',
		description: 'Pin a message in a WhatsApp group.',
	},
	'whatsappGroups.createRejectWhatsappGroupJoinRequests': {
		riskLevel: 'write',
		description: 'Reject WhatsApp group join requests.',
	},
	'whatsappGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a WhatsApp group.',
	},
	'whatsappGroups.deleteParticipant': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove a participant from a WhatsApp group.',
	},
	'whatsappGroups.deletePinnedMessage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Unpin a message in a WhatsApp group.',
	},
	'whatsappGroups.get': {
		riskLevel: 'read',
		description: 'Get a WhatsApp group.',
	},
	'whatsappGroups.list': {
		riskLevel: 'read',
		description: 'List WhatsApp groups.',
	},
	'whatsappGroups.listJoinRequests': {
		riskLevel: 'read',
		description: "List a WhatsApp group's join requests.",
	},
	'whatsappGroups.rotateInviteLink': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Rotate a WhatsApp group's invite link.",
	},
	'whatsappGroups.update': {
		riskLevel: 'write',
		description: 'Update a WhatsApp group.',
	},
	'whatsappKeywordRules.create': {
		riskLevel: 'write',
		description: 'Create a WhatsApp keyword rule.',
	},
	'whatsappKeywordRules.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a WhatsApp keyword rule.',
	},
	'whatsappKeywordRules.get': {
		riskLevel: 'read',
		description: 'Get a WhatsApp keyword rule.',
	},
	'whatsappKeywordRules.list': {
		riskLevel: 'read',
		description: 'List WhatsApp keyword rules.',
	},
	'whatsappKeywordRules.update': {
		riskLevel: 'write',
		description: 'Update a WhatsApp keyword rule.',
	},
	'whatsappMessages.createFile': {
		riskLevel: 'destructive',
		description: 'Upload a WhatsApp file.',
	},
	'whatsappMessages.deleteReaction': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove your reaction from a WhatsApp message.',
	},
	'whatsappMessages.get': {
		riskLevel: 'read',
		description: 'Get a WhatsApp message.',
	},
	'whatsappMessages.getFile': {
		riskLevel: 'read',
		description: 'Get a WhatsApp file using the Bird API.',
	},
	'whatsappMessages.getFileContent': {
		riskLevel: 'read',
		description: 'Download a WhatsApp file.',
	},
	'whatsappMessages.getMedia': {
		riskLevel: 'read',
		description: "Get a WhatsApp message's media.",
	},
	'whatsappMessages.list': {
		riskLevel: 'read',
		description: 'List WhatsApp messages.',
	},
	'whatsappMessages.listEvents': {
		riskLevel: 'read',
		description: 'List events for a WhatsApp message.',
	},
	'whatsappMessages.listReactionEvents': {
		riskLevel: 'read',
		description: 'List reaction events for a WhatsApp message.',
	},
	'whatsappMessages.send': {
		riskLevel: 'destructive',
		description: 'Send a WhatsApp message.',
	},
	'whatsappMessages.sendReadReceipt': {
		riskLevel: 'destructive',
		description: 'Mark a WhatsApp message as read.',
	},
	'whatsappMessages.upsertReaction': {
		riskLevel: 'destructive',
		description: 'React to a WhatsApp message.',
	},
	'whatsappNumbers.create': {
		riskLevel: 'write',
		description: 'Create a WhatsApp number connection.',
	},
	'whatsappNumbers.createOrganizationWorkspaceWhatsappNumber': {
		riskLevel: 'write',
		description: 'Connect a number from your multi-partner solution.',
	},
	'whatsappNumbers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a WhatsApp number connection.',
	},
	'whatsappNumbers.get': {
		riskLevel: 'read',
		description: 'Get a WhatsApp number.',
	},
	'whatsappNumbers.getProfile': {
		riskLevel: 'read',
		description: "Get a WhatsApp number's business profile.",
	},
	'whatsappNumbers.list': {
		riskLevel: 'read',
		description: 'List WhatsApp numbers.',
	},
	'whatsappNumbers.listEvents': {
		riskLevel: 'read',
		description: 'List WhatsApp number events.',
	},
	'whatsappNumbers.update': {
		riskLevel: 'write',
		description: 'Update a WhatsApp number.',
	},
	'whatsappStats.getByCountry': {
		riskLevel: 'read',
		description: 'Get outbound WhatsApp statistics by country.',
	},
	'whatsappStats.getByErrorCode': {
		riskLevel: 'read',
		description: 'Get outbound WhatsApp statistics by error code.',
	},
	'whatsappStats.getByPhoneNumber': {
		riskLevel: 'read',
		description: 'Get outbound WhatsApp statistics by phone number.',
	},
	'whatsappStats.getByTag': {
		riskLevel: 'read',
		description: 'Get outbound WhatsApp statistics by tag.',
	},
	'whatsappStats.getByTemplate': {
		riskLevel: 'read',
		description: 'Get outbound WhatsApp statistics by template.',
	},
	'whatsappStats.getByTemplateCategory': {
		riskLevel: 'read',
		description: 'Get outbound WhatsApp statistics by message category.',
	},
	'whatsappStats.getDaily': {
		riskLevel: 'read',
		description: 'Get daily outbound WhatsApp statistics.',
	},
	'whatsappStats.getHourly': {
		riskLevel: 'read',
		description: 'Get hourly outbound WhatsApp statistics.',
	},
	'whatsappStats.getInboundStatsByAd': {
		riskLevel: 'read',
		description: 'Get inbound WhatsApp statistics by ad.',
	},
	'whatsappStats.getInboundStatsByPhoneNumber': {
		riskLevel: 'read',
		description: 'Get inbound WhatsApp statistics by phone number.',
	},
	'whatsappStats.getInboundStatsByPost': {
		riskLevel: 'read',
		description: 'Get inbound WhatsApp statistics by post.',
	},
	'whatsappStats.getInboundStatsDaily': {
		riskLevel: 'read',
		description: 'Get daily inbound WhatsApp statistics.',
	},
	'whatsappStats.getInboundStatsHourly': {
		riskLevel: 'read',
		description: 'Get hourly inbound WhatsApp statistics.',
	},
	'whatsappStats.getInboundStatsSummary': {
		riskLevel: 'read',
		description: 'Get aggregate inbound WhatsApp statistics.',
	},
	'whatsappStats.getSummary': {
		riskLevel: 'read',
		description: 'Get aggregate outbound WhatsApp statistics.',
	},
	'whatsappSuppressions.create': {
		riskLevel: 'write',
		description: 'Create a WhatsApp suppression.',
	},
	'whatsappSuppressions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'End a WhatsApp suppression.',
	},
	'whatsappSuppressions.get': {
		riskLevel: 'read',
		description: 'Get a WhatsApp suppression.',
	},
	'whatsappSuppressions.list': {
		riskLevel: 'read',
		description: 'List WhatsApp suppressions.',
	},
	'whatsappTemplates.create': {
		riskLevel: 'write',
		description: 'Create a message template.',
	},
	'whatsappTemplates.createDiscardWhatsappTemplateLanguageEdits': {
		riskLevel: 'write',
		description: "Discard a language's draft edits back to its submitted copy.",
	},
	'whatsappTemplates.createDraft': {
		riskLevel: 'write',
		description: 'Create a template draft.',
	},
	'whatsappTemplates.createDuplicateWhatsappTemplate': {
		riskLevel: 'write',
		description: 'Duplicate a message template.',
	},
	'whatsappTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a message template.',
	},
	'whatsappTemplates.deleteLanguage': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a language from the draft.',
	},
	'whatsappTemplates.deleteVersion': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Delete a template's open draft.",
	},
	'whatsappTemplates.get': {
		riskLevel: 'read',
		description: 'Get a message template.',
	},
	'whatsappTemplates.getVersion': {
		riskLevel: 'read',
		description: 'Get a template version.',
	},
	'whatsappTemplates.getVersionLanguage': {
		riskLevel: 'read',
		description: "Get a version's language.",
	},
	'whatsappTemplates.list': {
		riskLevel: 'read',
		description: 'List available message templates.',
	},
	'whatsappTemplates.listEvents': {
		riskLevel: 'read',
		description: 'List WhatsApp template events.',
	},
	'whatsappTemplates.listVersionLanguages': {
		riskLevel: 'read',
		description: "List a version's languages.",
	},
	'whatsappTemplates.listVersions': {
		riskLevel: 'read',
		description: "List a template's versions.",
	},
	'whatsappTemplates.submitVersion': {
		riskLevel: 'write',
		description: 'Submit a template version for review.',
	},
	'whatsappTemplates.update': {
		riskLevel: 'write',
		description: 'Update a message template.',
	},
	'whatsappTemplates.upsertLanguage': {
		riskLevel: 'write',
		description: "Upsert a language's content.",
	},
	'workspaces.create': {
		riskLevel: 'write',
		description: 'Create a workspace using the Bird API.',
	},
	'workspaces.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a workspace in the organization.',
	},
	'workspaces.get': {
		riskLevel: 'read',
		description: 'Get a workspace in the organization.',
	},
	'workspaces.getCurrent': {
		riskLevel: 'read',
		description: 'Get the current workspace.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description: 'List workspaces using the Bird API.',
	},
	'workspaces.update': {
		riskLevel: 'write',
		description: 'Update a workspace in the organization.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof birdEndpointsNested>;
