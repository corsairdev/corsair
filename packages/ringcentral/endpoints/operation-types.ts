// Generated from RingCentral's OpenAPI spec (https://netstorage.ringcentral.com/dpw/api-reference/specs/rc-platform.yml (RingCentral OpenAPI 1.0.58-20240529-47eda8bd),
// fetched 2026-12-09); ringcentral-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type RingCentralJsonValue =
	| null
	| boolean
	| number
	| string
	| RingCentralJsonValue[]
	| { [key: string]: RingCentralJsonValue | undefined };

export const RINGCENTRAL_OPERATION_IDS = [
	'account.get',
	'account.getBusinessAddress',
	'account.getBusinessHours',
	'account.getForwardAllCalls',
	'account.getPhoneNumber',
	'account.getProvisioningInfo',
	'account.getServiceInfo',
	'account.listPhoneNumbers',
	'account.sendActivationEmail',
	'account.sendWelcomeEmail',
	'account.updateBusinessAddress',
	'account.updateBusinessHours',
	'account.updateForwardAllCalls',
	'adaptiveCards.create',
	'adaptiveCards.delete',
	'adaptiveCards.get',
	'adaptiveCards.update',
	'ai.analyzeInteraction',
	'ai.diarize',
	'ai.getJob',
	'ai.identifySpeakers',
	'ai.punctuate',
	'ai.summarize',
	'ai.transcribe',
	'analytics.aggregateCalls',
	'analytics.callsTimeline',
	'answeringRules.create',
	'answeringRules.delete',
	'answeringRules.get',
	'answeringRules.list',
	'answeringRules.update',
	'apiInfo.getVersion',
	'apiInfo.listVersions',
	'auditTrail.search',
	'callLog.deleteMany',
	'callLog.get',
	'callLog.list',
	'callLog.listActive',
	'callLog.sync',
	'callMonitoringGroups.assignMembers',
	'callMonitoringGroups.create',
	'callMonitoringGroups.delete',
	'callMonitoringGroups.list',
	'callMonitoringGroups.listMembers',
	'callMonitoringGroups.update',
	'callParties.answer',
	'callParties.bridge',
	'callParties.delete',
	'callParties.flip',
	'callParties.forward',
	'callParties.get',
	'callParties.hold',
	'callParties.ignore',
	'callParties.park',
	'callParties.pickup',
	'callParties.reject',
	'callParties.reply',
	'callParties.startRecording',
	'callParties.supervise',
	'callParties.transfer',
	'callParties.unhold',
	'callParties.update',
	'callParties.updateRecording',
	'callQueues.assignMembers',
	'callQueues.get',
	'callQueues.getOverflowSettings',
	'callQueues.getPresence',
	'callQueues.list',
	'callQueues.listMembers',
	'callQueues.update',
	'callQueues.updateForUser',
	'callQueues.updateOverflowSettings',
	'callQueues.updatePresence',
	'callRecordingSettings.deleteAllCustomGreetings',
	'callRecordingSettings.deleteCustomGreeting',
	'callRecordingSettings.get',
	'callRecordingSettings.listCustomGreetings',
	'callRecordingSettings.listExtensions',
	'callRecordingSettings.update',
	'callRecordingSettings.updateExtensions',
	'callRecordings.deleteMany',
	'callRecordings.download',
	'callRecordings.get',
	'callerBlocking.addNumber',
	'callerBlocking.deleteNumber',
	'callerBlocking.get',
	'callerBlocking.getNumber',
	'callerBlocking.listNumbers',
	'callerBlocking.update',
	'callerBlocking.updateNumber',
	'calls.bringIn',
	'calls.callOut',
	'calls.drop',
	'calls.get',
	'calls.startConference',
	'calls.supervise',
	'chats.favorite',
	'chats.get',
	'chats.list',
	'chats.listFavorites',
	'chats.listRecent',
	'chats.unfavorite',
	'companyAnsweringRules.create',
	'companyAnsweringRules.delete',
	'companyAnsweringRules.get',
	'companyAnsweringRules.list',
	'companyAnsweringRules.update',
	'companyCallLog.get',
	'companyCallLog.list',
	'companyCallLog.listActive',
	'companyCallLog.sync',
	'companyGreetings.download',
	'companyGreetings.upload',
	'companySmsTemplates.create',
	'companySmsTemplates.delete',
	'companySmsTemplates.get',
	'companySmsTemplates.list',
	'companySmsTemplates.update',
	'complianceExports.create',
	'complianceExports.get',
	'complianceExports.list',
	'contacts.create',
	'contacts.delete',
	'contacts.get',
	'contacts.getUploadTask',
	'contacts.list',
	'contacts.patch',
	'contacts.sync',
	'contacts.update',
	'contacts.uploadMany',
	'conversations.create',
	'conversations.get',
	'conversations.list',
	'customFields.create',
	'customFields.delete',
	'customFields.list',
	'customFields.update',
	'deviceInventory.add',
	'deviceInventory.deleteMany',
	'devices.addMany',
	'devices.delete',
	'devices.get',
	'devices.getSipInfo',
	'devices.listForExtension',
	'devices.registerSip',
	'devices.replace',
	'devices.update',
	'devices.updateEmergency',
	'dictionary.getCountry',
	'dictionary.getLanguage',
	'dictionary.getState',
	'dictionary.getTimezone',
	'dictionary.listContractedCountries',
	'dictionary.listCountries',
	'dictionary.listDomesticCountries',
	'dictionary.listLanguages',
	'dictionary.listLocations',
	'dictionary.listStates',
	'dictionary.listTimezones',
	'directory.get',
	'directory.getFederation',
	'directory.list',
	'directory.search',
	'emergencyLocations.create',
	'emergencyLocations.delete',
	'emergencyLocations.get',
	'emergencyLocations.list',
	'emergencyLocations.update',
	'events.create',
	'events.createForGroup',
	'events.delete',
	'events.get',
	'events.list',
	'events.listForGroup',
	'events.update',
	'extensions.create',
	'extensions.deleteMany',
	'extensions.get',
	'extensions.getBusinessHours',
	'extensions.getCallerId',
	'extensions.getConferencing',
	'extensions.getNotificationSettings',
	'extensions.getUpdateTask',
	'extensions.getVideoConfiguration',
	'extensions.list',
	'extensions.listFeatures',
	'extensions.listGrants',
	'extensions.listPhoneNumbers',
	'extensions.provisionUsers',
	'extensions.update',
	'extensions.updateBusinessHours',
	'extensions.updateCallerId',
	'extensions.updateConferencing',
	'extensions.updateMany',
	'extensions.updateNotificationSettings',
	'favoriteContacts.list',
	'favoriteContacts.replace',
	'fax.listCoverPages',
	'fax.send',
	'files.upload',
	'forwardingNumbers.create',
	'forwardingNumbers.delete',
	'forwardingNumbers.deleteMany',
	'forwardingNumbers.get',
	'forwardingNumbers.list',
	'forwardingNumbers.update',
	'highVolumeSms.getBatch',
	'highVolumeSms.getMessage',
	'highVolumeSms.getStatuses',
	'highVolumeSms.listBatches',
	'highVolumeSms.listMessages',
	'highVolumeSms.listOptOuts',
	'highVolumeSms.sendBatch',
	'highVolumeSms.updateOptOuts',
	'incomingWebhooks.activate',
	'incomingWebhooks.create',
	'incomingWebhooks.delete',
	'incomingWebhooks.get',
	'incomingWebhooks.list',
	'incomingWebhooks.listForGroup',
	'incomingWebhooks.suspend',
	'ivrMenus.create',
	'ivrMenus.get',
	'ivrMenus.list',
	'ivrMenus.update',
	'ivrPrompts.delete',
	'ivrPrompts.download',
	'ivrPrompts.get',
	'ivrPrompts.list',
	'ivrPrompts.update',
	'ivrPrompts.upload',
	'locationUpdates.assignDevices',
	'locationUpdates.assignUsers',
	'locationUpdates.getTask',
	'locationUpdates.listDevices',
	'locationUpdates.listUsers',
	'messageExports.create',
	'messageExports.get',
	'messageExports.getArchive',
	'messageStoreSettings.get',
	'messageStoreSettings.update',
	'media.download',
	'messages.delete',
	'messages.deleteMany',
	'messages.downloadAttachment',
	'messages.get',
	'messages.list',
	'messages.patch',
	'messages.sync',
	'messages.update',
	'networks.create',
	'networks.delete',
	'networks.get',
	'networks.list',
	'networks.update',
	'notes.create',
	'notes.delete',
	'notes.get',
	'notes.list',
	'notes.lock',
	'notes.publish',
	'notes.unlock',
	'notes.update',
	'pagerMessages.send',
	'pagingGroups.assignMembers',
	'pagingGroups.listDevices',
	'pagingGroups.listUsers',
	'permissions.check',
	'permissions.get',
	'permissions.getCategory',
	'permissions.getProfile',
	'permissions.list',
	'permissions.listCategories',
	'phoneNumbers.addMany',
	'phoneNumbers.assign',
	'phoneNumbers.deleteMany',
	'phoneNumbers.getAddTask',
	'phoneNumbers.list',
	'phoneNumbers.parse',
	'phoneNumbers.replace',
	'posts.create',
	'posts.delete',
	'posts.get',
	'posts.list',
	'posts.update',
	'presence.get',
	'presence.getUnified',
	'presence.listCallQueues',
	'presence.listCompany',
	'presence.update',
	'presence.updateCallQueues',
	'presence.updateUnified',
	'profileImage.delete',
	'profileImage.download',
	'profileImage.downloadScaled',
	'profileImage.update',
	'profileImage.upload',
	'ringOut.call',
	'ringOut.cancel',
	'ringOut.get',
	'roles.assignDefaultToUser',
	'roles.assignMany',
	'roles.create',
	'roles.delete',
	'roles.get',
	'roles.getDefault',
	'roles.getStandard',
	'roles.list',
	'roles.listAssignable',
	'roles.listAssigned',
	'roles.listForUser',
	'roles.listStandard',
	'roles.setDefault',
	'roles.update',
	'roles.updateForUser',
	'scim.getProviderConfig',
	'scim.getResourceType',
	'scim.getSchema',
	'scim.listResourceTypes',
	'scim.listSchemas',
	'scimUsers.create',
	'scimUsers.delete',
	'scimUsers.get',
	'scimUsers.list',
	'scimUsers.patch',
	'scimUsers.replace',
	'scimUsers.search',
	'sites.assignMembers',
	'sites.create',
	'sites.delete',
	'sites.get',
	'sites.getIvrSettings',
	'sites.list',
	'sites.listAdministered',
	'sites.listMembers',
	'sites.update',
	'sites.updateAdministered',
	'sites.updateIvrSettings',
	'sms.send',
	'sms.sendMms',
	'smsTemplates.create',
	'smsTemplates.delete',
	'smsTemplates.get',
	'smsTemplates.list',
	'smsTemplates.update',
	'socialContents.create',
	'socialContents.get',
	'socialContents.list',
	'socialIdentities.get',
	'socialIdentities.list',
	'speakerEnrollments.create',
	'speakerEnrollments.delete',
	'speakerEnrollments.get',
	'speakerEnrollments.list',
	'speakerEnrollments.update',
	'standardGreetings.get',
	'standardGreetings.list',
	'subscriptions.create',
	'subscriptions.delete',
	'subscriptions.get',
	'subscriptions.list',
	'subscriptions.renew',
	'subscriptions.update',
	'switches.create',
	'switches.createMany',
	'switches.delete',
	'switches.get',
	'switches.list',
	'switches.update',
	'switches.updateMany',
	'switches.validateMany',
	'tasks.complete',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.list',
	'tasks.update',
	'teamMessaging.getCompany',
	'teamMessaging.getPerson',
	'teams.addMembers',
	'teams.archive',
	'teams.create',
	'teams.delete',
	'teams.get',
	'teams.getEveryone',
	'teams.join',
	'teams.leave',
	'teams.list',
	'teams.removeMembers',
	'teams.unarchive',
	'teams.update',
	'teams.updateEveryone',
	'userEmergencyLocations.create',
	'userEmergencyLocations.delete',
	'userEmergencyLocations.get',
	'userEmergencyLocations.list',
	'userEmergencyLocations.update',
	'userGreetings.download',
	'userGreetings.get',
	'userGreetings.upload',
	'userTemplates.get',
	'userTemplates.list',
	'videoBridges.create',
	'videoBridges.delete',
	'videoBridges.get',
	'videoBridges.getByPstnPin',
	'videoBridges.getByWebPin',
	'videoBridges.getDefault',
	'videoBridges.update',
	'videoDelegators.list',
	'videoMeetings.get',
	'videoMeetings.list',
	'videoRecordings.list',
	'videoRecordings.listCompany',
	'webinarHistory.getInvitee',
	'webinarHistory.getOwnParticipation',
	'webinarHistory.getSession',
	'webinarHistory.getWebinar',
	'webinarHistory.listCompanySessions',
	'webinarHistory.listInvitees',
	'webinarHistory.listParticipants',
	'webinarHistory.listSessions',
	'webinarInvitees.delete',
	'webinarInvitees.get',
	'webinarInvitees.list',
	'webinarInvitees.update',
	'webinarInvitees.updateMany',
	'webinarRecordings.get',
	'webinarRecordings.getCompany',
	'webinarRecordings.getDownloadLink',
	'webinarRecordings.list',
	'webinarRecordings.listCompany',
	'webinarRegistrants.create',
	'webinarRegistrants.delete',
	'webinarRegistrants.get',
	'webinarRegistrants.list',
	'webinarRegistration.getSession',
	'webinarRegistration.updateSession',
	'webinarSessions.create',
	'webinarSessions.delete',
	'webinarSessions.get',
	'webinarSessions.list',
	'webinarSessions.listCompany',
	'webinarSessions.update',
	'webinarSubscriptions.create',
	'webinarSubscriptions.delete',
	'webinarSubscriptions.get',
	'webinarSubscriptions.list',
	'webinarSubscriptions.renew',
	'webinarSubscriptions.update',
	'webinars.create',
	'webinars.delete',
	'webinars.get',
	'webinars.list',
	'webinars.update',
	'wirelessPoints.create',
	'wirelessPoints.createMany',
	'wirelessPoints.delete',
	'wirelessPoints.get',
	'wirelessPoints.list',
	'wirelessPoints.update',
	'wirelessPoints.updateMany',
	'wirelessPoints.validateMany',
] as const;

export type RingCentralOperationId = (typeof RINGCENTRAL_OPERATION_IDS)[number];

export type RingCentralActionAdaptiveCardInfoInput = {
	type?: 'AdaptiveCard';
	body?: Array<RingCentralActionCardBodyInput>;
};

export type RingCentralActionCardBodyInput = {
	type?: 'Input.Text';
	id?: string;
	/** If set to `true`, allows multiple lines of input */
	isMultiline?: boolean;
	/** Description of the input desired. Displayed when no text has been input */
	placeholder?: string;
};

export type RingCentralAdaptiveCardActionInput = {
	type?:
		| 'Action.ShowCard'
		| 'Action.Submit'
		| 'Action.OpenUrl'
		| 'Action.ToggleVisibility';
	title?: string;
	card?: RingCentralActionAdaptiveCardInfoInput;
	url?: string;
};

export type RingCentralAdaptiveCardColumnInfoInput = {
	type?: string;
	width?: string;
	items?: Array<RingCentralAdaptiveCardColumnItemInfoInput>;
};

export type RingCentralAdaptiveCardColumnItemInfoInput = {
	type?: string;
	url?: string;
	size?: string;
	style?: string;
	wrap?: boolean;
	spacing?: string;
	text?: string;
	isSubtle?: boolean;
};

export type RingCentralAdaptiveCardInfoRequestInput = {
	type?: 'Container';
	items?: Array<RingCentralAdaptiveCardInfoRequestItemInput>;
};

export type RingCentralAdaptiveCardInfoRequestItemInput = {
	type?: 'TextBlock' | 'ColumnSet' | 'Column' | 'FactSet';
	text?: string;
	weight?: string;
	size?: string;
	columns?: Array<RingCentralAdaptiveCardColumnInfoInput>;
};

/** An action that will be invoked when the card is tapped or selected. `Action.ShowCard` is not supported */
export type RingCentralAdaptiveCardSelectActionInput = {
	type: 'Action.Submit' | 'Action.OpenUrl' | 'Action.ToggleVisibility';
};

export type RingCentralAddInviteeRequestInput =
	RingCentralInviteeContactModelInput &
		RingCentralRcwLinkedUserModelInput &
		RingCentralRcwRoleAttributeModelInput &
		RingCentralInviteeSettingsModelInput;

export type RingCentralAddPhoneNumberRequestItemInput = {
	/** Phone number in e.164 format (with '+' prefix). Wildcards are supported to pass large sets (for example 100 numbers); only one phone number record must be passed in request in that case, for example '+1650123456*' */
	phoneNumber: string;
	/** Usage type of phone number. Currently, we support the following values: `Inventory`, `InventoryPartnerBusinessMobileNumber` and `PartnerBusinessMobileNumber`. Later we may support some other values like `ForwardedNumber`, etc. */
	usageType:
		| 'Inventory'
		| 'InventoryPartnerBusinessMobileNumber'
		| 'PartnerBusinessMobileNumber';
};

export type RingCentralAddressBookBulkContactAddressInfoInput = {
	/** Country name of the extension user company. Not returned for Address Book */
	country?: string;
	/** State/province name of the extension user company */
	state?: string;
	/** City name of the extension user company */
	city?: string;
	/** Street address of the extension user company */
	street?: string;
	/** Zip code of the extension user company */
	zip?: string;
};

export type RingCentralAddressBookBulkContactResourceInput = {
	/** Email of a contact */
	email?: string;
	/** Notes for a contact */
	notes?: string;
	/** Company name of a contact */
	company?: string;
	/** First name of a contact */
	firstName?: string;
	/** Last name of a contact */
	lastName?: string;
	/** Job title of a contact */
	jobTitle?: string;
	/** Date of birth of a contact */
	birthday?: string;
	/** Link to a contact home page */
	webPage?: string;
	/** Middle name of a contact */
	middleName?: string;
	/** Nick name of a contact */
	nickName?: string;
	/** Second email of a contact */
	email2?: string;
	/** Third email of the contact */
	email3?: string;
	/** Home phone number of a contact in e.164 (with "+") format */
	homePhone?: string;
	/** Second home phone number of a contact in e.164 (with "+") format */
	homePhone2?: string;
	/** Business phone of a contact in e.164 (with "+") format */
	businessPhone?: string;
	/** Second business phone of a contact in e.164 (with "+") format */
	businessPhone2?: string;
	/** Mobile phone of the contact in e.164 (with "+") format */
	mobilePhone?: string;
	/** Business fax number of a contact in e.164 (with "+") format */
	businessFax?: string;
	/** Company number of a contact in e.164 (with "+") format */
	companyPhone?: string;
	/** Phone number of a contact assistant in e.164 (with "+") format */
	assistantPhone?: string;
	/** Car phone number of a contact in e.164 (with "+") format */
	carPhone?: string;
	/** Other phone number of a contact in e.164 (with "+") format */
	otherPhone?: string;
	/** Other fax number of a contact in e.164 (with "+") format */
	otherFax?: string;
	/** Callback phone number of a contact in e.164 (with "+") format */
	callbackPhone?: string;
	businessAddress?: RingCentralAddressBookBulkContactAddressInfoInput;
	homeAddress?: RingCentralAddressBookBulkContactAddressInfoInput;
	otherAddress?: RingCentralAddressBookBulkContactAddressInfoInput;
};

export type RingCentralAddressBookBulkUploadResourceInput = {
	extensionId: string;
	contacts: Array<RingCentralAddressBookBulkContactResourceInput>;
};

/** Allows more granular control over time included in the report */
export type RingCentralAdvancedTimeSettingsInput = {
	/** Days of the week for which the report is calculated */
	includeDays?: Array<RingCentralDayOfWeekInput>;
	/** Hours of the day for which the report is calculated */
	includeHours?: Array<RingCentralHoursIntervalInput>;
};

/** Time interval which will be used for aggregation. Can be `Hour`, `Day`, `Week` or `Month` */
export type RingCentralAggregationIntervalInput =
	| 'Hour'
	| 'Day'
	| 'Week'
	| 'Month';

/** This field provides mapping of possible breakdown options for call aggregation and aggregation formula */
export type RingCentralAggregationResponseOptionsInput = {
	counters?: RingCentralAggregationResponseOptionsCountersInput;
	timers?: RingCentralAggregationResponseOptionsTimersInput;
};

/** The formula is defined by `aggregationType` and `aggregationInterval` for every counter individually. If `aggregationType` is `Sum` or `Percent`, `aggregationInterval` is not supported. If `aggregationType` is `Min`, `Max` or `Average`, `aggregationInterval` is required */
export type RingCentralAggregationResponseOptionsCountersInput = {
	/** Aggregation of all calls count */
	allCalls?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
	/** Aggregation of calls count by direction (Inbound, Outbound) */
	callsByDirection?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
	/** Aggregation of calls count by origin (Internal, External) */
	callsByOrigin?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
	/** Aggregation of calls count by response (Answered, NotAnswered, Connected, NotConnected) */
	callsByResponse?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
	/** Aggregation of calls count by segments (Ringing, LiveTalk, Hold, Park, Transfer, IvrPrompt, Voicemail, VmGreeting, Setup) */
	callsSegments?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
	/** Aggregation of calls count by result (Completed, Abandoned, Voicemail, Unknown, Missed, Accepted) */
	callsByResult?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
	/** Aggregation of calls count by company hours (BusinessHours, AfterHours) */
	callsByCompanyHours?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
	/** Aggregation of calls count by queue SLA (InSLA, OutSLA). This counter is only applicable to Queues grouping */
	callsByQueueSla?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
	/** Aggregation of calls count by action (HoldOff, HoldOn, ParkOn, ParkOff, BlindTransfer, WarmTransfer, DTMFTransfer) */
	callsByActions?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
	/** Aggregation of calls count by type (Direct, FromQueue, ParkRetrieval, Transferred, Outbound) */
	callsByType?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
	/** Aggregation of calls count by the total number of times a Queue call was presented to the user. It is limited to `groupBy` Users and `groupByMembers` (Department, Queue, Site, UserGroup) grouping. Only the listed below options for call filters are applicable to `queueOpportunities` and provide… */
	queueOpportunities?: {
		aggregationType: RingCentralQueueOpportunitiesAggregationTypeInput;
	};
};

/** The formula is defined by `aggregationType` and `aggregationInterval` for every timer individually. If `aggregationType` is `Sum` or `Percent`, `aggregationInterval` is not supported. If `aggregationType` is `Min`, `Max` or `Average`, `aggregationInterval` is supported, but not required. If left… */
export type RingCentralAggregationResponseOptionsTimersInput = {
	/** Aggregation of all calls duration */
	allCallsDuration?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
	/** Aggregation of calls duration by direction (Inbound, Outbound) */
	callsDurationByDirection?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
	/** Aggregation of calls duration by origin (Internal, External) */
	callsDurationByOrigin?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
	/** Aggregation of calls duration by response (Answered, NotAnswered, Connected, NotConnected) */
	callsDurationByResponse?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
	/** Aggregation of calls duration by segments (Ringing, LiveTalk, Hold, Park, Transfer, IvrPrompt, Voicemail, VmGreeting, Setup) */
	callsSegmentsDuration?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
	/** Aggregation of calls duration by result (Completed, Abandoned, Voicemail, Unknown, Missed, Accepted) */
	callsDurationByResult?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
	/** Aggregation of calls duration by company hours (BusinessHours, AfterHours) */
	callsDurationByCompanyHours?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
	/** Aggregation of calls duration by queue SLA (InSLA, OutSLA). This timer is only applicable to Queues grouping */
	callsDurationByQueueSla?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
	/** Aggregation of calls duration by type (Direct, FromQueue, ParkRetrieval, Transferred, Outbound) */
	callsDurationByType?: {
		aggregationType: RingCentralAggregationTypeInput;
		aggregationInterval?: RingCentralAggregationIntervalInput;
	};
};

/** Counter aggregation type. Can be `Sum`, `Average`, `Min`, `Max` or `Percent` */
export type RingCentralAggregationTypeInput =
	| 'Sum'
	| 'Average'
	| 'Max'
	| 'Min'
	| 'Percent';

export type RingCentralAssignedRoleResourceInput = {
	/** Internal identifier of a role */
	id?: string;
	/** Specifies if a role can be auto assigned */
	autoAssigned?: boolean;
	/** Name of a default role */
	displayName?: string;
	/** Site compatibility flag */
	siteCompatible?: boolean;
	/** Site restricted flag */
	siteRestricted?: boolean;
};

/** Attachment identifier. */
export type RingCentralAttachmentIdInput = string;

/** For 'Audio' mode only. Prompt media reference */
export type RingCentralAudioPromptInfoInput = {
	/** Link to a prompt audio file */
	uri?: string;
	/** Internal identifier of a prompt */
	id?: string;
};

/** Controls whether recording can be auto shared */
export type RingCentralAutoSharedInput = {
	/** Controls whether preference is enabled */
	enabled?: boolean;
	/** Describes whether preference is locked on Service Web */
	locked?: boolean;
};

/** Site data. If multi-site feature is turned on for the account, then ID of a site must be specified. In order to assign a wireless point to the main site (company) site ID should be set to `main-site` */
export type RingCentralAutomaticLocationUpdatesSiteInfoInput = {
	/** Internal identifier of a site */
	id?: string;
	/** Link to a site resource */
	uri?: string;
	/** Name of a site */
	name?: string;
	/** Site code value. Returned only if specified */
	code?: string;
};

export type RingCentralAutomaticRecordingResourceInput = {
	/** Flag for controlling Automatic Call Recording settings */
	enabled?: boolean;
	/** Flag for controlling 'Play Call Recording Announcement for Outbound Calls' settings */
	outboundCallTones?: boolean;
	/** Flag for controlling 'Play periodic tones for outbound calls' settings */
	outboundCallAnnouncement?: boolean;
	/** Flag for controlling 'Allow mute in auto call recording' settings */
	allowMute?: boolean;
	/** Total amount of extension that are used in call recordings */
	extensionCount?: number;
	/** Retention period of a call recording, the default value is 90 days */
	retentionPeriod?: number;
	/** Maximum number of automatic call recordings per account, the default value is 100 000 */
	maxNumberLimit?: number;
};

/** Specifies a background image oa a card. Acceptable formats are PNG, JPEG, and GIF */
export type RingCentralBackgroundImageInput = {
	/** Must be `BackgroundImage` */
	type?: 'BackgroundImage';
	/** The URL/data URL of an image to be used as a background of a card. Acceptable formats are PNG, JPEG, and GIF */
	url: string;
	fillMode?: RingCentralImageFillModeInput;
	horizontalAlignment?: RingCentralHorizontalAlignmentInput;
	verticalAlignment?: RingCentralVerticalAlignmentInput;
};

/** Personal contact information */
export type RingCentralBasicContactInfoInput = {
	/** Given name */
	firstName?: string;
	/** Family name */
	lastName?: string;
	/** Contact email */
	email?: string;
};

export type RingCentralBasicExtensionInfoResourceInput = {
	id?: string;
	name?: string;
	extensionNumber?: string;
};

/** Describes request for user extension provisioning */
export type RingCentralBatchProvisionUsersRequestItemInput = {
	extensionNumber?: RingCentralExtensionNumberInput;
	/** Extension status. Only "Enabled" can be specified */
	status: 'Enabled';
	/** User's contact information */
	contact: RingCentralBasicContactInfoInput & {
		mobileNumber?: RingCentralPhoneNumberE164Input;
		/** Indicates that contact email is enabled as login name for this user. Please note that email must be unique in this case. */
		emailAsLoginName?: boolean;
	};
	costCenter?: {
		/** Internal identifier of the Cost Center */
		id: string;
	};
	roles?: Array<{
		/** Internal identifier of a role to be assigned */
		id: string;
	}>;
	devices?: Array<{
		deviceInfo: RingCentralDeviceDefinitionInput;
	}>;
	/** Specifies if a welcome/activation email is sent to the new users (within extension status changing from 'Unassigned' to 'NotActivated/Disabled') */
	sendWelcomeEmail?: boolean;
};

export type RingCentralBlockedCallerGreetingInfoInput = {
	/** Type of greeting */
	type?: string;
	preset?: RingCentralPresetInfoInput;
};

/** Status of a phone number */
export type RingCentralBlockedNumberStatusEnumInput = 'Blocked' | 'Allowed';

export type RingCentralBridgeJoinPreferencesInput = {
	/** Specifies if audio is muted for meeting participants (in the preset after joining) */
	audioMuted?: boolean;
	/** Specifies if video is muted for meeting participants (in the preset after joining) */
	videoMuted?: boolean;
	/** Specifies rules for the waiting room before the host starts the meeting. 1) Nobody - No waiting room. Participants are not waiting for meeting start. 2) Everybody - All participants are waiting for meeting start. 3) GuestsOnly - Only unauthenticated participants (guests) are waiting for meeting… */
	waitingRoomRequired?: 'Nobody' | 'Everybody' | 'GuestsOnly' | 'OtherAccount';
	pstn?: RingCentralBridgeJoinPstnPreferencesInput;
};

export type RingCentralBridgeJoinPstnPreferencesInput = {
	/** Specifies whether to play 'Announce yourself' prompt */
	promptAnnouncement?: boolean;
	/** Specifies whether to play 'There are X participants' prompt */
	promptParticipants?: boolean;
};

export type RingCentralBridgePinsInput = {
	pstn?: RingCentralBridgePstnPinsInput;
	web?: RingCentralWebPinInput;
};

export type RingCentralBridgePinsWithoutPstnInput = {
	web?: RingCentralWebPinInput;
};

export type RingCentralBridgePreferencesInput = {
	join?: RingCentralBridgeJoinPreferencesInput;
	/** Specifies enter and exit tones mode. 1) On - Enter and exit tones switched on. 2) Off - Enter and exit tones switched off. 3) ExitOnly - Only exit tones switched on. 4) EnterOnly - Only enter tones switched on. */
	playTones?: 'On' | 'Off' | 'ExitOnly' | 'EnterOnly';
	/** Specifies whether to play music on hold when alone */
	musicOnHold?: boolean;
	/** Specifies if participants can join to a meeting before host. Default value depends on the bridge type: - default bridge (PMI) -> false - other types -> true */
	joinBeforeHost?: boolean;
	/** Specifies if screen sharing is allowed */
	screenSharing?: boolean;
	/** Controls whether recordings are enabled automatically or by user decision */
	recordingsMode?: 'Auto' | 'ForceAuto' | 'User';
	/** Controls whether transcriptions are enabled automatically or by user decision */
	transcriptionsMode?: 'Auto' | 'ForceAuto' | 'User';
	recordings?: RingCentralRecordingsPreferencesInput;
	/** Controls whether participants can start and pause transcription */
	allowEveryoneTranscribeMeetings?: boolean;
};

export type RingCentralBridgePstnPinsInput = {
	/** Host PSTN PIN. If it is not specified while creation, then a PIN will be generated. */
	host?: string;
	/** Participant PSTN PIN. If it is not specified while creation, then a PIN will be generated. */
	participant?: string;
};

export type RingCentralBridgeRequestSecurityInput = {
	/** Specifies if a meeting is password protected. By default, Instant and Scheduled bridges are not password protected. For default (PMI) bridge, password protection will be turned on and the password will be generated if it is not specified while creation. While creation to set password protection… */
	passwordProtected?: boolean;
	/** Specifies a password if bridge meetings should be password protected (passwordProtected field is true). Besides that, if the field is specified in the request but **passwordProtected** field is missing then it means that **passwordProtected** field is set to true. */
	password?: string;
	/** If true, only authenticated users can join to a meeting. */
	noGuests?: boolean;
	/** If true, only users have the same account can join to a meeting. */
	sameAccount?: boolean;
	/** If true, end to end encryption will be enabled for a meeting. */
	e2ee?: boolean;
};

export type RingCentralBulkAddDevicesItemInput = {
	/** Internal identifier of a cost center */
	costCenterId?: string;
	extension: RingCentralBulkOperationExtensionReferenceInput;
} & RingCentralDeviceDefinitionInput;

/** Information about an extension this device is assigned to */
export type RingCentralBulkOperationExtensionReferenceInput = {
	/** Internal identifier of a RingCentral extension */
	id: string;
};

/** Company business address */
export type RingCentralBusinessAddressInfoInput = {
	/** Name of a country */
	country?: string;
	/** Name of a state/province */
	state?: string;
	/** Name of a city */
	city?: string;
	/** Street address */
	street?: string;
	/** Zip code */
	zip?: string;
};

export type RingCentralCallActionInput =
	| 'HoldOff'
	| 'HoldOn'
	| 'ParkOn'
	| 'ParkOff'
	| 'BlindTransfer'
	| 'WarmTransfer'
	| 'DTMFTransfer';

/** The direction of a call */
export type RingCentralCallDirectionEnumInput = 'Inbound' | 'Outbound';

/** Filtering of calls based on the overall call length */
export type RingCentralCallDurationFilterInput = {
	/** Minimum duration of call in seconds */
	minSeconds?: number;
	/** Maximum duration of call in seconds */
	maxSeconds?: number;
};

/** Optional filters that limit the scope of calls (joined via AND) */
export type RingCentralCallFiltersInput = {
	extensionFilters?: RingCentralExtensionFiltersInput;
	/** List of queues extension ids which allows to get data only for calls that were routed through any of these queues */
	queues?: Array<string>;
	/** The direct company numbers the caller called (joined via OR) */
	calledNumbers?: Array<string>;
	/** Specifies the call directions relative to the scope specified in grouping object (joined via OR). Not applicable to internal origin calls with company scope */
	directions?: Array<RingCentralDirectionInput>;
	/** Specifies whether an external party was present in the initial segment of the call (joined via OR) */
	origins?: Array<RingCentralOriginInput>;
	/** Filtering of calls by first response (joined via OR) */
	callResponses?: Array<RingCentralCallResponseInput>;
	/** Filtering of calls by the nature of call result (joined via OR) */
	callResults?: Array<RingCentralCallResultInput>;
	/** Filtering of calls by presence of specific segment (joined via OR) */
	callSegments?: Array<RingCentralCallSegmentFilterInput>;
	/** Filtering of calls by presence of specific action (joined via OR) */
	callActions?: Array<RingCentralCallActionInput>;
	/** Filtering of calls by company's business hours or after hours (joined via OR) */
	companyHours?: Array<RingCentralCompanyHoursOptionsInput>;
	callDuration?: RingCentralCallDurationFilterInput;
	timeSpent?: RingCentralTimeSpentFilterInput;
	/** Filtering calls that were within or out of queue SLA (joined via OR). Only applicable to Queues grouping */
	queueSla?: Array<RingCentralQueueSlaOptionsInput>;
	/** Filtering of calls based on how the call started from the callee perspective (joined via OR). If the call is outbound relative to the grouping scope, CallType is Outbound */
	callTypes?: Array<RingCentralCallTypeInput>;
};

/** Type of call log synchronization request: full or incremental sync */
export type RingCentralCallLogSyncTypeEnumInput = 'FSync' | 'ISync';

export type RingCentralCallMonitoringExtensionInfoInput = {
	/** Internal identifier of an extension. Only the following extension types are allowed: User, DigitalUser, VirtualUser, FaxUser, Limited */
	id?: string;
	/** Set of call monitoring group permissions granted to a specified extension. In order to remove a specified extension from a call monitoring group use an empty value */
	permissions?: Array<'Monitoring' | 'Monitored'>;
};

/** Call queue information */
export type RingCentralCallQueueIdInput = {
	/** Internal identifier of a call queue */
	id?: string;
};

export type RingCentralCallQueueIdResourceInput = {
	/** Internal identifier of a call queue */
	id?: string;
};

/** For Call Queue extension type only. Please note that legacy 'Department' extension type corresponds to 'Call Queue' extensions in modern RingCentral product terminology */
export type RingCentralCallQueueInfoRequestInput = {
	/** Target percentage of calls that must be answered by agents within the service level time threshold */
	slaGoal?: number;
	slaThresholdSeconds?: number;
	includeAbandonedCalls?: boolean;
	abandonedThresholdSeconds?: number;
};

/** Call queue member information */
export type RingCentralCallQueueMemberIdInput = {
	/** Internal identifier of an extension - queue member */
	id?: string;
};

/** Call queue service level settings */
export type RingCentralCallQueueServiceLevelSettingsInput = {
	/** Target percentage of calls that must be answered by agents within the service level time threshold */
	slaGoal?: number;
	/** The period of time in seconds that is considered to be an acceptable service level */
	slaThresholdSeconds?: number;
	/** Includes abandoned calls (when callers hang up prior to being served by an agent) into service-level calculation */
	includeAbandonedCalls?: boolean;
	/** Abandoned calls that are shorter than the defined period of time in seconds will not be included into the calculation of Service Level */
	abandonedThresholdSeconds?: number;
};

export type RingCentralCallQueueUpdateMemberPresenceInput = {
	member?: RingCentralCallQueueMemberIdInput;
	/** Call queue member availability for calls of this queue */
	acceptCurrentQueueCalls?: boolean;
};

export type RingCentralCallRecordingExtensionResourceInput = {
	/** Internal identifier of an extension */
	id?: string;
	uri?: string;
	extensionNumber?: string;
	type?: string;
	/** Direction of call */
	callDirection?: 'Outbound' | 'Inbound' | 'All';
};

export type RingCentralCallResponseInput =
	| 'Answered'
	| 'NotAnswered'
	| 'Connected'
	| 'NotConnected';

export type RingCentralCallResultInput =
	| 'Completed'
	| 'Abandoned'
	| 'Voicemail'
	| 'Unknown'
	| 'Missed'
	| 'Accepted';

export type RingCentralCallSegmentFilterInput = {
	segment: RingCentralCallSegmentOptionsInput;
	length?: RingCentralCallSegmentLengthFilterInput;
};

/** Duration bounds for the segment */
export type RingCentralCallSegmentLengthFilterInput = {
	/** Minimum duration of segment in seconds */
	minSeconds?: number;
	/** Maximum duration of segment in seconds */
	maxSeconds?: number;
};

/** Call segment for filtering */
export type RingCentralCallSegmentOptionsInput =
	| 'Ringing'
	| 'LiveTalk'
	| 'Hold'
	| 'Park'
	| 'Transfer'
	| 'IvrPrompt'
	| 'Voicemail'
	| 'VmGreeting'
	| 'Setup';

/** The type of call transport. 'PSTN' indicates that a call leg was initiated from the PSTN network provider; 'VoIP' - from an RC phone. */
export type RingCentralCallTransportEnumInput = 'PSTN' | 'VoIP';

export type RingCentralCallTypeInput =
	| 'Direct'
	| 'FromQueue'
	| 'ParkRetrieval'
	| 'Transferred'
	| 'Outbound'
	| 'Overflow';

/** The type of call */
export type RingCentralCallTypeEnumInput = 'Voice' | 'Fax';

export type RingCentralCalledNumberInfoInput = {
	/** Called phone number */
	phoneNumber?: string;
};

export type RingCentralCallerIdByDeviceInfoRequestInput = {
	/** If 'PhoneNumber' value is specified, then a certain phone number is shown as a caller ID when using this telephony feature. If 'Blocked' value is specified, then a caller ID is hidden. The value 'CurrentLocation' can be specified for 'RingOut' feature only. The default is 'PhoneNumber' =… */
	type?: string;
	phoneInfo?: RingCentralCallerIdPhoneInfoRequestInput;
};

/** Caller ID settings by device */
export type RingCentralCallerIdByDeviceRequestInput = {
	device?: RingCentralCallerIdDeviceInfoRequestInput;
	callerId?: RingCentralCallerIdByDeviceInfoRequestInput;
};

export type RingCentralCallerIdByFeatureInfoRequestInput = {
	/** If 'PhoneNumber' value is specified, then a certain phone number is shown as a caller ID when using this telephony feature. If 'Blocked' value is specified, then a caller ID is hidden. The value 'CurrentLocation' can be specified for 'RingOut' feature only. The default is 'PhoneNumber' =… */
	type?: string;
	phoneInfo?: RingCentralCallerIdPhoneInfoRequestInput;
};

/** Caller ID settings by feature */
export type RingCentralCallerIdByFeatureRequestInput = {
	feature?:
		| 'RingOut'
		| 'RingMe'
		| 'CallFlip'
		| 'FaxNumber'
		| 'AdditionalSoftphone'
		| 'Alternate'
		| 'CommonPhone'
		| 'MobileApp'
		| 'Delegated';
	callerId?: RingCentralCallerIdByFeatureInfoRequestInput;
};

export type RingCentralCallerIdDeviceInfoRequestInput = {
	/** Internal identifier of a device */
	id?: string;
};

export type RingCentralCallerIdPhoneInfoRequestInput = {
	/** Internal identifier of a phone number */
	id?: string;
};

export type RingCentralCallersInfoRequestInput = {
	/** Phone number of a caller */
	callerId?: string;
	/** Contact name of a caller */
	name?: string;
};

export type RingCentralCommonEmergencyLocationAddressInfoInput =
	| RingCentralCommonEmergencyLocationAddressInfoDefaultInput
	| RingCentralCommonEmergencyLocationAddressInfoAuInput
	| RingCentralCommonEmergencyLocationAddressInfoFrInput;

export type RingCentralCommonEmergencyLocationAddressInfoAuInput = {
	/** Country name */
	country?: string;
	/** Internal identifier of a country */
	countryId?: string;
	/** ISO code of a country */
	countryIsoCode?: string;
	/** Full name of a country */
	countryName?: string;
	/** State/Province name. Mandatory for the USA, the UK and Canada */
	state?: string;
	/** Internal identifier of a state */
	stateId?: string;
	/** ISO code of a state */
	stateIsoCode?: string;
	/** Full name of a state */
	stateName?: string;
	/** City name */
	city?: string;
	/** The name of the street (the field is utilized as 'streetName' field for AU addresses) */
	street?: string;
	/** Company name */
	companyName?: string;
	/** (Optional) Building name */
	buildingName?: string;
	/** Street type */
	streetType?: string;
	/** Building/street number */
	buildingNumber?: string;
	/** Second line address (apartment, suite, unit, building, floor, etc.) */
	street2?: string;
	/** Postal (Zip) code */
	zip?: string;
	/** Customer name */
	customerName?: string;
};

export type RingCentralCommonEmergencyLocationAddressInfoDefaultInput = {
	/** Country name */
	country?: string;
	/** Internal identifier of a country */
	countryId?: string;
	/** ISO code of a country */
	countryIsoCode?: string;
	/** Full name of a country */
	countryName?: string;
	/** State/Province name. Mandatory for the USA, the UK and Canada */
	state?: string;
	/** Internal identifier of a state */
	stateId?: string;
	/** ISO code of a state */
	stateIsoCode?: string;
	/** Full name of a state */
	stateName?: string;
	/** City name */
	city?: string;
	/** First line address */
	street?: string;
	/** Second line address (apartment, suite, unit, building, floor, etc.) */
	street2?: string;
	/** Postal (Zip) code */
	zip?: string;
	/** Customer name */
	customerName?: string;
};

export type RingCentralCommonEmergencyLocationAddressInfoFrInput = {
	/** Country name */
	country?: string;
	/** Internal identifier of a country */
	countryId?: string;
	/** ISO code of a country */
	countryIsoCode?: string;
	/** Full name of a country */
	countryName?: string;
	/** State/Province name. Mandatory for the USA, the UK and Canada */
	state?: string;
	/** Internal identifier of a state */
	stateId?: string;
	/** ISO code of a state */
	stateIsoCode?: string;
	/** Full name of a state */
	stateName?: string;
	/** City name */
	city?: string;
	/** The name of the street (The field is utilized as 'streetName' field for FR addresses) */
	street?: string;
	/** Company name */
	companyName?: string;
	/** (Optional) Building name */
	buildingName?: string;
	/** Building/street number */
	buildingNumber?: string;
	/** Second line address (apartment, suite, unit, building, floor, etc.) */
	street2?: string;
	/** Postal (Zip) code */
	zip?: string;
	/** Customer name */
	customerName?: string;
};

export type RingCentralCompanyAnsweringRuleCalledNumberInfoInput = {
	/** Internal identifier of an account phone number */
	id?: string;
	/** Phone number of a callee */
	phoneNumber?: string;
};

export type RingCentralCompanyAnsweringRuleCallersInfoRequestInput = {
	/** Phone number of a caller */
	callerId?: string;
	/** Displayed name for a caller ID */
	name?: string;
};

/** Extension to which the call is forwarded in 'Bypass' mode */
export type RingCentralCompanyAnsweringRuleExtensionInfoRequestInput = {
	/** Internal identifier of an extension */
	id?: string;
};

/** Schedule when an answering rule should be applied */
export type RingCentralCompanyAnsweringRuleScheduleInfoRequestInput = {
	weeklyRanges?: RingCentralCompanyAnsweringRuleWeeklyScheduleInfoRequestInput;
	/** Specific data ranges. If specified, weeklyRanges cannot be specified */
	ranges?: Array<RingCentralRangesInfoInput>;
	/** Reference to Business Hours or After Hours schedule */
	ref?: 'BusinessHours' | 'AfterHours';
};

export type RingCentralCompanyAnsweringRuleTimeIntervalRequestInput = {
	/** Time in format hh:mm */
	from?: string;
	/** Time in format hh:mm */
	to?: string;
};

/** Weekly schedule. If specified, ranges cannot be specified */
export type RingCentralCompanyAnsweringRuleWeeklyScheduleInfoRequestInput = {
	/** Time interval for a particular day */
	monday?: Array<RingCentralCompanyAnsweringRuleTimeIntervalRequestInput>;
	/** Time interval for a particular day */
	tuesday?: Array<RingCentralCompanyAnsweringRuleTimeIntervalRequestInput>;
	/** Time interval for a particular day */
	wednesday?: Array<RingCentralCompanyAnsweringRuleTimeIntervalRequestInput>;
	/** Time interval for a particular day */
	thursday?: Array<RingCentralCompanyAnsweringRuleTimeIntervalRequestInput>;
	/** Time interval for a particular day */
	friday?: Array<RingCentralCompanyAnsweringRuleTimeIntervalRequestInput>;
	/** Time interval for a particular day */
	saturday?: Array<RingCentralCompanyAnsweringRuleTimeIntervalRequestInput>;
	/** Time interval for a particular day */
	sunday?: Array<RingCentralCompanyAnsweringRuleTimeIntervalRequestInput>;
};

/** Schedule when an answering rule is applied */
export type RingCentralCompanyBusinessHoursScheduleInfoInput = {
	weeklyRanges?: RingCentralWeeklyScheduleInfoInput;
};

export type RingCentralCompanyHoursOptionsInput =
	| 'BusinessHours'
	| 'AfterHours';

export type RingCentralConferencePhoneNumberInfoInput = {
	/** Dial-in phone number to connect to a conference */
	phoneNumber?: string;
	/** The value should be `true` if the number is default for the conference. Default conference number is a domestic number that can be set by user (otherwise it is set by the system). Only one default number per country is allowed */
	default?: boolean;
};

export type RingCentralContactAddressInfoInput = {
	/** Street address */
	street?: string;
	/** City name */
	city?: string;
	/** Country name */
	country?: string;
	/** State/province name */
	state?: string;
	/** Zip/Postal code */
	zip?: string;
};

export type RingCentralContactAddressInfoResourceInput = {
	street?: string;
	city?: string;
	state?: string;
	zip?: string;
	country?: string;
};

/** User's business address. The default is Company (Auto-Receptionist) settings */
export type RingCentralContactBusinessAddressInfoInput = {
	/** Country name of a user's company */
	country?: string;
	/** State/province name of a user's company. Mandatory for the USA, UK and Canada */
	state?: string;
	/** City name of a user's company */
	city?: string;
	/** Street address of a user's company */
	street?: string;
	/** Zip code of a user's company */
	zip?: string;
};

/** Contact Information */
export type RingCentralContactInfoCreationRequestInput = {
	/** For User extension type only. Extension user first name */
	firstName?: string;
	/** For User extension type only. Extension user last name */
	lastName?: string;
	/** Extension user company name */
	company?: string;
	jobTitle?: string;
	/** Email of extension user */
	email?: string;
	/** Extension user contact phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format */
	businessPhone?: string;
	/** Extension user mobile (**non** Toll Free) phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) (with '+' sign) format */
	mobilePhone?: string;
	businessAddress?: RingCentralContactBusinessAddressInfoInput;
	/** If `true` then contact email is enabled as login name for this user. Please note that email should be unique in this case. The default value is `false` */
	emailAsLoginName?: boolean;
	pronouncedName?: RingCentralPronouncedNameInfoInput;
	/** Extension user department, if any */
	department?: string;
};

export type RingCentralContactInfoUpdateRequestInput = {
	/** For User extension type only. Extension user first name */
	firstName?: string;
	/** For User extension type only. Extension user last name */
	lastName?: string;
	/** Extension user company name */
	company?: string;
	jobTitle?: string;
	/** Email of extension user */
	email?: string;
	/** Extension user contact phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format */
	businessPhone?: string;
	/** Extension user mobile (**non** Toll Free) phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) (with '+' sign) format */
	mobilePhone?: string;
	businessAddress?: RingCentralContactBusinessAddressInfoInput;
	/** If `true` then contact email is enabled as login name for this user. Please note that email should be unique in this case. The default value is `false` */
	emailAsLoginName?: boolean;
	pronouncedName?: RingCentralPronouncedNameInfoInput;
	/** Extension user department, if any */
	department?: string;
};

/** An array containing the attachment identifiers that need to be attached to the content. */
export type RingCentralContentAttachmentIdsInput =
	Array<RingCentralAttachmentIdInput>;

/** Identity identifier of the author of content. Not mandatory on creation, by default it uses the token's user first identity on channel. */
export type RingCentralContentAuthorIdentityIdInput = string;

/** Auto submitted content: - won't reopen tasks or interventions - can be used to send automatic messages like asking an user to follow on twitter, sending a survey, etc, - doesn't get included in statistics */
export type RingCentralContentAutoSubmittedFieldInput = boolean;

/** The content's body. On creation this field is mandatory except for WhatsApp content using templates. The following are the max length restrictions for the different channels supported. Channel and max length * Apple Messages For Business (max length 10000) * Email (max length 262144) * RingCX… */
export type RingCentralContentBodyInput = string;

/** Applicable to WhatsApp channels only. Component configuration of the Whatsapp template to use for the content. All available components are visible on the Whatsapp Business Manager interface. */
export type RingCentralContentComponentsInput = Array<{
	type?: string;
	parameters?: Array<{
		type?: string;
		text?: string;
	}>;
}>;

/** Additional data of the content. The contextData hash keys are the custom fields keys. */
export type RingCentralContentContextDataInput = Record<string, string>;

/** Applicable on Email channels only. An array containing the email addresses used in sections of the email. This parameter is mandatory when initiating a discussion. */
export type RingCentralContentEmailAddressesInput =
	Array<RingCentralSocMsgEmailAddressInput>;

/** The content identifier to which this content is a reply to. On creation, if omitted, a new discussion will be created. If the channel does not support to initiate discussion this parameter is mandatory. */
export type RingCentralContentInReplyToContentIdInput = string;

/** Applicable on SMS/WhatsApp channels only. Must be a phone number to which the message will be sent. It must be in the E.164 format. For example: +33634231224. This parameter is mandatory when initiating a discussion. */
export type RingCentralContentPhoneNumbersInput =
	Array<RingCentralSocMsgPhoneNumberInput>;

/** True if the content is publicly visible on the remote channel (default). Private content is NOT supported on every channel. */
export type RingCentralContentPublicInput = boolean;

/** Identifier of the channel. On creation if `inReplyToContentId` is specified, the channel will be determined from it. Otherwise, this parameter is mandatory. */
export type RingCentralContentSourceIdInput = string;

/** Content status. */
export type RingCentralContentStatusInput =
	| 'New'
	| 'Assigned'
	| 'Replied'
	| 'UserReply'
	| 'UserInitiated'
	| 'Ignored';

export type RingCentralContentStatusesInput =
	Array<RingCentralContentStatusInput>;

/** Applicable to WhatsApp channels only. Language of the Whatsapp template to use for the content. All available template languages are visible on the Whatsapp Business Manager interface. Language specified must conform to the ISO 639-1 alpha-2 codes for representing the names of languages. */
export type RingCentralContentTemplateLanguageInput = string;

/** Applicable to WhatsApp channels only. Name of the Whatsapp template to use for the content. All available template names are visible on the Whatsapp Business Manager interface. */
export type RingCentralContentTemplateNameInput = string;

/** Applicable to Email channels only. The subject of the email. This field is mandatory when initiating a discussion. */
export type RingCentralContentTitleInput = string;

/** Cost center information. Applicable if Cost Center feature is enabled. The default is `root` cost center value */
export type RingCentralCostCenterInfoInput = {
	/** Internal identifier of a cost center */
	id?: string;
	/** Name of a cost center */
	name?: string;
};

/** Optional. Dialing plan country data. If not specified, then extension home country is applied by default. */
export type RingCentralCountryIdInput = number;

export type RingCentralCountryInfoBasicModelInput =
	RingCentralCountryInfoMinimalModelInput & {
		/** The official name of a country */
		name?: string;
	};

export type RingCentralCountryInfoMinimalModelInput = {
	/** Internal identifier of a country */
	id?: string;
	/** Canonical URI of a country resource */
	uri?: string;
};

export type RingCentralCountryInfoShortModelInput =
	RingCentralCountryInfoBasicModelInput & {
		/** A ISO country code value complying with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. */
		isoCode?: string;
		/** Country calling code defined by [ITU-T](http://en.wikipedia.org/wiki/ITU-T) recommendations [E.123](http://en.wikipedia.org/wiki/E.123) and [E.164](http://en.wikipedia.org/wiki/E.164), see [Calling Codes](http://en.wikipedia.org/wiki/List_of_country_calling_codes) */
		callingCode?: string;
	};

export type RingCentralCreateAnsweringRuleForwardingNumberInfoInput = {
	/** Internal identifier of a forwarding number */
	id?: string;
	/** Canonical URI of a forwarding/call flip phone number */
	uri?: string;
	/** Forwarding/Call flip phone number */
	phoneNumber?: string;
	/** Forwarding/Call flip number title */
	label?: string;
	/** Type of forwarding number */
	type?:
		| 'Home'
		| 'Mobile'
		| 'Work'
		| 'PhoneLine'
		| 'Outage'
		| 'Other'
		| 'BusinessMobilePhone'
		| 'ExternalCarrier'
		| 'ExtensionApps';
};

/** Forwarding device information. Applicable for 'PhoneLine' type only. Cannot be specified together with 'phoneNumber' parameter */
export type RingCentralCreateForwardingNumberDeviceInfoInput = {
	/** Internal identifier of the other extension device */
	id?: string;
};

export type RingCentralCreateSwitchInfoInput = {
	/** Unique identifier of a network switch. The supported formats are: XX:XX:XX:XX:XX:XX (symbols 0-9 and A-F) for MAC address and X.X.X.X for IP address (symbols 0-255) */
	chassisId: string;
	/** Switch entity extension for better diversity. Should be used together with chassisId. */
	port?: string;
	/** Name of a network switch */
	name?: string;
	site?: RingCentralSwitchSiteInfoInput;
	emergencyAddress?: RingCentralEmergencyAddressInfoInput;
	emergencyLocation?: RingCentralEmergencyLocationInfoInput;
};

export type RingCentralCreateWirelessPointInput = {
	/** Unique 48-bit identifier of wireless access point that follows MAC address conventions. Mask: XX:XX:XX:XX:XX:XX, where X can be a symbol in the range of 0-9 or A-F */
	bssid: string;
	/** Wireless access point name */
	name: string;
	site?: RingCentralEmergencyAddressAutoUpdateSiteInfoInput;
	emergencyAddress?: RingCentralEmergencyAddressInfoInput;
	emergencyLocation?: RingCentralEmergencyLocationInfoInput;
};

export type RingCentralCurrencyResourceInput = {
	id?: string;
	code?: string;
	name?: string;
	symbol?: string;
	minorSymbol?: string;
};

export type RingCentralCustomFieldInfoInput = {
	/** Internal identifier of a custom field */
	id?: string;
	/** Custom field value */
	value?: string;
	displayName?: string;
};

export type RingCentralCustomGreetingInfoRequestInput = {
	/** Internal identifier of a custom user greeting */
	id?: string;
};

/** List of users whose data is collected. The following data will be exported: posts, tasks, events, etc. posted by the user(s); posts addressing the user(s) via direct and @Mentions; tasks assigned to the listed user(s). The list of 10 users per request is supported. */
export type RingCentralDataExportTaskContactInfoInput = {
	/** Internal identifier of a contact */
	id?: string;
	/** Email address of a contact */
	email?: string;
};

export type RingCentralDayOfWeekInput =
	| 'Sunday'
	| 'Monday'
	| 'Tuesday'
	| 'Wednesday'
	| 'Thursday'
	| 'Friday'
	| 'Saturday';

/** The indication of a number to be deleted - either "id" or "phoneNumber" must be specified. */
export type RingCentralDeletePhoneNumbersRequestItemInput = {
	id?: RingCentralPhoneNumberIdInput;
	phoneNumber?: RingCentralPhoneNumberE164Input;
};

export type RingCentralDeviceDefinitionInput = {
	/** Device type. Only "OtherPhone" and "WebRTC" device types are supported at the moment */
	type: 'OtherPhone' | 'WebRTC';
	/** Only "address" is supported at the moment */
	emergency:
		| {
				address: RingCentralPostalAddressInput;
		  }
		| {
				location: {
					/** Emergency location ID */
					id: string;
				};
		  };
	phoneInfo:
		| RingCentralPhoneNumberDefinitionTollTypeInput
		| RingCentralPhoneNumberDefinitionPreferredAreaCodeInput
		| RingCentralPhoneNumberDefinitionDirectNumberWithReservationIdInput
		| RingCentralPhoneNumberDefinitionNumberIdInput;
};

/** Device emergency settings */
export type RingCentralDeviceEmergencyInfoInput = {
	address?: RingCentralCommonEmergencyLocationAddressInfoDefaultInput;
	location?: RingCentralDeviceEmergencyLocationInfoInput;
	/** Specifies if emergency address is out of country */
	outOfCountry?: boolean;
	/** Emergency address status */
	addressStatus?: 'Valid' | 'Invalid' | 'Provisioning';
	/** Visibility of an emergency response location. If `Private` is set, then location is visible only for the restricted number of users, specified in `owners` array */
	visibility?: 'Private' | 'Public';
	/** Resulting status of the emergency address synchronization. Returned if `syncEmergencyAddress` parameter is set to `true` */
	syncStatus?:
		| 'Verified'
		| 'Updated'
		| 'Deleted'
		| 'NotRequired'
		| 'Unsupported'
		| 'Failed';
	/** Ability to register new emergency address for a phone line using devices sharing this line or only main device (line owner) */
	addressEditableStatus?: 'MainDevice' | 'AnyDevice';
};

/** Company emergency response location details */
export type RingCentralDeviceEmergencyLocationInfoInput = {
	/** Internal identifier of the emergency response location */
	id?: string;
	/** Location name */
	name?: string;
	/** Address format ID */
	addressFormatId?: string;
};

/** Device feature */
export type RingCentralDeviceFeatureEnumInput =
	| 'BLA'
	| 'CommonPhone'
	| 'Intercom'
	| 'Paging'
	| 'HELD';

/** Device information */
export type RingCentralDeviceInfoRequestInput = {
	/** Device unique identifier, retrieved at previous session (if any) */
	id?: string;
	/** Supported for iOS devices only. Certificate name (used by iOS applications for APNS subscription) */
	appExternalId?: string;
	/** Computer name (for devices of `SoftPhone` type only) */
	computerName?: string;
	/** Endpoint/device instance identifier for Softphone and mobile applications */
	serial?: string;
};

/** Information on extension that the device is assigned to */
export type RingCentralDeviceUpdateExtensionInfoInput = {
	/** Internal identifier of an extension */
	id?: string;
};

/** Information on phone lines added to a device */
export type RingCentralDeviceUpdatePhoneLinesInfoInput = {
	/** Information on phone lines added to a device */
	phoneLines?: Array<RingCentralUpdateDevicePhoneInfoInput>;
};

/** This grouping allows to specify the `groupBy` option by which the data in the response will be grouped */
export type RingCentralDirectGroupingInput = {
	groupBy: RingCentralGroupingOptionsInput;
	/** This field can be used to specify unique identifiers of entities selected in `groupBy` field. The response data will be limited to these entities only */
	keys?: Array<string>;
};

export type RingCentralDirectionInput = 'Inbound' | 'Outbound';

/** Emergency response location information */
export type RingCentralERLLocationInfoInput = {
	/** Internal identifier of an emergency response location */
	id?: string;
	/** Emergency response location name */
	name?: string;
	/** Address format ID */
	addressFormatId?: string;
};

export type RingCentralEmergencyAddressAutoUpdateSiteInfoInput = {
	/** Internal identifier of a site */
	id?: string;
	/** Name pf a site */
	name?: string;
};

export type RingCentralEmergencyAddressInfoInput =
	RingCentralCommonEmergencyLocationAddressInfoInput & {
		/** Resulting status of emergency address synchronization. Returned for 'Get Device Info' request if `syncEmergencyAddress` parameter is set to `true` */
		syncStatus?:
			| 'Verified'
			| 'Updated'
			| 'Deleted'
			| 'NotRequired'
			| 'Unsupported'
			| 'Failed';
	};

export type RingCentralEmergencyAddressStatusInput =
	| 'Valid'
	| 'Invalid'
	| 'Provisioning';

/** Emergency response location information */
export type RingCentralEmergencyLocationInfoInput = {
	/** Internal identifier of an emergency response location */
	id: string;
	/** Emergency response location name */
	name?: string;
	/** Address format ID */
	addressFormatId?: string;
};

export type RingCentralEmergencyLocationUsageStatusInput =
	| 'Active'
	| 'Inactive';

/** Address for emergency cases. The same emergency address is assigned to all numbers of a single device. If the emergency address is also specified in `emergency` resource, then this value is ignored */
export type RingCentralEmergencyServiceAddressResourceRequestInput = {
	street?: string;
	street2?: string;
	city?: string;
	zip?: string;
	customerName?: string;
	/** State/province name */
	state?: string;
	/** Internal identifier of a state */
	stateId?: string;
	/** Country name */
	country?: string;
	/** Internal identifier of a country */
	countryId?: string;
};

export type RingCentralEventRecurrenceInfoInput = {
	/** Event recurrence settings. For non-periodic events the value is `None`. Must be greater or equal to event duration: 1- Day/Weekday; 7 - Week; 28 - Month; 365 - Year */
	schedule?: 'None' | 'Day' | 'Weekday' | 'Week' | 'Month' | 'Year';
	/** Condition of ending an event */
	endingCondition?: 'None' | 'Count' | 'Date';
	/** Count of event iterations. For periodic events only. Value range is 1 - 10. Must be specified if `endingCondition` is `Count` */
	endingAfter?: number;
	/** Iterations ending datetime for periodic events in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format */
	endingOn?: string;
};

/** Controls whether participants can start and pause recording */
export type RingCentralEveryoneCanControlInput = {
	/** Controls whether preference is enabled */
	enabled?: boolean;
	/** Describes whether preference is locked on Service Web */
	locked?: boolean;
};

export type RingCentralExtensionBulkUpdateInfoInput = {
	/** Internal identifier of an extension */
	id?: string;
	status?: 'Disabled' | 'Enabled' | 'NotActivated' | 'Frozen';
	statusInfo?: RingCentralExtensionStatusInfoInput;
	/** Type of suspension */
	reason?: string;
	/** Free form user comment */
	comment?: string;
	/** Extension number available */
	extensionNumber?: string;
	contact?: RingCentralContactInfoUpdateRequestInput;
	regionalSettings?: RingCentralExtensionRegionalSettingRequestInput;
	setupWizardState?: RingCentralSetupWizardStateForUpdateEnumInput;
	/** Additional extension identifier created by partner application and applied on client side */
	partnerId?: string;
	/** IVR PIN */
	ivrPin?: string;
	/** Password for extension */
	password?: string;
	callQueueInfo?: RingCentralCallQueueInfoRequestInput;
	transition?: RingCentralUserTransitionInfoInput;
	costCenter?: RingCentralCostCenterInfoInput;
	customFields?: Array<RingCentralCustomFieldInfoInput>;
	/** Hides extension from showing in company directory. Supported for extensions of User type only */
	hidden?: boolean;
	site?: RingCentralProvisioningSiteInfoInput;
	/** Extension type. Please note that legacy 'Department' extension type corresponds to 'Call Queue' extensions in modern RingCentral product terminology */
	type?:
		| 'User'
		| 'FaxUser'
		| 'VirtualUser'
		| 'DigitalUser'
		| 'Department'
		| 'Announcement'
		| 'Voicemail'
		| 'SharedLinesGroup'
		| 'PagingOnly'
		| 'IvrMenu'
		| 'ApplicationExtension'
		| 'ParkLocation'
		| 'DelegatedLinesGroup';
	/** List of non-RC internal identifiers assigned to an extension */
	references?: Array<RingCentralReferenceInfoInput>;
};

export type RingCentralExtensionCallQueueUpdatePresenceInput = {
	callQueue?: RingCentralCallQueueIdInput;
	/** Call queue agent availability for calls of this queue */
	acceptCalls?: boolean;
};

export type RingCentralExtensionCountryInfoRequestInput = {
	/** Internal identifier of a country */
	id?: string;
};

export type RingCentralExtensionCurrencyInfoRequestInput = {
	/** Internal Identifier of a currency */
	id?: string;
};

/** Specifies filtering based on extension ids */
export type RingCentralExtensionFiltersInput = {
	/** List of extension ids to match against incoming calls, joined via OR condition. Only applicable for `groupByMembers` options and Users, IVRs, SharedLines and Queues in `groupBy` */
	fromIds?: Array<string>;
	/** List of extension ids to match against outgoing calls, joined via OR condition. Limited to the extension id that first accepted the call. Only applicable for `groupByMembers` options and Users, IVRs and SharedLines in `groupBy` */
	toIds?: Array<string>;
};

export type RingCentralExtensionFormattingLocaleInfoRequestInput = {
	/** Internal Identifier of a formatting language */
	id?: string;
};

export type RingCentralExtensionGreetingLanguageInfoRequestInput = {
	/** Internal identifier of a greeting language */
	id?: string;
};

export type RingCentralExtensionLanguageInfoRequestInput = {
	/** Internal identifier of a language */
	id?: string;
};

/** Short number of an extension. Actual max length depends on system length limit for extension. */
export type RingCentralExtensionNumberInput = string;

export type RingCentralExtensionRegionalSettingRequestInput = {
	homeCountry?: RingCentralExtensionCountryInfoRequestInput;
	timezone?: RingCentralExtensionTimezoneInfoRequestInput;
	language?: RingCentralExtensionLanguageInfoRequestInput;
	greetingLanguage?: RingCentralExtensionGreetingLanguageInfoRequestInput;
	formattingLocale?: RingCentralExtensionFormattingLocaleInfoRequestInput;
	currency?: RingCentralExtensionCurrencyInfoRequestInput;
	/** Time format setting */
	timeFormat?: '12h' | '24h';
};

/** Extension status */
export type RingCentralExtensionStatusInput =
	| 'Enabled'
	| 'Disabled'
	| 'Frozen'
	| 'NotActivated'
	| 'Unassigned';

/** Status information (reason, comment). Returned for 'Disabled' status only */
export type RingCentralExtensionStatusInfoInput = {
	/** A free-form user comment, describing the status change reason */
	comment?: string;
	/** Type of suspension */
	reason?:
		| 'SuspendedVoluntarily'
		| 'SuspendedInvoluntarily'
		| 'CancelledVoluntarily'
		| 'CancelledInvoluntarily';
	/** Date until which an account will get deleted. The default value is 30 days since the current date */
	till?: string;
};

export type RingCentralExtensionTimezoneInfoRequestInput = {
	/** Internal identifier of a timezone */
	id?: string;
};

export type RingCentralFavoriteContactResourceInput = {
	id?: number;
	extensionId?: string;
	accountId?: string;
	contactId?: string;
};

export type RingCentralFaxRequestToInput = {
	/** Phone number in E.164 (with '+' sign) format */
	phoneNumber?: string;
	/** Name of a fax recipient that will be listed on a fax cover page */
	name?: string;
};

/** Fax only. Resolution of a fax message. 'High' for black and white image scanned at 200 dpi, 'Low' for black and white image scanned at 100 dpi */
export type RingCentralFaxResolutionEnumInput = 'High' | 'Low';

/** Federation types for search */
export type RingCentralFederationTypesInput = 'All' | 'Regular' | 'AdminOnly';

export type RingCentralFixedAnswerModelInput =
	RingCentralRegQuestionBaseModelInput & {
		/** The list of answer IDs */
		answerIds: Array<string>;
	};

export type RingCentralFixedOrderAgentsInput = {
	extension?: RingCentralFixedOrderAgentsExtensionInfoInput;
	/** Ordinal of an agent (call queue member) */
	index?: number;
};

export type RingCentralFixedOrderAgentsExtensionInfoInput = {
	/** Internal identifier of an extension */
	id?: string;
	/** Canonical URI of an extension */
	uri?: string;
	/** Number of extension */
	extensionNumber?: string;
	/** Name of agent extension */
	name?: string;
};

/** Formatting language preferences for numbers, dates and currencies */
export type RingCentralFormattingLocaleInfoInput = {
	/** Internal identifier of a formatting language */
	id?: string;
	/** Localization code of a formatting language */
	localeCode?: string;
	/** Official name of a formatting language */
	name?: string;
};

/** Forwarding parameters. Returned if 'ForwardCalls' is specified in 'callHandlingAction'. These settings determine the forwarding numbers to which the call will be forwarded */
export type RingCentralForwardingInfoInput = {
	/** Specifies if the user's softphone(s) are notified before forwarding the incoming call to desk phones and forwarding numbers */
	notifyMySoftPhones?: boolean;
	/** Deprecated parameter. Specifies if the administrator's softphone is notified before forwarding the incoming call to desk phones and forwarding numbers. The default value is `false` */
	notifyAdminSoftPhones?: boolean;
	/** Number of rings before forwarding starts */
	softPhonesRingCount?: number;
	/** Specifies that desktop and mobile applications of the user will ring till the end of their forwarding list. If set to `true` then `softPhonesRingCount` is ignored */
	softPhonesAlwaysRing?: boolean;
	/** Specifies the order in which the forwarding numbers ring. 'Sequentially' means that forwarding numbers are ringing one at a time, in order of priority. 'Simultaneously' means that forwarding numbers are ring all at the same time */
	ringingMode?: 'Sequentially' | 'Simultaneously';
	/** Information on a call forwarding rule */
	rules?: Array<RingCentralForwardingRuleInfoInput>;
	/** Specifies if desktop and mobile applications of the user are notified before (true) or after (false) forwarding the incoming call to desk phones and forwarding numbers. Applicable only if `notifyMySoftPhones` parameter is set to `true` */
	softPhonesPositionTop?: boolean;
	/** Deprecated parameter. Specifies if mobile timeout is activated for the rule */
	mobileTimeout?: boolean;
};

/** Forwarding parameters. Returned if 'ForwardCalls' is specified in 'callHandlingAction'. These settings determine the forwarding numbers to which the call will be forwarded */
export type RingCentralForwardingInfoCreateRuleRequestInput = {
	/** Specifies if the first ring on desktop/mobile apps is enabled. The default value is `true` */
	notifyMySoftPhones?: boolean;
	/** Deprecated parameter. Specifies if the administrator's softphone (desktop application) is notified before forwarding the incoming call to desk phones and forwarding numbers. The default value is `true`. */
	notifyAdminSoftPhones?: boolean;
	/** Specifies delay between ring on apps and starting of a call forwarding. To activate this parameter use the value > 0, and turn off the `softPhonesAlwaysRing` setting. If the value is 1 or 0, the `softPhonesAlwaysRing` setting cannot be turned off */
	softPhonesRingCount?: number;
	/** Specifies that desktop and mobile applications of the user will ring till the end of their forwarding list. If set to `true` then `softPhonesRingCount` is ignored */
	softPhonesAlwaysRing?: boolean;
	/** Specifies the order in which forwarding numbers ring. 'Sequentially' means that forwarding numbers are ringing one at a time, in order of priority. 'Simultaneously' means that forwarding numbers are ringing all at the same time. The default value is 'Sequentially' */
	ringingMode?: 'Sequentially' | 'Simultaneously';
	/** Information on a call forwarding rule */
	rules?: Array<RingCentralForwardingRuleCreateRequestInput>;
	/** Deprecated parameter. Specifies if mobile timeout is activated for the rule */
	mobileTimeout?: boolean;
};

export type RingCentralForwardingNumberIdInput = {
	/** Forwarding number id */
	forwardingNumberId?: string;
};

export type RingCentralForwardingNumberInfoRulesCreateRuleRequestInput = {
	/** Internal identifier of a forwarding number */
	id?: string;
	/** Forwarding phone number type */
	type?:
		| 'Home'
		| 'Mobile'
		| 'Work'
		| 'PhoneLine'
		| 'Outage'
		| 'Other'
		| 'BusinessMobilePhone'
		| 'ExternalCarrier'
		| 'ExtensionApps';
	/** Forwarding/Call flip phone number */
	phoneNumber?: string;
	/** Forwarding/Call flip number title */
	label?: string;
};

export type RingCentralForwardingRuleCreateRequestInput = {
	/** Forwarding number (or group) ordinal. Not returned for inactive numbers */
	index?: number;
	/** Number of rings for a forwarding number (or group). For inactive numbers the default value ('4') is returned */
	ringCount?: number;
	/** Phone number status */
	enabled?: boolean;
	/** Forwarding number (or group) data */
	forwardingNumbers?: Array<RingCentralForwardingNumberInfoRulesCreateRuleRequestInput>;
};

export type RingCentralForwardingRuleInfoInput = {
	/** Forwarding number (or group) ordinal */
	index?: number;
	/** Number of rings for a forwarding number (or group) */
	ringCount?: number;
	/** Forwarding number status. Returned only if `showInactiveNumbers` is set to `true` */
	enabled?: boolean;
	/** Forwarding number (or group) data */
	forwardingNumbers?: Array<RingCentralCreateAnsweringRuleForwardingNumberInfoInput>;
};

export type RingCentralGreetingInfoInput = {
	type?: RingCentralGreetingTypeEnumInput;
	preset?: RingCentralPresetInfoInput;
	custom?: RingCentralCustomGreetingInfoRequestInput;
};

/** Information on language used for telephony greetings */
export type RingCentralGreetingLanguageInfoInput = {
	/** Internal identifier of a greeting language */
	id?: string;
	/** Localization code of a greeting language */
	localeCode?: string;
	/** Official name of a greeting language */
	name?: string;
};

export type RingCentralGreetingResourceInput = {
	type?: 'StartRecording' | 'StopRecording' | 'AutomaticRecording';
	/** Here `Default` indicates that all greetings of that type (in all languages) are default. If at least one greeting (in any language) of the specified type is custom, then `Custom` is returned. */
	mode?: 'Default' | 'Custom';
};

/** Type of greeting, specifying the case when the greeting is played. */
export type RingCentralGreetingTypeEnumInput =
	| 'Introductory'
	| 'Announcement'
	| 'AutomaticRecording'
	| 'BlockedCallersAll'
	| 'BlockedCallersSpecific'
	| 'BlockedNoCallerId'
	| 'BlockedPayPhones'
	| 'ConnectingMessage'
	| 'ConnectingAudio'
	| 'StartRecording'
	| 'StopRecording'
	| 'Voicemail'
	| 'Unavailable'
	| 'InterruptPrompt'
	| 'HoldMusic'
	| 'Company';

/** This field specifies the dimensions by which the response should be grouped and specific keys to narrow the response. See also [Call Aggregate reports](https://developers.ringcentral.com/guide/analytics/aggregate) or [Call Timeline… */
export type RingCentralGroupingInput =
	| RingCentralDirectGroupingInput
	| RingCentralGroupingByMembersInput;

/** This grouping allows to specify the `groupByMembers` option. The response data will be grouped by users and will only include users that belong to the scope selected in `groupByMembers` field */
export type RingCentralGroupingByMembersInput = {
	groupByMembers: RingCentralMembersGroupingOptionsInput;
	/** This field can be used to further limit the users selection by specifying unique identifiers of corresponding entities. For example, providing unique queue ids along with `Queue` in `groupByMembers` field will limit the response to users that are queue agents in at least one of these queues */
	keys?: Array<string>;
};

/** The selected grouping option */
export type RingCentralGroupingOptionsInput =
	| 'Company'
	| 'CompanyNumbers'
	| 'Users'
	| 'Queues'
	| 'IVRs'
	| 'SharedLines'
	| 'UserGroups'
	| 'Sites'
	| 'Departments';

/** Describes how the image should be aligned if it must be cropped or if using repeat fill mode */
export type RingCentralHorizontalAlignmentInput =
	| 'left'
	| 'center'
	| 'right'
	| string;

export type RingCentralHoursIntervalInput = {
	/** Time in format hh:mm */
	from: string;
	/** Time in format hh:mm */
	to: string;
};

export type RingCentralIVRMenuActionsInfoInput = {
	/** Key. The following values are supported: numeric: '1' to '9' Star Hash NoInput */
	input?:
		| '1'
		| '2'
		| '3'
		| '4'
		| '5'
		| '6'
		| '7'
		| '8'
		| '9'
		| 'Star'
		| 'Hash'
		| 'NoInput';
	/** Internal identifier of an answering rule */
	action?:
		| 'Connect'
		| 'Voicemail'
		| 'DialByName'
		| 'Transfer'
		| 'Repeat'
		| 'ReturnToRoot'
		| 'ReturnToPrevious'
		| 'Disconnect'
		| 'ReturnToTopLevelMenu'
		| 'DoNothing'
		| 'ConnectToOperator';
	extension?: RingCentralIVRMenuExtensionInfoInput;
	/** For 'Transfer' action only. PSTN number in E.164 format */
	phoneNumber?: string;
};

/** For 'Connect' or 'Voicemail' actions only. Extension reference */
export type RingCentralIVRMenuExtensionInfoInput = {
	/** Link to an extension resource */
	uri?: string;
	/** Internal identifier of an extension */
	id?: string;
	/** Name of an extension */
	name?: string;
};

/** Identity identifier. */
export type RingCentralIdentityIdInput = string;

/** Describes how the image should fill the area */
export type RingCentralImageFillModeInput =
	| 'cover'
	| 'repeatHorizontally'
	| 'repeatVertically'
	| 'repeat'
	| string;

export type RingCentralInboundFaxesInfoInput = {
	/** Email notification flag */
	notifyByEmail?: boolean;
	/** SMS notification flag */
	notifyBySms?: boolean;
	/** List of recipient email addresses for inbound fax notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedEmailAddresses?: Array<string>;
	/** List of recipient phone numbers for inbound fax notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedSmsEmailAddresses?: Array<string>;
	/** Indicates whether fax should be attached to email */
	includeAttachment?: boolean;
	/** Indicates whether email should be automatically marked as read */
	markAsRead?: boolean;
};

export type RingCentralInboundTextsInfoInput = {
	/** Email notification flag */
	notifyByEmail?: boolean;
	/** SMS notification flag */
	notifyBySms?: boolean;
	/** List of recipient email addresses for inbound text message notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedEmailAddresses?: Array<string>;
	/** List of recipient phone numbers for inbound text message notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedSmsEmailAddresses?: Array<string>;
};

export type RingCentralInsightsEnumInput =
	| 'All'
	| 'KeyPhrases'
	| 'Emotion'
	| 'AbstractiveSummaryLong'
	| 'AbstractiveSummaryShort'
	| 'ExtractiveSummary'
	| 'Topics'
	| 'TalkToListenRatio'
	| 'Energy'
	| 'Pace'
	| 'QuestionsAsked';

export type RingCentralIntervalInput = 'Hour' | 'Day' | 'Week' | 'Month';

export type RingCentralInviteeContactModelInput =
	RingCentralRcwBaseContactModelInput & {
		email?: RingCentralRcwEmailModelInput;
		/** Job title */
		jobTitle?: string;
	};

export type RingCentralInviteeSettingsModelInput = {
	type?: RingCentralRcwInviteeTypeEnumInput;
	/** Indicates if invite/cancellation emails have to be sent to this invitee. For "Host" it cannot be set to false. If it is true it can't be changed back to false. */
	sendInvite?: boolean;
};

/** Prompt metadata */
export type RingCentralIvrMenuPromptInfoInput = {
	/** Prompt mode: custom media or text */
	mode?: 'Audio' | 'TextToSpeech';
	audio?: RingCentralAudioPromptInfoInput;
	/** For 'TextToSpeech' mode only. Prompt text */
	text?: string;
	language?: RingCentralPromptLanguageInfoInput;
};

/** Site data */
export type RingCentralIvrMenuSiteInfoInput = {
	/** Internal identifier of a site. If the value is not specified in request, then the `main-site` default value is used */
	id?: string;
	/** Site name */
	name?: string;
};

/** Emergency address assigned to the switch. Only one of a pair `emergencyAddress` or `emergencyLocationId` should be specified, otherwise the error is returned */
export type RingCentralLocationUpdatesEmergencyAddressInfoRequestInput = {
	/** Country name */
	country?: string;
	/** Internal identifier of a country */
	countryId?: string;
	/** ISO code of a country */
	countryIsoCode?: string;
	/** Full name of a country */
	countryName?: string;
	/** Customer name */
	customerName?: string;
	/** State/Province name. Mandatory for the USA, the UK and Canada */
	state?: string;
	/** Internal identifier of a state */
	stateId?: string;
	/** ISO code of a state */
	stateIsoCode?: string;
	/** Full name of a state */
	stateName?: string;
	/** City name */
	city?: string;
	/** First line address */
	street?: string;
	/** Second line address (apartment, suite, unit, building, floor, etc.) */
	street2?: string;
	/** Postal (Zip) code */
	zip?: string;
};

/** Instance id of the caller. It corresponds to the 1st leg of the CallOut call. */
export type RingCentralMakeCallOutCallerInfoRequestFromInput = {
	/** Internal identifier of a device */
	deviceId?: string;
};

/** Phone number of the called party. This number corresponds to the 2nd leg of a CallOut call */
export type RingCentralMakeCallOutCallerInfoRequestToInput = {
	/** Phone number in E.164 format, short codes (*67, *86), emergency (911, 112) or special (988) numbers */
	phoneNumber?: string;
	/** Extension number */
	extensionNumber?: string;
};

/** Phone number which will be displayed to the called party */
export type RingCentralMakeRingOutCallerIdInfoInput = {
	/** Phone number in E.164 format */
	phoneNumber?: string;
};

/** Phone number of a caller. This number corresponds to the 1st leg of a RingOut call. This number can be one of the user's configured forwarding numbers or an arbitrary number */
export type RingCentralMakeRingOutCallerInfoRequestFromInput = {
	/** Phone number in E.164 format */
	phoneNumber?: string;
	/** Internal identifier of a forwarding number; returned in response as an 'id' field value. Can be specified instead of a `phoneNumber` attribute */
	forwardingNumberId?: string;
};

/** Phone number of a called party. This number corresponds to the 2nd leg of a RingOut call */
export type RingCentralMakeRingOutCallerInfoRequestToInput = {
	/** Phone number in E.164 format */
	phoneNumber?: string;
};

/** Optional. Dialing plan country data. If not specified, then an extension home country is applied by default */
export type RingCentralMakeRingOutCountryInfoInput = {
	/** Dialing plan country identifier */
	id?: string;
};

/** The selected data scope */
export type RingCentralMembersGroupingOptionsInput =
	| 'Department'
	| 'UserGroup'
	| 'Queue'
	| 'Site';

/** Message availability status. Message in 'Deleted' state is still preserved with all its attachments and can be restored. 'Purged' means that all attachments are already deleted and the message itself is about to be physically deleted shortly */
export type RingCentralMessageAvailabilityEnumInput =
	| 'Alive'
	| 'Deleted'
	| 'Purged';

/** Single individual SMS resource */
export type RingCentralMessageCreateRequestInput = {
	/** List of phone numbers in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format, recipients of this message. Currently only one number is supported */
	to: Array<string>;
	/** Text to send, maximum number of characters is 1000 */
	text?: string;
};

/** Text message direction. Note that for some message types not all directions are allowed. For example voicemail messages can be only inbound */
export type RingCentralMessageDirectionEnumInput = 'Inbound' | 'Outbound';

/** Message read status */
export type RingCentralMessageReadStatusEnumInput = 'Read' | 'Unread';

/** Message sender information. The `phoneNumber` value should be one the account phone numbers allowed to send the current type of messages */
export type RingCentralMessageStoreCallerInfoRequestInput = {
	/** Phone number in E.164 format */
	phoneNumber: string;
};

/** Type of the message */
export type RingCentralMessageTypeEnumInput =
	| 'Fax'
	| 'SMS'
	| 'VoiceMail'
	| 'Pager';

/** Specifies an extension (a calling group) which should be used for the missed call transfer. Returned only if the `actionType` is set to 'ConnectToExtension' */
export type RingCentralMissedCallExtensionInfoInput = {
	/** Internal identifier of an extension which should be used for the missed call transfer */
	id?: string;
	externalNumber?: RingCentralMissedCallExtensionInfoExternalNumberInput;
};

/** Specifies an external PSTN number which should be used for the missed call transfer. Returned only if the actionType is set to `ConnectToExternalNumber` */
export type RingCentralMissedCallExtensionInfoExternalNumberInput = {
	/** Phone number to which the call is forwarded. In addition to common [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format, the following number patterns are supported: 11xxxxxxxxxxx, 444xxxxxxxxxxx, 616xxxxxxxxxxx, 1700yyyy; where `xxxxxxxxxxx` is a phone number in e.164 format (without… */
	phoneNumber?: string;
};

/** Specifies behavior for the missed call scenario. Returned only if `enabled` parameter of a voicemail is set to 'false' */
export type RingCentralMissedCallInfoInput = {
	/** Specifies the action that should be executed on a missed call. It can either be playing greeting message and disconnection, or sending call to a calling group. If 'ConnectToExtension' is set, then calling group extension should be specified */
	actionType?:
		| 'PlayGreetingAndDisconnect'
		| 'ConnectToExtension'
		| 'ConnectToExternalNumber';
	extension?: RingCentralMissedCallExtensionInfoInput;
};

export type RingCentralMissedCallsInfoInput = {
	/** Email notification flag */
	notifyByEmail?: boolean;
	/** SMS notification flag */
	notifyBySms?: boolean;
	/** List of recipient email addresses for missed call notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedEmailAddresses?: Array<string>;
	/** List of recipient phone numbers for missed call notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedSmsEmailAddresses?: Array<string>;
};

export type RingCentralMobileDeliveryModeRequestInput = {
	/** The transport type for this subscription, or the channel by which an app should be notified of an event */
	transportType: 'RC/APNS' | 'RC/GCM';
	/** Certificate name for mobile notification transports */
	certificateName: string;
	/** Device instance ID for mobile notification transports */
	registrationId: string;
};

/** Notification delivery transport information */
export type RingCentralNotificationDeliveryModeRequestInput =
	| RingCentralWebhookDeliveryModeRequestInput
	| RingCentralMobileDeliveryModeRequestInput
	| RingCentralPubNubDeliveryModeRequestInput;

export type RingCentralOnDemandResourceInput = {
	/** Flag for controlling OnDemand Call Recording settings */
	enabled?: boolean;
	/** Retention period of a call recording, the default value is 90 days */
	retentionPeriod?: number;
};

/** Site Fax/SMS recipient (operator) reference. Multi-level IVR should be enabled */
export type RingCentralOperatorInfoInput = {
	/** Internal identifier of an operator */
	id?: string;
	/** Link to an operator resource */
	uri?: string;
	/** Extension number (pin) */
	extensionNumber?: string;
	/** Operator extension user full name */
	name?: string;
};

export type RingCentralOrderByInput = {
	/** Sorting priority index, starting from '1'. Optional if only one element in `orderBy` array is specified */
	index?: number;
	/** Field name by which to sort the contacts */
	fieldName?:
		| 'firstName'
		| 'lastName'
		| 'extensionNumber'
		| 'phoneNumber'
		| 'email'
		| 'jobTitle'
		| 'department';
	/** Sorting direction */
	direction?: 'Asc' | 'Desc';
};

export type RingCentralOriginInput = 'Internal' | 'External';

export type RingCentralOutboundFaxesInfoInput = {
	/** Email notification flag */
	notifyByEmail?: boolean;
	/** SMS notification flag */
	notifyBySms?: boolean;
	/** List of recipient email addresses for outbound fax notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedEmailAddresses?: Array<string>;
	/** List of recipient phone numbers for outbound fax notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedSmsEmailAddresses?: Array<string>;
};

/** Sender of a pager message. */
export type RingCentralPagerCallerInfoRequestInput = {
	/** Extension identifier */
	extensionId?: string;
	/** Extension number */
	extensionNumber?: string;
};

/** Party update data */
export type RingCentralPartyUpdateInfoInput = {
	/** Specifies if a call participant is muted or not. **Note:** If a call is also controlled via Hard phone or RingCentral App (not only through the API by calling call control methods) then it cannot be fully muted/unmuted via API only, in this case the action should be duplicated via Hard phone/RC… */
	muted?: boolean;
	/** If `true` then the party is not connected to a session voice conference, `false` means the party is connected to other parties in a session */
	standAlone?: boolean;
};

export type RingCentralPermissionIdResourceInput = {
	uri?: string;
	id?: string;
	/** Site compatibility flag set for permission */
	siteCompatible?: 'Compatible' | 'Incompatible' | 'Independent';
	/** Specifies if the permission is editable on UI (if set to `true`) or not (if set to `false`) */
	readOnly?: boolean;
	/** Specifies if the permission can be assigned by the account administrator */
	assignable?: boolean;
	permissionsCapabilities?: RingCentralPermissionsCapabilitiesInput;
};

/** Advanced permissions capabilities. Returned if `advancedPermissions` query parameter is set to `true`. */
export type RingCentralPermissionsCapabilitiesInput = {
	/** Specifies whether the user is enabled with the listed permission or not */
	enabled?: boolean;
	/** Specifies if the user can manage the listed permission and is allowed to enable it on other users */
	manageEnabled?: boolean;
	/** Specifies if the users who were enabled with the listed permission can grant it further to other users */
	grantEnabled?: boolean;
};

/** The type of phone line */
export type RingCentralPhoneLineTypeEnumInput =
	| 'Unknown'
	| 'Standalone'
	| 'StandaloneFree'
	| 'BlaPrimary'
	| 'BlaSecondary';

/** To be used for direct number assignment in case number pool is not supported */
export type RingCentralPhoneNumberDefinitionDirectNumberWithReservationIdInput =
	{
		/** Phone number ID */
		phoneNumber: string;
		/** Phone number reservation ID */
		reservationId?: string;
	};

/** To be used to assign a number by ID */
export type RingCentralPhoneNumberDefinitionNumberIdInput = {
	/** Phone number ID */
	phoneNumberId: string;
};

/** To use as selection hint when a "toll" number to be selected from the number pool. */
export type RingCentralPhoneNumberDefinitionPreferredAreaCodeInput = {
	/** Preferred area code to use if numbers available */
	preferredAreaCode: string;
};

/** To use as selection criteria when a number to be selected from the number pool. */
export type RingCentralPhoneNumberDefinitionTollTypeInput = {
	tollType: RingCentralPhoneNumberTollTypeInput;
};

/** Phone number in e.164 format (with '+' prefix) */
export type RingCentralPhoneNumberE164Input = string;

/** Internal unique identifier of a phone number */
export type RingCentralPhoneNumberIdInput = string;

/** Status of a phone number. If the value is 'Normal', the phone number is ready to be used. Otherwise, it is an external number not yet ported to RingCentral */
export type RingCentralPhoneNumberStatusInput =
	| 'Normal'
	| 'Pending'
	| 'PortedIn'
	| 'Temporary'
	| 'Unknown';

/** Indicates if a number is toll or toll-free */
export type RingCentralPhoneNumberTollTypeInput = 'Toll' | 'TollFree';

/** Type of phone number */
export type RingCentralPhoneNumberTypeInput =
	| 'VoiceFax'
	| 'VoiceOnly'
	| 'FaxOnly'
	| null;

/** Usage type of phone number */
export type RingCentralPhoneNumberUsageTypeInput =
	| 'MainCompanyNumber'
	| 'DirectNumber'
	| 'Inventory'
	| 'InventoryPartnerBusinessMobileNumber'
	| 'PartnerBusinessMobileNumber'
	| 'AdditionalCompanyNumber'
	| 'CompanyNumber'
	| 'PhoneLine'
	| 'CompanyFaxNumber'
	| 'ForwardedNumber'
	| 'ForwardedCompanyNumber'
	| 'ContactCenterNumber'
	| 'ConferencingNumber'
	| 'MeetingsNumber'
	| 'BusinessMobileNumber'
	| 'ELIN';

/** Type of messages to be collected */
export type RingCentralPicMessageTypeEnumInput =
	| 'Fax'
	| 'SMS'
	| 'VoiceMail'
	| 'Pager';

/** Payment type. 'External' is returned for forwarded numbers which are not terminated in the RingCentral phone system */
export type RingCentralPlatformPaymentTypeInput =
	| 'External'
	| 'TollFree'
	| 'Local'
	| 'BusinessMobileNumberProvider'
	| 'ExternalNumberProvider'
	| 'ExternalNumberProviderTollFree';

/** Postal address/location */
export type RingCentralPostalAddressInput = {
	/** Street address */
	street: string;
	/** Street address (2nd line) */
	street2?: string;
	/** City name */
	city: string;
	/** State or province information in the target country */
	state?: string;
	/** Postal code in the target country */
	zip: string;
	/** ISO-3166-1 2-letter country code (alpha2) */
	country: string;
};

export type RingCentralPresetInfoInput = {
	/** Link to a greeting resource */
	uri?: string;
	/** Internal identifier of a greeting */
	id?: string;
	/** Name of a greeting */
	name?: string;
};

export type RingCentralPrivateIpRangeInfoRequestInput = {
	id?: string;
	startIp?: string;
	endIp?: string;
	/** Network name */
	name?: string;
	emergencyAddress?: RingCentralLocationUpdatesEmergencyAddressInfoRequestInput;
	/** Emergency response location (address) internal identifier. Only one of a pair `emergencyAddress` or `emergencyLocationId` should be specified, otherwise the error is returned */
	emergencyLocationId?: string;
	emergencyLocation?: RingCentralERLLocationInfoInput;
};

/** For 'TextToSpeech' mode only. Prompt language metadata */
export type RingCentralPromptLanguageInfoInput = {
	/** Link to a prompt language */
	uri?: string;
	/** Internal identifier of a language */
	id?: string;
	/** Language name */
	name?: string;
	/** Language locale code */
	localeCode?: string;
};

export type RingCentralPronouncedNameInfoInput = {
	/** The method used to pronounce the user's name: - `Default` - default extension name; first and last name specified in user's profile are pronounced using text-to-speech; - `TextToSpeech` - custom text specified by a user pronounced using text-to-speech; - `Recorded` - custom audio uploaded by a… */
	type?: 'Default' | 'TextToSpeech' | 'Recorded';
	/** Custom text (for `TextToSpeech` type only) */
	text?: string;
	prompt?: RingCentralPronouncedNamePromptInfoInput;
};

export type RingCentralPronouncedNamePromptInfoInput = {
	id?: string;
	/** Link to a prompt resource */
	contentUri?: string;
	/** Content media type */
	contentType?: 'audio/mpeg' | 'audio/wav';
};

/** Site data. If multi-site feature is turned on for an account, then ID of a site must be specified. In order to assign a wireless point to the main site (company) the site ID should be set to `main-site` */
export type RingCentralProvisioningSiteInfoInput = {
	/** Internal identifier of a site */
	id?: string;
	/** Link to a site resource */
	uri?: string;
	/** Name of a site */
	name?: string;
	/** Site code value. Returned only if specified */
	code?: string;
};

export type RingCentralPubNubDeliveryModeRequestInput = {
	/** The transport type for this subscription, or the channel by which an app should be notified of an event */
	transportType: 'PubNub';
	/** Optional. Specifies if notification messages will be encrypted or not. Please note that for some event filters (e.g. presence) encryption is mandatory and `false` value provided by caller will be ignored. */
	encryption?: boolean;
};

export type RingCentralPublicIpRangeInfoInput = {
	id?: string;
	startIp?: string;
	endIp?: string;
	matched?: boolean;
};

/** Queue settings applied for department (call queue) extension type, with the 'AgentQueue' value specified as a call handling action */
export type RingCentralQueueInfoInput = {
	/** Specifies how calls are transferred to group members */
	transferMode?: 'Rotating' | 'Simultaneous' | 'FixedOrder';
	/** Call transfer information */
	transfer?: Array<RingCentralTransferInfoInput>;
	/** Specifies the type of action to be taken if: members are available but no one answers, or all members are busy/unavailable. This option is available for Business hours only. For simultaneous transfer mode only 'WaitPrimaryMembers' and 'WaitPrimaryAndOverflowMembers' are supported */
	noAnswerAction?:
		| 'WaitPrimaryMembers'
		| 'WaitPrimaryAndOverflowMembers'
		| 'Voicemail'
		| 'TransferToExtension'
		| 'UnconditionalForwarding';
	/** Information on a call forwarding rule */
	fixedOrderAgents?: Array<RingCentralFixedOrderAgentsInput>;
	/** Connecting audio interruption mode */
	holdAudioInterruptionMode?: 'Never' | 'WhenMusicEnds' | 'Periodically';
	/** Connecting audio interruption message period in seconds */
	holdAudioInterruptionPeriod?: number;
	/** Specifies the type of action to be taken after the hold time (waiting for an available call queue member) expires. If 'TransferToExtension' option is selected, the extension specified in `transfer` field is used. The default value is `Voicemail` */
	holdTimeExpirationAction?:
		| 'TransferToExtension'
		| 'UnconditionalForwarding'
		| 'Voicemail';
	/** Maximum time in seconds to wait for a call queue member before trying the next member */
	agentTimeout?: number;
	/** Minimum post-call wrap up time in seconds before agent status is automatically set; the value range is from 0 to 300 sec. */
	wrapUpTime?: number;
	/** Maximum hold time in seconds to wait for an available call queue member */
	holdTime?: number;
	/** Maximum count of callers on hold; the limitation is 25 callers */
	maxCallers?: number;
	/** Specifies the type of action to be taken if count of callers on hold exceeds the supported maximum */
	maxCallersAction?:
		| 'Voicemail'
		| 'Announcement'
		| 'TransferToExtension'
		| 'UnconditionalForwarding';
	unconditionalForwarding?: Array<RingCentralUnconditionalForwardingInfoInput>;
};

/** Counter aggregation type for queue opportunities, limited to `Sum` only. */
export type RingCentralQueueOpportunitiesAggregationTypeInput = 'Sum';

export type RingCentralQueueShortInfoResourceInput = {
	/** Call queue extension identifier */
	id?: string;
	/** Call queue name (read-only) */
	name?: string;
};

export type RingCentralQueueSlaOptionsInput = 'InSla' | 'OutSla';

export type RingCentralRangesInfoInput = {
	/** Beginning timestamp of the range in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), for example *2018-10-29T14:00:00*, *2018-10-29T14:00:00Z*, *2018-10-29T14:00:00+0100* */
	from?: string;
	/** Ending timestamp of the range in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), for example *2018-10-29T14:00:00*, *2018-10-29T14:00:00Z*, *2018-10-29T14:00:00+0100* */
	to?: string;
};

export type RingCentralRcwBaseContactModelInput = {
	/** First (given) name */
	firstName?: string;
	/** Last (family) name */
	lastName?: string;
};

export type RingCentralRcwDomainUserModelInput =
	RingCentralRcwUserModelInput & {
		/** Identity domain */
		domain: 'pbx' | 'ilm';
	};

/** User's contact email */
export type RingCentralRcwEmailModelInput = string;

/** The type of the webinar invitee */
export type RingCentralRcwInviteeTypeEnumInput = 'User' | 'Room';

/** The internal IDs of RC-authenticated users. */
export type RingCentralRcwLinkedUserModelInput = {
	linkedUser?: RingCentralRcwDomainUserModelInput;
};

export type RingCentralRcwResourceIdModelInput = {
	/** Internal object ID */
	id?: string;
};

/** The attribute declaration to indicate webinar session participant/invitee role */
export type RingCentralRcwRoleAttributeModelInput = {
	role: RingCentralRcwRoleEnumInput;
};

/** The role of the webinar session participant/invitee. See also: [Understanding Webinar Roles](https://support.ringcentral.com/webinar/getting-started/understanding-ringcentral-webinar-roles.html) */
export type RingCentralRcwRoleEnumInput =
	| 'Panelist'
	| 'CoHost'
	| 'Host'
	| 'Attendee';

/** Webinar session status */
export type RingCentralRcwSessionStatusModelInput =
	| 'Scheduled'
	| 'Active'
	| 'Finished';

export type RingCentralRcwUserModelInput = {
	/** User ID */
	userId: string;
	/** Account ID */
	accountId: string;
};

/** Recipient data */
export type RingCentralRecipientInfoInput = {
	/** Link to a voicemail recipient extension resource */
	uri?: string;
	/** Internal identifier of a voicemail recipient */
	id?: string;
};

/** Recording file media type. 'Video' implies multiplexed audio and video. 'Audio' refers to audio only. */
export type RingCentralRecordingMediaTypeInput = 'Video' | 'Audio';

/** Recording status */
export type RingCentralRecordingStatusModelInput =
	| 'Processing'
	| 'Available'
	| 'Failed'
	| 'Purged';

/** Recordings preferences */
export type RingCentralRecordingsPreferencesInput = {
	everyoneCanControl?: RingCentralEveryoneCanControlInput;
	autoShared?: RingCentralAutoSharedInput;
};

export type RingCentralReferenceInfoInput = {
	/** Non-RC identifier of an extension */
	ref?: string;
	/** Type of external identifier */
	type?: 'PartnerId' | 'CustomerDirectoryId';
	/** Primary federation admin account identifier */
	refAccId?: string;
};

export type RingCentralRegAnswerModelInput =
	| RingCentralFixedAnswerModelInput
	| RingCentralVariableAnswerModelInput;

export type RingCentralRegQuestionBaseModelInput = {
	/** ID of the custom question */
	questionId: string;
};

/** Information on a language set as regional */
export type RingCentralRegionalLanguageInfoInput = {
	/** Internal identifier of a language set as regional */
	id?: string;
	/** Localization code of a language set as regional */
	localeCode?: string;
	/** Official name of a language set as regional */
	name?: string;
};

/** Regional data (timezone, home country, language) of an extension/account. The default is Company (Auto-Receptionist) settings */
export type RingCentralRegionalSettingsInput = {
	homeCountry?: RingCentralCountryInfoShortModelInput;
	timezone?: RingCentralTimezoneInfoInput;
	language?: RingCentralRegionalLanguageInfoInput;
	greetingLanguage?: RingCentralGreetingLanguageInfoInput;
	formattingLocale?: RingCentralFormattingLocaleInfoInput;
	/** Time format setting. The default value is '12h' = ['12h', '24h'] */
	timeFormat?: '12h' | '24h';
};

export type RingCentralReplyWithPatternInput = {
	/** Predefined reply pattern name. */
	pattern?:
		| 'WillCallYouBack'
		| 'CallMeBack'
		| 'OnMyWay'
		| 'OnTheOtherLine'
		| 'WillCallYouBackLater'
		| 'CallMeBackLater'
		| 'InAMeeting'
		| 'OnTheOtherLineNoCall';
	/** Number of time units. Applicable only to WillCallYouBack, CallMeBack patterns. */
	time?: number;
	/** Time unit name. */
	timeUnit?: 'Minute' | 'Hour' | 'Day';
};

export type RingCentralRolesBusinessSiteResourceInput = {
	/** Link to a business site resource */
	uri?: string;
	id: string;
	email?: string;
	code?: string;
	name?: string;
	extensionNumber?: string;
	callerIdName?: string;
	operator?: RingCentralBasicExtensionInfoResourceInput;
	regionalSettings?: RingCentralRolesRegionalSettingsResourceInput;
	businessAddress?: RingCentralContactAddressInfoResourceInput;
};

export type RingCentralRolesCountryResourceInput = {
	uri?: string;
	id?: string;
	name?: string;
	isoCode?: string;
	callingCode?: string;
	emergencyCalling?: boolean;
	numberSelling?: boolean;
	loginAllowed?: boolean;
	freeSoftphoneLine?: boolean;
	signupAllowed?: boolean;
};

export type RingCentralRolesLanguageResourceInput = {
	id?: string;
	name?: string;
	localeCode?: string;
};

export type RingCentralRolesRegionalSettingsResourceInput = {
	timezone?: RingCentralRolesTimezoneResourceInput;
	homeCountry?: RingCentralRolesCountryResourceInput;
	language?: RingCentralRolesLanguageResourceInput;
	greetingLanguage?: RingCentralRolesLanguageResourceInput;
	formattingLocale?: RingCentralRolesLanguageResourceInput;
	timeFormat?: '12h' | '24h';
	currency?: RingCentralCurrencyResourceInput;
};

export type RingCentralRolesTimezoneResourceInput = {
	uri?: string;
	id?: string;
	name?: string;
	description?: string;
	bias?: string;
};

export type RingCentralSIPInfoRequestInput = {
	/** Supported transport. SIP info will be returned for this transport if supported */
	transport?: 'UDP' | 'TCP' | 'TLS' | 'WSS';
};

/** Schedule when an answering rule should be applied */
export type RingCentralScheduleInfoInput = {
	weeklyRanges?: RingCentralWeeklyScheduleInfoInput;
	/** Specific data ranges */
	ranges?: Array<RingCentralRangesInfoInput>;
	/** The user's schedule specified for business hours or after hours; it can also be set/retrieved calling the corresponding method */
	ref?: 'BusinessHours' | 'AfterHours';
};

export type RingCentralScimEmailInput = {
	type: 'work';
	value: string;
};

export type RingCentralScimEnterpriseUserInput = {
	department?: string;
};

export type RingCentralScimNameInput = {
	familyName: string;
	givenName: string;
};

export type RingCentralScimPatchOperationInput = {
	op: 'add' | 'replace' | 'remove';
	path?: string;
	/** Corresponding 'value' of that field specified by 'path' */
	value?: string;
};

export type RingCentralScimPhoneNumberInput = {
	type: 'work' | 'mobile' | 'other';
	value: string;
};

export type RingCentralScimPhotoInput = {
	type: 'photo';
	value: string;
};

export type RingCentralScimUserAddressInput = {
	country?: string;
	locality?: string;
	postalCode?: string;
	region?: string;
	streetAddress?: string;
	type: 'work';
};

/** Type of directory contact to filter */
export type RingCentralSearchDirectoryContactTypeInput =
	| 'User'
	| 'Department'
	| 'Announcement'
	| 'Voicemail'
	| 'SharedLinesGroup'
	| 'PagingOnly'
	| 'ParkLocation'
	| 'IvrMenu'
	| 'Limited'
	| 'ApplicationExtension'
	| 'Site'
	| 'Bot'
	| 'Room'
	| 'DelegatedLinesGroup'
	| 'GroupCallPickup'
	| 'External';

/** Type of extension to filter the contacts */
export type RingCentralSearchDirectoryExtensionTypeInput =
	| 'User'
	| 'Department'
	| 'Announcement'
	| 'Voicemail'
	| 'DigitalUser'
	| 'VirtualUser'
	| 'FaxUser'
	| 'PagingOnly'
	| 'SharedLinesGroup'
	| 'IvrMenu'
	| 'ApplicationExtension'
	| 'ParkLocation'
	| 'Limited'
	| 'Bot'
	| 'Site'
	| 'Room'
	| 'ProxyAdmin'
	| 'DelegatedLinesGroup'
	| 'FlexibleUser'
	| 'GroupCallPickup'
	| 'RoomConnector';

/** Types of extension to filter the contacts */
export type RingCentralSearchDirectoryExtensionTypesInput =
	Array<RingCentralSearchDirectoryExtensionTypeInput>;

/** Initial configuration wizard state */
export type RingCentralSetupWizardStateForUpdateEnumInput =
	| 'NotStarted'
	| 'Incomplete'
	| 'Completed';

export type RingCentralShortSiteInfoInput = {
	/** Internal identifier of a site extension */
	id?: string;
	/** Extension user first name */
	name?: string;
};

/** Specifies a site that message template is associated with. Supported only if the Sites feature is enabled. The default is `main-site` value. */
export type RingCentralSiteInput = {
	/** Internal identifier of a site */
	id?: string;
	/** Custom name of a site */
	name?: string;
};

/** Extension information */
export type RingCentralSiteIVRActionsExtensionInfoUpdateInput = {
	/** Internal identifier of an extension */
	id?: string;
};

/** Top IVR Menu extension */
export type RingCentralSiteIVRTopMenuUpdateInput = {
	/** Internal identifier of an IVR menu extension */
	id?: string;
};

export type RingCentralSiteInfoInput = {
	/** Internal identifier of a site extension */
	id?: string;
	/** Link to a site resource */
	uri?: string;
	/** Extension user first name */
	name?: string;
	/** Extension number */
	extensionNumber?: string;
	/** Custom name of a caller. Max number of characters is 15 (only alphabetical symbols, numbers and commas are supported) */
	callerIdName?: string;
	/** Site extension contact email */
	email?: string;
	businessAddress?: RingCentralContactBusinessAddressInfoInput;
	regionalSettings?: RingCentralRegionalSettingsInput;
	operator?: RingCentralOperatorInfoInput;
	/** Site code value. Returned only if specified */
	code?: string;
};

/** Keys handling settings */
export type RingCentralSiteIvrActionsUpdateInput = {
	input?: 'Star' | 'Hash' | 'NoInput' | '0';
	/** Key handling action: - Repeat - repeat menu greeting, for Star and Hash only; - ReturnToRoot - return to root IVR menu, for Star and Hash only; - ReturnToPrevious - return to previous IVR menu, for Star and Hash only; - Connect - connect to specific extension, for NoInput and "0" (zero) only; -… */
	action?:
		| 'Repeat'
		| 'ReturnToRoot'
		| 'ReturnToPrevious'
		| 'ReturnToTopLevelMenu'
		| 'Connect'
		| 'ConnectToOperator'
		| 'Disconnect'
		| 'DoNothing';
	extension?: RingCentralSiteIVRActionsExtensionInfoUpdateInput;
};

/** Site Fax/SMS recipient (operator) reference. Multi-level IVR should be enabled */
export type RingCentralSiteOperatorReferenceInput = {
	/** Internal identifier of an operator extension */
	id?: string;
};

export type RingCentralSiteReferenceInput = {
	/** Internal identifier of a site */
	id?: string;
};

/** Direction of the SMS message */
export type RingCentralSmsDirectionEnumInput = 'Inbound' | 'Outbound';

/** Target number country information. Either `id` or `isoCode` can be specified. */
export type RingCentralSmsRequestCountryInfoInput = {
	/** Internal identifier of a country */
	id?: string;
	/** ISO 3166-1 alpha-2 code of a country */
	isoCode?: string;
};

/** Ordering by creationTime is descending by default. */
export type RingCentralSocMsgCreationTimeOrderInput =
	| '-creationTime'
	| '+creationTime'
	| 'creationTime';

/** Email address. */
export type RingCentralSocMsgEmailAddressInput = string;

/** Phone number. */
export type RingCentralSocMsgPhoneNumberInput = string;

export type RingCentralSpeechContextPhrasesInputInput = {
	/** Words or Phrases to boost */
	phrases: Array<string>;
};

export type RingCentralSummaryUnitInput = {
	speakerId: string;
	text: string;
	start: number;
	end: number;
};

export type RingCentralSwitchInfoInput = {
	/** Link to the network switch resource */
	uri?: string;
	/** Internal identifier of a network switch */
	id?: string;
	/** Unique identifier of a network switch */
	chassisId?: string;
	/** Switch entity extension for better diversity. Should be used together with chassisId. */
	port?: string;
	/** Name of a network switch */
	name?: string;
	site?: RingCentralSwitchSiteInfoInput;
	emergencyAddress?: RingCentralEmergencyAddressInfoInput;
	emergencyLocation?: RingCentralEmergencyLocationInfoInput;
};

export type RingCentralSwitchSiteInfoInput = {
	/** Internal identifier of a site. The company identifier value is 'main-site' */
	id?: string;
	/** Name of a site */
	name?: string;
};

/** Type of message synchronization request: - FSync -- full sync - ISync -- incremental sync */
export type RingCentralSyncTypeEnumInput = 'FSync' | 'ISync';

export type RingCentralTMAttachmentInfoInput = {
	/** Internal identifier of an attachment */
	id?: string;
	/** Type of an attachment */
	type?: 'File' | 'Note' | 'Event' | 'Card';
};

/** Task information */
export type RingCentralTaskRecurrenceInfoInput = {
	/** Recurrence settings of a task. None for non-periodic tasks */
	schedule?: 'None' | 'Daily' | 'Weekdays' | 'Weekly' | 'Monthly' | 'Yearly';
	/** Ending condition of a task */
	endingCondition?: 'None' | 'Count' | 'Date';
	/** Count of iterations of periodic tasks */
	endingAfter?: number;
	/** End date of a periodic task in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format, UTC time zone */
	endingOn?: string;
};

/** Text message template information */
export type RingCentralTemplateInfoInput = {
	/** Text of the message template. Maximum length is 1000 symbols (2-byte UTF-16 encoded). If a character is encoded in 4 bytes in UTF-16 it is treated as 2 characters, thus limiting the maximum message length up to 500 symbols */
	text: string;
};

export type RingCentralTimeIntervalInput = {
	/** Time in format hh:mm */
	from?: string;
	/** Time in format hh:mm */
	to?: string;
};

/** Time range for the request */
export type RingCentralTimeRangeInput = {
	/** The start date-time for resulting records in RFC 3339 format including offset between local time and UTC, for example 2016-03-15T18:07:52.534Z */
	timeFrom: string;
	/** The end date-time for resulting records in RFC 3339 format including offset between local time and UTC, for example 2016-03-15T18:07:52.534Z */
	timeTo: string;
};

/** Date-time range for the calls. The call is considered to be within time range if it started within time range. Both borders are inclusive */
export type RingCentralTimeSettingsInput = {
	/** Name of the timezone that will be used for `includeDays` and `includeHours` filters and aggregation intervals. For example 'America/Los_Angeles', 'Europe/Zurich'. See also *[Time Zones](https://www.iana.org/time-zones)*. Value in this field doesn't affect interpretation of time in `timeRange`,… */
	timeZone: string;
	timeRange: RingCentralTimeRangeInput;
	advancedTimeSettings?: RingCentralAdvancedTimeSettingsInput;
};

/** Filtering of calls based on the time spent by specified mailbox(es) on call */
export type RingCentralTimeSpentFilterInput = {
	/** Minimum duration in seconds */
	minSeconds?: number;
	/** Maximum duration in seconds */
	maxSeconds?: number;
};

/** Counters and timers options for calls breakdown */
export type RingCentralTimelineResponseOptionsInput = {
	counters?: RingCentralTimelineResponseOptionsCountersInput;
	timers?: RingCentralTimelineResponseOptionsTimersInput;
};

/** Options for selecting breakdown for calls count */
export type RingCentralTimelineResponseOptionsCountersInput = {
	/** Include data for total calls count */
	allCalls?: boolean;
	/** Include breakdown of calls count by direction (Inbound, Outbound) */
	callsByDirection?: boolean;
	/** Include breakdown of calls count by origin (Internal, External) */
	callsByOrigin?: boolean;
	/** Include breakdown of calls count by response (Answered, NotAnswered, Connected, NotConnected) */
	callsByResponse?: boolean;
	/** Include breakdown of calls count by segments (Ringing, LiveTalk, Hold, Park, Transfer, IvrPrompt, Voicemail, VmGreeting, Setup) */
	callsSegments?: boolean;
	/** Include breakdown of calls count by result (Completed, Abandoned, Voicemail, Unknown, Missed, Accepted) */
	callsByResult?: boolean;
	/** Include breakdown of calls count by company hours (BusinessHours, AfterHours) */
	callsByCompanyHours?: boolean;
	/** Include breakdown of calls count by queue SLA (InSLA, OutSLA). This counter is only applicable to Queues grouping */
	callsByQueueSla?: boolean;
	/** Include breakdown of calls count by action (HoldOff, HoldOn, ParkOn, ParkOff, BlindTransfer, WarmTransfer, DTMFTransfer) */
	callsByActions?: boolean;
	/** Include breakdown of calls count by type (Direct, FromQueue, ParkRetrieval, Transferred, Outbound) */
	callsByType?: boolean;
	/** Include breakdown of calls count by the total number of times a Queue call was presented to the user. It is limited to `groupBy` Users and `groupByMembers` (Department, Queue, Site, UserGroup) grouping. Only the listed below options for call filters are applicable to `queueOpportunities` and… */
	queueOpportunities?: boolean;
};

/** Options for selecting breakdown for calls duration */
export type RingCentralTimelineResponseOptionsTimersInput = {
	/** Include data for all calls duration */
	allCallsDuration?: boolean;
	/** Include breakdown of calls duration by direction (Inbound, Outbound) */
	callsDurationByDirection?: boolean;
	/** Include breakdown of calls duration by origin (Internal, External) */
	callsDurationByOrigin?: boolean;
	/** Include breakdown of calls duration by response (Answered, NotAnswered, Connected, NotConnected) */
	callsDurationByResponse?: boolean;
	/** Include breakdown of calls duration by segments (Ringing, LiveTalk, Hold, Park, Transfer, IvrPrompt, Voicemail, VmGreeting, Setup) */
	callsSegmentsDuration?: boolean;
	/** Include breakdown of calls duration by result (Completed, Abandoned, Voicemail, Unknown, Missed, Accepted) */
	callsDurationByResult?: boolean;
	/** Include breakdown of calls duration by company hours (BusinessHours, AfterHours) */
	callsDurationByCompanyHours?: boolean;
	/** Include breakdown of calls duration by queue SLA (InSLA, OutSLA). This timer is only applicable to Queues grouping */
	callsDurationByQueueSla?: boolean;
	/** Include breakdown of calls duration by type (Direct, FromQueue, ParkRetrieval, Transferred, Outbound) */
	callsDurationByType?: boolean;
};

/** Extension timezone information */
export type RingCentralTimezoneInfoInput = {
	/** Internal identifier of a timezone */
	id?: string;
	/** Canonical URI of a timezone */
	uri?: string;
	/** Short name of a timezone */
	name?: string;
	/** Meaningful description of the timezone */
	description?: string;
	bias?: string;
};

export type RingCentralTransferExtensionInfoInput =
	RingCentralTransferredExtensionInput & {
		/** Extension name */
		name?: string;
		/** Extension number */
		extensionNumber?: string;
	};

export type RingCentralTransferInfoInput = {
	extension?: RingCentralTransferExtensionInfoInput;
	/** Event that initiates transferring to the specified extension */
	action?: 'HoldTimeExpiration' | 'MaxCallers' | 'NoAnswer';
};

/** Transfer extension settings, set/returned if `callHandlingAction` is specified as `TransferToExtension` */
export type RingCentralTransferredExtensionInput = {
	/** Internal identifier of an extension */
	id?: string;
};

export type RingCentralTransferredExtensionInfoInput = {
	extension?: RingCentralTransferredExtensionInput;
};

/** Unconditional forwarding parameters. Returned if 'UnconditionalForwarding' value is specified for the `callHandlingAction` parameter */
export type RingCentralUnconditionalForwardingInfoInput = {
	/** Phone number to which the call is forwarded. In addition to common e.164 format, the following number patterns are supported: 11xxxxxxxxxxx, 444xxxxxxxxxxx, 616xxxxxxxxxxx, 1700yyyy; where xxxxxxxxxxx is a phone number in e.164 format (without '+' sign) and yyyy is an external short extension… */
	phoneNumber?: string;
	/** Event that initiates forwarding to the specified phone number */
	action?: 'HoldTimeExpiration' | 'MaxCallers' | 'NoAnswer';
};

export type RingCentralUpdateDevicePhoneInfoInput = {
	/** Internal identifier of a phone number */
	id?: string;
};

export type RingCentralUpdateInviteeRequestInput =
	RingCentralInviteeContactModelInput &
		RingCentralRcwRoleAttributeModelInput &
		RingCentralInviteeSettingsModelInput;

export type RingCentralUpdateSwitchInfoInput = {
	/** Internal identifier of a switch */
	id?: string;
	/** Unique identifier of a network switch. The supported formats are: XX:XX:XX:XX:XX:XX (symbols 0-9 and A-F) for MAC address and X.X.X.X for IP address (symbols 0-255) */
	chassisId?: string;
	/** Switch entity extension for better diversity. Should be used together with chassisId. */
	port?: string;
	/** Name of a network switch */
	name?: string;
	site?: RingCentralSwitchSiteInfoInput;
	emergencyAddress?: RingCentralEmergencyAddressInfoInput;
};

export type RingCentralUpdateUnifiedPresenceGlipInput = {
	/** Visibility setting allowing other users to see Glip presence status */
	visibility?: 'Visible' | 'Invisible';
	/** Availability setting specifying whether to receive Glip notifications or not */
	availability?: 'Available' | 'DND';
};

export type RingCentralUpdateUnifiedPresenceTelephonyInput = {
	/** Telephony DND status */
	availability?:
		| 'TakeAllCalls'
		| 'DoNotAcceptAnyCalls'
		| 'DoNotAcceptQueueCalls';
};

export type RingCentralUpdateWirelessPointInput = {
	/** Internal identifier of a wireless point */
	id?: string;
	/** Unique 48-bit identifier of wireless access point that follows MAC address conventions. Mask: XX:XX:XX:XX:XX:XX, where X can be a symbol in the range of 0-9 or A-F */
	bssid?: string;
	/** Name of a wireless access point */
	name?: string;
	site?: RingCentralEmergencyAddressAutoUpdateSiteInfoInput;
	emergencyAddress?: RingCentralEmergencyAddressInfoInput;
};

/** Schedule when an answering rule is applied */
export type RingCentralUserBusinessHoursScheduleInfoInput = {
	weeklyRanges?: RingCentralWeeklyScheduleInfoInput;
};

/** For NotActivated extensions only. Welcome email settings */
export type RingCentralUserTransitionInfoInput = {
	/** Specifies if a welcome/activation email is sent to the existing users during account confirmation */
	sendWelcomeEmailsToUsers?: boolean;
	/** Specifies if a welcome/activation email is sent to the new users (within extension status changing from 'Unassigned' to 'NotActivated/Disabled') */
	sendWelcomeEmail?: boolean;
};

export type RingCentralVariableAnswerModelInput =
	RingCentralRegQuestionBaseModelInput & {
		/** Answer text */
		answerText: string;
	};

/** Describes how the image should be aligned if it must be cropped or if using repeat fill mode */
export type RingCentralVerticalAlignmentInput =
	| 'top'
	| 'center'
	| 'bottom'
	| string;

/** Defines how the content should be aligned vertically within the container. Only relevant for fixed-height cards, or cards with a `minHeight` specified */
export type RingCentralVerticalContentAlignmentInput =
	| 'top'
	| 'center'
	| 'bottom'
	| string;

/** Specifies if a template is available on a user (Personal) or a company (Company) level */
export type RingCentralVisibilityTypeInput = 'Company' | 'Personal';

/** Specifies whether to take a voicemail and who should do it */
export type RingCentralVoicemailInfoInput = {
	/** If `true` then voicemails are allowed to be received */
	enabled?: boolean;
	recipient?: RingCentralRecipientInfoInput;
};

export type RingCentralVoicemailsInfoInput = {
	/** Email notification flag */
	notifyByEmail?: boolean;
	/** SMS notification flag */
	notifyBySms?: boolean;
	/** List of recipient email addresses for voicemail notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedEmailAddresses?: Array<string>;
	/** List of recipient phone numbers for voicemail notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedSmsEmailAddresses?: Array<string>;
	/** Indicates whether voicemail should be attached to email */
	includeAttachment?: boolean;
	/** Specifies whether to add voicemail transcription or not */
	includeTranscription?: boolean;
	/** Indicates whether a voicemail should be automatically marked as read */
	markAsRead?: boolean;
};

/** Session status (for the purposes of Configuration service) */
export type RingCentralWcsSessionStatusModelInput =
	| 'Scheduled'
	| 'Active'
	| 'Finished';

/** Various settings which define behavior of this Webinar's Sessions */
export type RingCentralWcsWebinarSettingsModelInput = {
	/** Indicates if recording should start automatically when a Webinar goes live */
	autoRecord?: boolean;
	/** Indicates if Panelists should be places to waiting room after joining */
	panelistWaitingRoom?: boolean;
	/** Indicates if Panelists' video should be 'on' by default */
	panelistVideoEnabled?: boolean;
	/** Indicates if Panelists' screen sharing should be 'on' by default */
	panelistScreenSharingEnabled?: boolean;
	/** Indicates if Panelists can mute/unmute themselves by default */
	panelistMuteControlEnabled?: boolean;
	/** Indicates if Panelists have to be authenticated users */
	panelistAuthentication?:
		| 'Guest'
		| 'AuthenticatedUser'
		| 'AuthenticatedCoworker';
	/** Indicates if attendees have to be authenticated users */
	attendeeAuthentication?:
		| 'Guest'
		| 'AuthenticatedUser'
		| 'AuthenticatedCoworker';
	/** Indicates who can access webinar artifacts. Applies to recordings at present. Applicable to other artifacts such as Q&A, Polls in the future. */
	artifactsAccessAuthentication?:
		| 'Guest'
		| 'AuthenticatedUser'
		| 'AuthenticatedCoworker';
	/** Indicates if dial-in PSTN audio option is enabled for Panelists */
	pstnEnabled?: boolean;
	/** Webinar password. If company-level "passwordEnabled" is true and "password" is null / omitted, the backend generates the password */
	password?: string;
	/** Indicates if Q&A is enabled for the webinar (if false all other Q&A settings cannot be enabled) */
	qnaEnabled?: boolean;
	/** Indicates if anonymous Q&A is enabled for the webinar */
	qnaAnonymousEnabled?: boolean;
	/** Indicates if a registration is enabled for the webinar (if false all other registration settings are ignored) */
	registrationEnabled?: boolean;
	/** URI to redirect users after the webinar */
	postWebinarRedirectUri?: string;
	/** Indicate if the moderated Q&A enabled for webinar */
	moderatedQnaEnabled?: boolean;
};

/** Bridge short identifier (Web PIN). The digital unique code which is used to join to a meeting. If it is not specified while creation, then a code will be generated. If it is a default bridge, then this code is Personal Meeting Identifier (PMI). NOTE: Changing this PIN via update method is… */
export type RingCentralWebPinInput = string;

export type RingCentralWebhookDeliveryModeRequestInput = {
	/** The transport type for this subscription, or the channel by which an app should be notified of an event */
	transportType: 'WebHook';
	/** The URL to which notifications should be delivered. This is only applicable for the `WebHook` transport type, for which it is a required field. */
	address: string;
	/** An optional validation token used to verify the authenticity of the incoming webhook. Applicable only for the `WebHook` transport type. */
	verificationToken?: string;
};

/** Weekly schedule */
export type RingCentralWeeklyScheduleInfoInput = {
	/** Time intervals for a particular day */
	monday?: Array<RingCentralTimeIntervalInput>;
	/** Time intervals for a particular day */
	tuesday?: Array<RingCentralTimeIntervalInput>;
	/** Time intervals for a particular day */
	wednesday?: Array<RingCentralTimeIntervalInput>;
	/** Time intervals for a particular day */
	thursday?: Array<RingCentralTimeIntervalInput>;
	/** Time intervals for a particular day */
	friday?: Array<RingCentralTimeIntervalInput>;
	/** Time intervals for a particular day */
	saturday?: Array<RingCentralTimeIntervalInput>;
	/** Time intervals for a particular day */
	sunday?: Array<RingCentralTimeIntervalInput>;
};

export type RingCentralWirelessPointInfoInput = {
	/** Link to the wireless point resource */
	uri?: string;
	/** Internal identifier of a wireless point */
	id?: string;
	/** Unique 48-bit identifier of the wireless access point that follows MAC address conventions */
	bssid: string;
	/** Wireless access point name */
	name: string;
	site?: RingCentralEmergencyAddressAutoUpdateSiteInfoInput;
	emergencyAddress: RingCentralEmergencyAddressInfoInput;
	emergencyLocation?: RingCentralERLLocationInfoInput;
	/** Deprecated. Emergency response location (address) internal identifier. Only one of a pair `emergencyAddress` or `emergencyLocationId` should be specified, otherwise the error is returned */
	emergencyLocationId?: string;
};

export type RingCentralAccountBusinessAddressResource = {
	uri?: string | null;
	businessAddress?: RingCentralContactBusinessAddressInfo | null;
	/** Company business name */
	company?: string | null;
	/** Company business email address */
	email?: string | null;
	/** Custom site name */
	mainSiteName?: string | null;
};

export type RingCentralAccountDirectoryProfileImageResource = {
	etag?: string | null;
	uri?: string | null;
};

export type RingCentralAccountHistoryPaging = {
	/** The current page number. 1-indexed, so the first page is 1 by default. May be omitted if result is empty (because non-existent page was specified or perPage=0 was requested) */
	page?: number | null;
	/** Current page size, describes how many items are in each page. Matches "perPage" parameter from the request */
	perPage?: number | null;
	/** Total number of pages in a dataset. May be omitted for some resources due to performance reasons */
	total?: number | null;
	/** Total number of elements in a dataset. May be omitted for some resources due to performance reasons */
	totalFound?: number | null;
};

export type RingCentralAccountHistoryPublicRecord = {
	/** Internal record identifier */
	id?: string | null;
	/** Timestamp of an event (provided by a client), RFC3339 date-time format, UTC time zone. */
	eventTime?: string | null;
	initiator?: RingCentralAccountHistoryRecordPublicInitiator | null;
	/** Action type */
	actionId?: string | null;
	/** Operation: "CREATE", "UPDATE", "DELETE" or custom */
	eventType?: string | null;
	/** Account identifier which is related with the particular record. */
	accountId?: string | null;
	/** Account (company) name */
	accountName?: string | null;
	target?: RingCentralAccountHistoryRecordTarget | null;
	/** IP-address of a client. */
	clientIp?: string | null;
	/** Custom top-level comment */
	comment?: string | null;
	details?: RingCentralAccountHistoryRecordPublicDetails | null;
};

export type RingCentralAccountHistoryRecordDetailsParameters = {
	key?: string | null;
	value?: string | null;
};

export type RingCentralAccountHistoryRecordPublicDetails = {
	/** Event details (additional parameters) */
	parameters?: Array<RingCentralAccountHistoryRecordDetailsParameters> | null;
};

/** Event initiator info */
export type RingCentralAccountHistoryRecordPublicInitiator = {
	/** Current user extension identifier */
	extensionId?: string | null;
	/** Current user extension (short) number */
	extensionNumber?: string | null;
	/** Current user full name */
	name?: string | null;
	/** Current user role */
	role?: string | null;
};

/** Action target object (company/extension) */
export type RingCentralAccountHistoryRecordTarget = {
	/** Extension identifier of the affected entity or "0" for Company level */
	objectId?: string | null;
	/** Type of the entity. */
	objectType?: string | null;
	/** Target extension name */
	name?: string | null;
	/** Target extension (short) number of the affected entity (if the objectType is EXTENSION). */
	extensionNumber?: string | null;
	/** Target extension site identifier (if any) */
	siteId?: string | null;
};

export type RingCentralAccountHistorySearchPublicResponse = {
	/** List of records */
	records?: Array<RingCentralAccountHistoryPublicRecord> | null;
	paging?: RingCentralAccountHistoryPaging | null;
};

export type RingCentralAccountInfo = {
	/** Internal identifier of RingCentral account */
	id?: string | null;
	/** External account ID. Used as a primary key to link accounts between RingCentral and partner systems. */
	externalAccountId?: string | null;
	mainNumber?: RingCentralPhoneNumberE164 | null;
	/** Account status */
	status?: string | null;
	statusInfo?: RingCentralAccountStatusInfo | null;
	/** Company name */
	companyName?: string | null;
	companyAddress?: RingCentralPostalAddress | null;
	serviceInfo?: RingCentralServiceInfoV2 | null;
	contactInfo?: RingCentralSystemUserContactInfo | null;
	/** Opportunity identifier (typically created by SalesForce) */
	opportunityId?: string | null;
};

/** Limits which are effective for the account */
export type RingCentralAccountLimits = {
	/** Max number of free softphone phone lines per user extension */
	freeSoftPhoneLinesPerExtension?: number | null;
	/** Max number of participants in RingCentral meeting hosted by this account's user */
	meetingSize?: number | null;
	/** Meetings recording cloud storage limitation in Gb */
	cloudRecordingStorage?: number | null;
	/** Max number of extensions which can be included in the list of users monitored for Presence */
	maxMonitoredExtensionsPerUser?: number | null;
	/** Max length of extension numbers of an account; the supported value is up to 8 symbols, depends on account type */
	maxExtensionNumberLength?: number | null;
	/** Length of a site code */
	siteCodeLength?: number | null;
	/** Length of a short extension number */
	shortExtensionNumberLength?: number | null;
};

/** Operator extension information. This extension will receive all calls and messages addressed to an operator. */
export type RingCentralAccountOperatorInfo = {
	/** Link to an operator extension resource */
	uri?: string | null;
	/** Internal identifier of an operator extension */
	id?: number | null;
	/** Number of an operator extension */
	extensionNumber?: string | null;
	/** Internal identifier of an extension created by partner. Supported for Partner Applications. The RingCentral supports the mapping of accounts and stores the corresponding account ID/extension ID for each partner ID of a client application. In request URIs partner IDs are accepted instead of… */
	partnerId?: string | null;
};

export type RingCentralAccountPhoneNumberInfo = {
	id?: RingCentralPhoneNumberId | null;
	phoneNumber?: RingCentralPhoneNumberE164 | null;
	type?: RingCentralPhoneNumberType | null;
	tollType?: RingCentralPhoneNumberTollType | null;
	usageType?: RingCentralPhoneNumberUsageType | null;
	byocNumber?: boolean | null;
	status?: RingCentralPhoneNumberStatus | null;
	/** Reference to the extension this number is assigned to. Omitted for company numbers */
	extension?: {
		/** Unique identifier of extension */
		id?: string | null;
		extensionNumber?: RingCentralExtensionNumber | null;
	} | null;
};

export type RingCentralAccountPhoneNumberList = {
	/** List of account phone numbers */
	records?: Array<RingCentralAccountPhoneNumberInfo> | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralAccountPhoneNumbers = {
	/** Link to a list of account phone numbers */
	uri?: string | null;
	/** List of account phone numbers */
	records?: Array<RingCentralCompanyPhoneNumberInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralAccountPresenceInfo = {
	/** Canonical URI of account presence resource */
	uri?: string | null;
	/** List of Prompts */
	records?: Array<RingCentralGetPresenceInfo> | null;
	navigation?: RingCentralPresenceNavigationInfo | null;
	paging?: RingCentralPresencePagingInfo | null;
};

/** Account level region data (web service Auto-Receptionist settings) */
export type RingCentralAccountRegionalSettings = {
	homeCountry?: RingCentralCountryInfoShortModel | null;
	timezone?: RingCentralTimezoneInfo | null;
	language?: RingCentralRegionalLanguageInfo | null;
	greetingLanguage?: RingCentralGreetingLanguageInfo | null;
	formattingLocale?: RingCentralFormattingLocaleInfo | null;
	/** Time format setting. The default value is '12h' = ['12h', '24h'] */
	timeFormat?: string | null;
	currency?: RingCentralCurrencyInfo | null;
};

export type RingCentralAccountResource = {
	companyName?: string | null;
	federatedName?: string | null;
	id?: string | null;
	mainNumber?: RingCentralPhoneNumberResource | null;
};

export type RingCentralAccountServiceInfo =
	RingCentralAccountServiceInfoRequest & {
		uBrand?: RingCentralUBrandInfo | null;
	};

/** Account service information, including brand, service plan and billing plan */
export type RingCentralAccountServiceInfoRequest = {
	/** Canonical URI of the account Service Info resource */
	uri?: string | null;
	/** Account Service Plan name */
	servicePlanName?: string | null;
	brand?: RingCentralBrandInfo | null;
	contractedCountry?: RingCentralCountryInfoShortModel | null;
	servicePlan?: RingCentralServicePlanInfo | null;
	targetServicePlan?: RingCentralTargetServicePlanInfo | null;
	billingPlan?: RingCentralBillingPlanInfo | null;
	/** Service features information, see Service Feature List */
	serviceFeatures?: Array<RingCentralServiceFeatureInfo> | null;
	limits?: RingCentralAccountLimits | null;
	package?: RingCentralPackageInfo | null;
};

/** Optional information to be used when account is moved to "Disabled" status */
export type RingCentralAccountStatusInfo = {
	/** Type of suspension, voluntarily or not */
	reason?: string | null;
	/** A meaningful description of the reason to change the status */
	comment?: string | null;
	/** Date after which the account will get deleted. Parameter can be used to overwrite default retention period */
	till?: string | null;
};

export type RingCentralActionAdaptiveCardInfo = {
	type?: string | null;
	body?: Array<RingCentralActionCardBody> | null;
};

export type RingCentralActionCardBody = {
	type?: string | null;
	id?: string | null;
	/** If set to `true`, allows multiple lines of input */
	isMultiline?: boolean | null;
	/** Description of the input desired. Displayed when no text has been input */
	placeholder?: string | null;
};

export type RingCentralActiveCallInfo = {
	id?: string | null;
	direction?: string | null;
	/** Identifies if a call belongs to the call queue */
	queueCall?: boolean | null;
	/** Phone number or extension number of a caller. For GCM transport type '_from' property should be used */
	from?: string | null;
	/** Name of a caller */
	fromName?: string | null;
	/** Phone number or extension number of a callee */
	to?: string | null;
	/** Name of a callee */
	toName?: string | null;
	/** Time when the call is actually started */
	startTime?: string | null;
	/** Telephony presence status */
	telephonyStatus?: string | null;
	sipData?: RingCentralDetailedCallInfo | null;
	sessionId?: string | null;
	/** Telephony identifier of a call session */
	telephonySessionId?: string | null;
	/** Extension ID of the call owner on whose behalf a call is performed */
	onBehalfOf?: string | null;
	/** Internal identifier of a call party */
	partyId?: string | null;
	terminationType?: string | null;
	callInfo?: RingCentralCallInfoCQ | null;
};

export type RingCentralActivePermissionResource = {
	permission?: RingCentralPermissionIdResource | null;
	effectiveRole?: RingCentralRoleIdResource | null;
	scopes?: Array<string> | null;
};

export type RingCentralAdaptiveCardAction = {
	type?: string | null;
	title?: string | null;
	card?: RingCentralActionAdaptiveCardInfo | null;
	url?: string | null;
};

export type RingCentralAdaptiveCardColumnInfo = {
	type?: string | null;
	width?: string | null;
	items?: Array<RingCentralAdaptiveCardColumnItemInfo> | null;
};

export type RingCentralAdaptiveCardColumnItemInfo = {
	type?: string | null;
	url?: string | null;
	size?: string | null;
	style?: string | null;
	wrap?: boolean | null;
	spacing?: string | null;
	text?: string | null;
	isSubtle?: boolean | null;
};

export type RingCentralAdaptiveCardCreator = {
	/** Internal identifier of a creator */
	id?: string | null;
};

export type RingCentralAdaptiveCardInfo = {
	/** Internal identifier of an adaptive card */
	id?: string | null;
	/** Adaptive Card creation datetime in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format */
	creationTime?: string | null;
	/** Post last modification datetime in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format */
	lastModifiedTime?: string | null;
	/** Schema of an adaptive card */
	$schema?: string | null;
	type?: string | null;
	/** Version of an adaptive card */
	version?: string | null;
	creator?: RingCentralAdaptiveCardCreator | null;
	/** Chat IDs where an adaptive card is posted or shared. */
	chatIds?: Array<string> | null;
	/** List of card elements to show in the primary card region */
	body?: Array<RingCentralAdaptiveCardInfoRequest> | null;
	actions?: Array<RingCentralAdaptiveCardAction> | null;
	selectAction?: RingCentralAdaptiveCardSelectAction | null;
	/** Text shown when the client doesn't support the version specified (may contain markdown) */
	fallbackText?: string | null;
	/** Specifies the background image of a card */
	backgroundImage?: (RingCentralBackgroundImage | string) | null;
	/** Specifies the minimum height of the card in pixels */
	minHeight?: string | null;
	/** Specifies what should be spoken for this entire card. This is simple text or SSML fragment */
	speak?: string | null;
	/** The 2-letter ISO-639-1 language used in the card. Used to localize any date/time functions */
	lang?: string | null;
	verticalContentAlignment?: RingCentralVerticalContentAlignment | null;
};

export type RingCentralAdaptiveCardInfoRequest = {
	type?: string | null;
	items?: Array<RingCentralAdaptiveCardInfoRequestItem> | null;
};

export type RingCentralAdaptiveCardInfoRequestItem = {
	type?: string | null;
	text?: string | null;
	weight?: string | null;
	size?: string | null;
	columns?: Array<RingCentralAdaptiveCardColumnInfo> | null;
};

/** An action that will be invoked when the card is tapped or selected. `Action.ShowCard` is not supported */
export type RingCentralAdaptiveCardSelectAction = {
	type?: string | null;
};

export type RingCentralAdaptiveCardShortInfo = {
	/** Internal identifier of an adaptive card */
	id?: string | null;
	/** Adaptive Card creation datetime in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format */
	creationTime?: string | null;
	/** Post last modification datetime in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format */
	lastModifiedTime?: string | null;
	/** Schema of an adaptive card */
	$schema?: string | null;
	type?: string | null;
	/** Version of an adaptive card. Filled on server-side */
	version?: string | null;
	creator?: RingCentralAdaptiveCardCreator | null;
	/** Chat IDs where an adaptive card is posted or shared. */
	chatIds?: Array<string> | null;
};

export type RingCentralAddDeviceToInventoryResponse = {
	devices?: Array<{
		/** Internal identifier of a created device */
		id?: string | null;
	}> | null;
	site?: RingCentralSiteBasicInfo | null;
};

export type RingCentralAddPhoneNumbersResponse = {
	/** List of account phone numbers */
	records?: Array<RingCentralAddPhoneNumbersResponseItem> | null;
};

export type RingCentralAddPhoneNumbersResponseItem =
	RingCentralBulkItemResultModel & {
		id?: RingCentralPhoneNumberId | null;
		phoneNumber?: RingCentralPhoneNumberE164 | null;
	};

export type RingCentralAddPhoneNumbersTask = {
	/** Internal identifier of a task */
	id?: string | null;
	/** Task creation time in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format */
	creationTime?: string | null;
	/** Task status */
	status?: string | null;
};

/** Additional call session information. Supported for Call Queues only */
export type RingCentralAdditionalCQInfo = {
	/** Call information to be displayed as 'Line 2' for a call queue call session */
	type?: string | null;
	/** Call information value */
	value?: string | null;
};

export type RingCentralAddonInfo = {
	id?: string | null;
	name?: string | null;
	count?: number | null;
};

export type RingCentralAddressBookBulkContactAddressInfo = {
	/** Country name of the extension user company. Not returned for Address Book */
	country?: string | null;
	/** State/province name of the extension user company */
	state?: string | null;
	/** City name of the extension user company */
	city?: string | null;
	/** Street address of the extension user company */
	street?: string | null;
	/** Zip code of the extension user company */
	zip?: string | null;
};

export type RingCentralAddressBookBulkContactResource = {
	/** Email of a contact */
	email?: string | null;
	/** Notes for a contact */
	notes?: string | null;
	/** Company name of a contact */
	company?: string | null;
	/** First name of a contact */
	firstName?: string | null;
	/** Last name of a contact */
	lastName?: string | null;
	/** Job title of a contact */
	jobTitle?: string | null;
	/** Date of birth of a contact */
	birthday?: string | null;
	/** Link to a contact home page */
	webPage?: string | null;
	/** Middle name of a contact */
	middleName?: string | null;
	/** Nick name of a contact */
	nickName?: string | null;
	/** Second email of a contact */
	email2?: string | null;
	/** Third email of the contact */
	email3?: string | null;
	/** Home phone number of a contact in e.164 (with "+") format */
	homePhone?: string | null;
	/** Second home phone number of a contact in e.164 (with "+") format */
	homePhone2?: string | null;
	/** Business phone of a contact in e.164 (with "+") format */
	businessPhone?: string | null;
	/** Second business phone of a contact in e.164 (with "+") format */
	businessPhone2?: string | null;
	/** Mobile phone of the contact in e.164 (with "+") format */
	mobilePhone?: string | null;
	/** Business fax number of a contact in e.164 (with "+") format */
	businessFax?: string | null;
	/** Company number of a contact in e.164 (with "+") format */
	companyPhone?: string | null;
	/** Phone number of a contact assistant in e.164 (with "+") format */
	assistantPhone?: string | null;
	/** Car phone number of a contact in e.164 (with "+") format */
	carPhone?: string | null;
	/** Other phone number of a contact in e.164 (with "+") format */
	otherPhone?: string | null;
	/** Other fax number of a contact in e.164 (with "+") format */
	otherFax?: string | null;
	/** Callback phone number of a contact in e.164 (with "+") format */
	callbackPhone?: string | null;
	businessAddress?: RingCentralAddressBookBulkContactAddressInfo | null;
	homeAddress?: RingCentralAddressBookBulkContactAddressInfo | null;
	otherAddress?: RingCentralAddressBookBulkContactAddressInfo | null;
};

export type RingCentralAddressBookBulkUploadResource = {
	extensionId?: string | null;
	contacts?: Array<RingCentralAddressBookBulkContactResource> | null;
};

/** Information on a task for adding multiple contacts to multiple extensions */
export type RingCentralAddressBookBulkUploadResponse = {
	/** Internal identifier of a task */
	id?: string | null;
	/** Link for the task status retrieval */
	uri?: string | null;
	/** Task status */
	status?: string | null;
	/** Date/time of a task creation */
	creationTime?: string | null;
	/** Date/time of a task latest update */
	lastModifiedTime?: string | null;
	results?: RingCentralAddressBookBulkUploadTaskResult | null;
};

export type RingCentralAddressBookBulkUploadTaskResult = {
	affectedItems?: Array<RingCentralAddressBookBulkUploadResource> | null;
	errors?: Array<RingCentralErrorEntity> | null;
};

export type RingCentralAddressBookSync = {
	uri?: string | null;
	records?: Array<RingCentralPersonalContactResource> | null;
	syncInfo?: RingCentralSyncInfo | null;
	nextPageId?: number | null;
	nextPageUri?: string | null;
};

/** Emergency address status */
export type RingCentralAddressStatus = string;

export type RingCentralAggregationResponse = {
	paging?: RingCentralResponsePaging | null;
	data?: RingCentralAggregationResponseData | null;
};

/** Aggregation result */
export type RingCentralAggregationResponseData = {
	groupedBy?: RingCentralGroupingOptions | null;
	/** A list of call aggregations as per the grouping and filtering options specified in the request */
	records?: Array<RingCentralAggregationResponseRecord> | null;
};

export type RingCentralAggregationResponseRecord = {
	/** Grouping key */
	key?: string | null;
	info?: RingCentralKeyInfo | null;
	timers?: RingCentralCallsTimers | null;
	counters?: RingCentralCallsCounters | null;
};

/** Data for all calls */
export type RingCentralAllCalls = {
	valueType?: RingCentralValueType | null;
	/** Value for all calls */
	values?: number | null;
};

export type RingCentralAnsweringRuleInfo = {
	/** Canonical URI to an answering rule resource */
	uri?: string | null;
	/** Internal identifier of an answering rule */
	id?: string | null;
	/** Type of an answering rule */
	type?: string | null;
	/** Name of an answering rule specified by user */
	name?: string | null;
	/** Specifies if an answering rule is active or inactive */
	enabled?: boolean | null;
	schedule?: RingCentralScheduleInfo | null;
	/** Answering rules are applied when calling to selected number(s) */
	calledNumbers?: Array<RingCentralCalledNumberInfo> | null;
	/** Answering rules are applied when calls are received from specified caller(s) */
	callers?: Array<RingCentralCallersInfo> | null;
	/** Specifies how incoming calls are forwarded */
	callHandlingAction?: string | null;
	forwarding?: RingCentralForwardingInfo | null;
	unconditionalForwarding?: RingCentralUnconditionalForwardingInfo | null;
	queue?: RingCentralQueueInfo | null;
	transfer?: RingCentralTransferredExtensionInfo | null;
	voicemail?: RingCentralVoicemailInfo | null;
	/** Greetings applied for an answering rule; only predefined greetings can be applied, see Dictionary Greeting List */
	greetings?: Array<RingCentralGreetingInfo> | null;
	/** Call screening status. 'Off' - no call screening; 'NoCallerId' - if caller ID is missing, then callers are asked to say their name before connecting; 'UnknownCallerId' - if caller ID is not in contact list, then callers are asked to say their name before connecting; 'Always' - the callers are… */
	screening?: string | null;
	sharedLines?: RingCentralSharedLinesInfo | null;
	missedCall?: RingCentralMissedCallInfo | null;
};

/** Generalized API error structure suitable for any error type */
export type RingCentralApiError = {
	/** Logical error code (typically, 3 letters followed with number, dash separated) */
	errorCode?: string | null;
	/** User-friendly error message */
	message?: string | null;
};

/** The error model with additional attributes which can be used for HTTP 400/409 This is a deprecated model: "ApiError" model can be used instead with arbitrary additional parameters */
export type RingCentralApiErrorWithParameter = RingCentralApiError & {
	/** The name of the API parameter/attribute which caused the error */
	parameterName?: string | null;
	/** The value of the API parameter/attribute which caused the error */
	parameterValue?: string | null;
};

export type RingCentralApiVersionInfo = {
	/** Canonical URI of API version */
	uri?: string | null;
	/** Version of the RingCentral REST API */
	versionString?: string | null;
	/** Release date of this version */
	releaseDate?: string | null;
	/** URI part determining the current version */
	uriString?: string | null;
};

export type RingCentralApiVersionsList = {
	/** Canonical URI of the API version */
	uri?: string | null;
	/** Full API version information: uri, number, release date */
	apiVersions?: Array<RingCentralApiVersionInfo> | null;
	/** Server version */
	serverVersion?: string | null;
	/** Server revision */
	serverRevision?: string | null;
};

export type RingCentralArchiveInfo = {
	/** Archive size in bytes */
	size?: number | null;
	/** Link for archive download */
	uri?: string | null;
};

export type RingCentralAsrApiResponse = {
	status?: string | null;
	response?:
		| (RingCentralTranscribedObject | RingCentralCaiErrorResponse)
		| null;
};

/** Information on a country assigned to an extension user. Returned for the User extension type only */
export type RingCentralAssignedCountryInfo = {
	/** Internal identifier of an assigned country */
	id?: string | null;
	/** Canonical URI of an assigned country resource */
	uri?: string | null;
	/** Country code according to the ISO standard, see [ISO 3166](https://www.iso.org/iso-3166-country-codes.html) */
	isoCode?: string | null;
	/** Official name of a country */
	name?: string | null;
};

export type RingCentralAssignedRoleResource = {
	/** Link to an assigned role resource */
	uri?: string | null;
	/** Internal identifier of a role */
	id?: string | null;
	/** Specifies if a role can be auto assigned */
	autoAssigned?: boolean | null;
	/** Name of a default role */
	displayName?: string | null;
	/** Site compatibility flag */
	siteCompatible?: boolean | null;
	/** Site restricted flag */
	siteRestricted?: boolean | null;
};

export type RingCentralAssignedRolesResource = {
	uri?: string | null;
	records?: Array<RingCentralAssignedRoleResource> | null;
};

/** For 'Audio' mode only. Prompt media reference */
export type RingCentralAudioPromptInfo = {
	/** Link to a prompt audio file */
	uri?: string | null;
	/** Internal identifier of a prompt */
	id?: string | null;
};

export type RingCentralAuthProfileCheckResource = {
	uri?: string | null;
	successful?: boolean | null;
	details?: RingCentralActivePermissionResource | null;
};

export type RingCentralAuthProfileResource = {
	uri?: string | null;
	permissions?: Array<RingCentralActivePermissionResource> | null;
};

export type RingCentralAuthorizationType = string;

/** Controls whether recording can be auto shared */
export type RingCentralAutoShared = {
	/** Controls whether preference is enabled */
	enabled?: boolean | null;
	/** Describes whether preference is locked on Service Web */
	locked?: boolean | null;
};

export type RingCentralAutomaticLocationUpdatesDeviceInfo = {
	/** Internal identifier of a device */
	id?: string | null;
	type?: RingCentralAutomaticLocationUpdatesDeviceType | null;
	/** Serial number for HardPhone (is returned only when the phone is shipped and provisioned) */
	serial?: string | null;
	/** Specifies if Automatic Location Updates feature is enabled */
	featureEnabled?: boolean | null;
	/** Device name */
	name?: string | null;
	model?: RingCentralAutomaticLocationUpdatesModelInfo | null;
	site?: RingCentralAutomaticLocationUpdatesSiteInfo | null;
	/** Phone lines information */
	phoneLines?: Array<RingCentralAutomaticLocationUpdatesPhoneLine> | null;
};

/** Device type */
export type RingCentralAutomaticLocationUpdatesDeviceType = string;

export type RingCentralAutomaticLocationUpdatesModelFeature = string;

/** HardPhone model information */
export type RingCentralAutomaticLocationUpdatesModelInfo = {
	/** Device model identifier */
	id?: string | null;
	/** Device name */
	name?: string | null;
	/** Device feature or multiple features supported */
	features?: Array<RingCentralAutomaticLocationUpdatesModelFeature> | null;
};

export type RingCentralAutomaticLocationUpdatesPhoneLine = {
	lineType?: RingCentralAutomaticLocationUpdatesPhoneLineType | null;
	phoneInfo?: RingCentralAutomaticLocationUpdatesPhoneNumberInfo | null;
};

export type RingCentralAutomaticLocationUpdatesPhoneLineType = string;

export type RingCentralAutomaticLocationUpdatesPhoneNumberInfo = {
	/** Internal identifier of a phone number */
	id?: number | null;
	/** Phone number */
	phoneNumber?: string | null;
};

/** Site data. If multi-site feature is turned on for the account, then ID of a site must be specified. In order to assign a wireless point to the main site (company) site ID should be set to `main-site` */
export type RingCentralAutomaticLocationUpdatesSiteInfo = {
	/** Internal identifier of a site */
	id?: string | null;
	/** Link to a site resource */
	uri?: string | null;
	/** Name of a site */
	name?: string | null;
	/** Site code value. Returned only if specified */
	code?: string | null;
};

export type RingCentralAutomaticLocationUpdatesTaskInfo = {
	/** Internal identifier of a task */
	id?: string | null;
	/** Status of a task */
	status?: string | null;
	/** Task creation time */
	creationTime?: string | null;
	/** Time of the task latest modification */
	lastModifiedTime?: string | null;
	/** Type of task */
	type?: string | null;
	result?: RingCentralTaskResultInfo | null;
};

export type RingCentralAutomaticLocationUpdatesUserInfo = {
	/** Internal identifier of a device */
	id?: string | null;
	/** User name */
	fullName?: string | null;
	extensionNumber?: string | null;
	/** Specifies whether Automatic Location Updates feature is enabled */
	featureEnabled?: boolean | null;
	/** User extension type */
	type?: string | null;
	site?: RingCentralAutomaticLocationUpdatesSiteInfo | null;
	/** Department name */
	department?: string | null;
};

export type RingCentralAutomaticLocationUpdatesUserList = {
	/** Link to the users list resource */
	uri?: string | null;
	records?: Array<RingCentralAutomaticLocationUpdatesUserInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralAutomaticRecordingResource = {
	/** Flag for controlling Automatic Call Recording settings */
	enabled?: boolean | null;
	/** Flag for controlling 'Play Call Recording Announcement for Outbound Calls' settings */
	outboundCallTones?: boolean | null;
	/** Flag for controlling 'Play periodic tones for outbound calls' settings */
	outboundCallAnnouncement?: boolean | null;
	/** Flag for controlling 'Allow mute in auto call recording' settings */
	allowMute?: boolean | null;
	/** Total amount of extension that are used in call recordings */
	extensionCount?: number | null;
	/** Retention period of a call recording, the default value is 90 days */
	retentionPeriod?: number | null;
	/** Maximum number of automatic call recordings per account, the default value is 100 000 */
	maxNumberLimit?: number | null;
};

export type RingCentralAvatarOwnerModel = Record<string, RingCentralJsonValue>;

/** Specifies a background image oa a card. Acceptable formats are PNG, JPEG, and GIF */
export type RingCentralBackgroundImage = {
	/** Must be `BackgroundImage` */
	type?: string | null;
	/** The URL/data URL of an image to be used as a background of a card. Acceptable formats are PNG, JPEG, and GIF */
	url?: string | null;
	fillMode?: RingCentralImageFillMode | null;
	horizontalAlignment?: RingCentralHorizontalAlignment | null;
	verticalAlignment?: RingCentralVerticalAlignment | null;
};

/** Sender/initiator caller information */
export type RingCentralBaseCallLogFromParty = {
	/** Dialer phone number without any format modifications. Returned for inbound calls */
	dialerPhoneNumber?: string | null;
};

/** Base schema for call log parties and history call log parties */
export type RingCentralBaseCallLogParty = {
	/** Phone number of a party. Usually it is a plain number including country and area code like 18661234567. But sometimes it could be returned from database with some formatting applied, for example (866)123-4567. This property is filled in all cases where parties communicate by means of global… */
	phoneNumber?: string | null;
	/** Extension short number (usually 3 or 4 digits). This property is filled when parties communicate by means of short internal numbers, for example when calling to other extension or sending/receiving Company Pager message */
	extensionNumber?: string | null;
	/** Internal identifier of an extension */
	extensionId?: string | null;
	/** Symbolic name associated with a party. If the phone does not belong to the known extension, only the location is returned, the name is not determined then */
	name?: string | null;
};

/** Base schema for CallLogRecord and CallLogRecordLegInfo */
export type RingCentralBaseCallLogRecord = {
	extension?: RingCentralExtensionInfoCallLog | null;
	/** Telephony identifier of a call session */
	telephonySessionId?: string | null;
	/** Call session identifier, required for Telephony REST API */
	sipUuidInfo?: string | null;
	transferTarget?: {
		/** Internal Identifier of Telephony Session, which belongs to transfer target in case of Warm Transfer */
		telephonySessionId?: string | null;
	} | null;
	transferee?: {
		/** Internal Identifier of Telephony Session, which belongs to transferee in case of Warm Transfer */
		telephonySessionId?: string | null;
	} | null;
	/** Internal Identifier of Participant */
	partyId?: string | null;
	transport?: RingCentralCallTransportEnum | null;
	from?: RingCentralCallLogFromParty | null;
	to?: RingCentralCallLogToParty | null;
	type?: RingCentralCallTypeEnum | null;
	direction?: RingCentralCallDirectionEnum | null;
	message?: RingCentralCallLogRecordMessage | null;
	delegate?: RingCentralCallLogDelegateInfo | null;
	delegationType?: RingCentralDelegationTypeEnum | null;
	action?: RingCentralCallActionEnum | null;
	result?: RingCentralCallResultEnum | null;
	reason?: RingCentralCallResultReasonEnum | null;
	/** The detailed reason description of the call result */
	reasonDescription?: string | null;
	/** The call start datetime in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z */
	startTime?: string | null;
	/** Call duration in seconds */
	duration?: number | null;
	/** Call duration in milliseconds */
	durationMs?: number | null;
	recording?: RingCentralCallLogRecordingInfo | null;
	/** Indicates that the recording is too short and therefore wouldn't be returned. The flag is not returned if the value is false */
	shortRecording?: boolean | null;
	billing?: RingCentralBillingInfo | null;
	internalType?: RingCentralCallInternalTypeEnum | null;
};

/** Target caller information */
export type RingCentralBaseCallLogToParty = {
	/** Dialed phone number without any format modifications. Returned for outbound calls */
	dialedPhoneNumber?: string | null;
};

/** Personal contact information */
export type RingCentralBasicContactInfo = {
	/** Given name */
	firstName?: string | null;
	/** Family name */
	lastName?: string | null;
	/** Contact email */
	email?: string | null;
};

export type RingCentralBasicContactInfoWithPhone =
	RingCentralBasicContactInfo & {
		contactPhone?: RingCentralPhoneNumberE164 | null;
	};

export type RingCentralBasicExtensionInfoResource = {
	id?: string | null;
	name?: string | null;
	extensionNumber?: string | null;
};

/** The list of batches retrieved for an account and other filter criteria such as fromPhoneNumber, date specified in the request. */
export type RingCentralBatchListResponse = {
	/** An array containing individual batches */
	records?: Array<RingCentralMessageBatchResponse> | null;
	paging?: RingCentralPagingResource | null;
};

export type RingCentralBatchProvisionErrorItem = {
	/** Indicates if the provisioning operation was successful for this item, always `false` in this model */
	successful?: boolean | null;
	errors?: Array<RingCentralApiErrorWithParameter> | null;
};

export type RingCentralBatchProvisionUsersResponse = {
	results?: Array<
		| RingCentralBatchProvisionUsersSuccessItem
		| RingCentralBatchProvisionErrorItem
	> | null;
};

export type RingCentralBatchProvisionUsersSuccessItem = {
	/** Indicates if the provisioning operation was successful for this item, always `true` in this model */
	successful?: boolean | null;
	extension?: {
		/** The internal identifier of RingCentral extension created */
		id?: string | null;
		devices?: Array<{
			/** The internal identifier of device created */
			id?: string | null;
			phoneNumber?: RingCentralPhoneNumberE164 | null;
		}> | null;
	} | null;
};

/** Billing information related to the call. Returned for 'Detailed' view only */
export type RingCentralBillingInfo = {
	/** Cost per minute, paid and already included in your RingCentral service plan. For example International Calls */
	costIncluded?: number | null;
	/** Cost per minute, paid and not included in your RingCentral service plan */
	costPurchased?: number | null;
};

/** Information on account billing plan */
export type RingCentralBillingPlanInfo = {
	/** Internal identifier of a billing plan */
	id?: string | null;
	/** Billing plan name */
	name?: string | null;
	/** Duration period */
	durationUnit?: string | null;
	/** Number of duration units */
	duration?: number | null;
	/** Billing plan type */
	type?: string | null;
	/** Included digital lines count */
	includedPhoneLines?: number | null;
};

export type RingCentralBillingStatementCharges = {
	description?: string | null;
	amount?: number | null;
	feature?: string | null;
	freeServiceCredit?: number | null;
};

export type RingCentralBillingStatementFees = {
	description?: string | null;
	amount?: number | null;
	freeServiceCredit?: number | null;
};

/** Billing information. Returned for device update request if `prestatement` query parameter is set to 'true' */
export type RingCentralBillingStatementInfo = {
	/** Currency code complying with [ISO-4217](https://en.wikipedia.org/wiki/ISO_4217) standard */
	currency?: string | null;
	charges?: Array<RingCentralBillingStatementCharges> | null;
	fees?: Array<RingCentralBillingStatementFees> | null;
	totalCharged?: number | null;
	totalCharges?: number | null;
	totalFees?: number | null;
	subtotal?: number | null;
	totalFreeServiceCredit?: number | null;
};

/** Information on a blocked/allowed phone number */
export type RingCentralBlockedAllowedPhoneNumberInfo = {
	/** Link to a blocked/allowed phone number */
	uri?: string | null;
	/** Internal identifier of a blocked/allowed phone number */
	id?: string | null;
	/** A blocked/allowed phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format */
	phoneNumber?: string | null;
	/** Custom name of a blocked/allowed phone number */
	label?: string | null;
	status?: RingCentralBlockedNumberStatusEnum | null;
};

/** List of blocked or allowed phone numbers */
export type RingCentralBlockedAllowedPhoneNumbersList = {
	/** Link to a list of blocked/allowed phone numbers resource */
	uri?: string | null;
	records?: Array<RingCentralBlockedAllowedPhoneNumberInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralBlockedCallerGreetingInfo = {
	/** Type of greeting */
	type?: string | null;
	preset?: RingCentralPresetInfo | null;
};

/** Status of a phone number */
export type RingCentralBlockedNumberStatusEnum = string;

/** Information on account brand */
export type RingCentralBrandInfo = {
	/** Internal identifier of a brand */
	id?: string | null;
	/** Brand name, for example RingCentral UK , ClearFax */
	name?: string | null;
	homeCountry?: RingCentralCountryInfoShortModel | null;
};

export type RingCentralBridgeJoinPreferences = {
	/** Specifies if audio is muted for meeting participants (in the preset after joining) */
	audioMuted?: boolean | null;
	/** Specifies if video is muted for meeting participants (in the preset after joining) */
	videoMuted?: boolean | null;
	/** Specifies rules for the waiting room before the host starts the meeting. 1) Nobody - No waiting room. Participants are not waiting for meeting start. 2) Everybody - All participants are waiting for meeting start. 3) GuestsOnly - Only unauthenticated participants (guests) are waiting for meeting… */
	waitingRoomRequired?: string | null;
	pstn?: RingCentralBridgeJoinPstnPreferences | null;
};

export type RingCentralBridgeJoinPstnPreferences = {
	/** Specifies whether to play 'Announce yourself' prompt */
	promptAnnouncement?: boolean | null;
	/** Specifies whether to play 'There are X participants' prompt */
	promptParticipants?: boolean | null;
};

export type RingCentralBridgePinsWithAliases = {
	pstn?: RingCentralBridgePstnPinsOutput | null;
	web?: RingCentralWebPin | null;
	/** List of bridge aliases. An alias is a unique personal meeting name that can be specified for the default bridge. It can be used to join to a meeting in the same way as the short identifier. */
	aliases?: Array<string> | null;
};

export type RingCentralBridgePreferences = {
	join?: RingCentralBridgeJoinPreferences | null;
	/** Specifies enter and exit tones mode. 1) On - Enter and exit tones switched on. 2) Off - Enter and exit tones switched off. 3) ExitOnly - Only exit tones switched on. 4) EnterOnly - Only enter tones switched on. */
	playTones?: string | null;
	/** Specifies whether to play music on hold when alone */
	musicOnHold?: boolean | null;
	/** Specifies if participants can join to a meeting before host. Default value depends on the bridge type: - default bridge (PMI) -> false - other types -> true */
	joinBeforeHost?: boolean | null;
	/** Specifies if screen sharing is allowed */
	screenSharing?: boolean | null;
	/** Controls whether recordings are enabled automatically or by user decision */
	recordingsMode?: string | null;
	/** Controls whether transcriptions are enabled automatically or by user decision */
	transcriptionsMode?: string | null;
	recordings?: RingCentralRecordingsPreferences | null;
	/** Controls whether participants can start and pause transcription */
	allowEveryoneTranscribeMeetings?: boolean | null;
};

export type RingCentralBridgePstnPinsOutput = {
	/** Participant PSTN PIN. If it is not specified while creation, then a PIN will be generated. */
	participant?: string | null;
};

export type RingCentralBridgeResponse = {
	/** Unique bridge identifier */
	id?: string | null;
	/** Custom name of a bridge */
	name?: string | null;
	/** Type of bridge. It specifies bridge life cycle. 1) Instant - The bridge will be used for a meeting only once immediately after creation. Then it will be deleted. 2) Scheduled - The bridge will be used for scheduled one or more meetings. If the bridge is not used for a long time after the last… */
	type?: string | null;
	host?: RingCentralUser | null;
	pins?: RingCentralBridgePinsWithAliases | null;
	security?: RingCentralBridgeResponseSecurity | null;
	preferences?: RingCentralBridgePreferences | null;
};

export type RingCentralBridgeResponseSecurity = {
	/** Specifies if a meeting is password protected. */
	passwordProtected?: boolean | null;
	/** If true, only authenticated users can join to a meeting. */
	noGuests?: boolean | null;
	/** If true, only users have the same account can join to a meeting. */
	sameAccount?: boolean | null;
	/** If true, end to end encryption will be enabled for a meeting. */
	e2ee?: boolean | null;
};

export type RingCentralBulkAddDevicesErrorItem = {
	/** Indicates if the provisioning operation was successful for this item, always `false` in this model */
	successful?: boolean | null;
	errors?: Array<RingCentralApiErrorWithParameter> | null;
};

export type RingCentralBulkAddDevicesResponse = {
	results?: Array<
		RingCentralBulkAddDevicesSuccessItem | RingCentralBulkAddDevicesErrorItem
	> | null;
};

export type RingCentralBulkAddDevicesSuccessItem = {
	/** Indicates if the provisioning operation was successful for this item, always `true` in this model */
	successful?: boolean | null;
	/** Internal identifier of the created device */
	id?: string | null;
	extension?: RingCentralBulkOperationExtensionReference | null;
	phoneNumber?: RingCentralPhoneNumberE164 | null;
};

export type RingCentralBulkDeleteUsersResponse = {
	records?: Array<
		{
			/** Internal identifier of an extension */
			id?: string | null;
		} & RingCentralBulkItemResultModel
	> | null;
};

export type RingCentralBulkItemResultModel = {
	/** Indicates if this item was processed successfully during bulk operation. If false, `bulkItemErrors` attribute contains the list of errors */
	bulkItemSuccessful?: boolean | null;
	/** The list of errors occurred during processing of particular item of bulk operation. Returned only if `bulkItemSuccessful` is false */
	bulkItemErrors?: Array<RingCentralApiError> | null;
};

/** Information about an extension this device is assigned to */
export type RingCentralBulkOperationExtensionReference = {
	/** Internal identifier of a RingCentral extension */
	id?: string | null;
};

export type RingCentralBulkTaskInfo = {
	/** Internal identifier of a task for multiple switches creation */
	id?: string | null;
	/** Status of a task */
	status?: string | null;
	/** Task creation time */
	creationTime?: string | null;
	/** Time of the task latest modification */
	lastModifiedTime?: string | null;
};

export type RingCentralBulkUpdateInviteesResponse = {
	addedInvitees?: Array<RingCentralInviteeResource> | null;
	updatedInvitees?: Array<RingCentralInviteeResource> | null;
	deletedInvitees?: Array<RingCentralRcwResourceIdModel> | null;
};

export type RingCentralBusinessSiteCollectionResource = {
	uri?: string | null;
	records?: Array<RingCentralRolesBusinessSiteResource> | null;
};

export type RingCentralBusinessSiteResource = {
	id?: string | null;
	name?: string | null;
	code?: string | null;
};

export type RingCentralCaiAsyncApiResponse = {
	jobId?: string | null;
};

export type RingCentralCaiErrorCodeResponse = {
	errorCode?: string | null;
	/** Helpful description of the errorCode */
	message?: string | null;
	/** Name of parameter if specified in the message */
	parameterName?: string | null;
};

export type RingCentralCaiErrorResponse = {
	errors?: Array<RingCentralCaiErrorCodeResponse> | null;
};

/** The internal action corresponding to the call operation */
export type RingCentralCallActionEnum = string;

/** The direction of a call */
export type RingCentralCallDirectionEnum = string;

/** Primary/additional CQ information */
export type RingCentralCallInfoCQ = {
	primary?: RingCentralPrimaryCQInfo | null;
	additional?: RingCentralAdditionalCQInfo | null;
};

/** The internal type of the call */
export type RingCentralCallInternalTypeEnum = string;

/** Leg type */
export type RingCentralCallLegTypeEnum = string;

/** Information on a delegate extension that actually implemented a call action. For Secretary call log the field is returned if the current extension implemented a call. For Boss call log the field contains information on a Secretary extension which actually implemented a call on behalf of the… */
export type RingCentralCallLogDelegateInfo = {
	/** Internal identifier of a Secretary extension */
	id?: string | null;
	/** Custom name of a Secretary extension */
	name?: string | null;
};

export type RingCentralCallLogFromParty = RingCentralCallLogParty &
	RingCentralBaseCallLogFromParty;

export type RingCentralCallLogParty = RingCentralBaseCallLogParty & {
	/** Contains party location (city, state) if one can be determined from phoneNumber. This property is filled only when phoneNumber is not empty and server can calculate location information from it (for example, this information is unavailable for US toll-free numbers) */
	location?: string | null;
	device?: RingCentralCallLogRecordDeviceInfo | null;
};

export type RingCentralCallLogRecord = RingCentralBaseCallLogRecord & {
	/** Internal identifier of a call log record */
	id?: string | null;
	/** Canonical URI of a call log record */
	uri?: string | null;
	/** Internal identifier of a call session */
	sessionId?: string | null;
	/** Indicates whether the record is deleted. Returned for deleted records, for ISync requests */
	deleted?: boolean | null;
	/** For 'Detailed' view only. Leg description */
	legs?: Array<RingCentralCallLogRecordLegInfo> | null;
	/** For 'Detailed' view only. The datetime when the call log record was modified in (ISO 8601)[https://en.wikipedia.org/wiki/ISO_8601] format including timezone, for example *2016-03-10T18:07:52.534Z* */
	lastModifiedTime?: string | null;
};

export type RingCentralCallLogRecordDeviceInfo = {
	/** Internal identifier of a device */
	id?: string | null;
	/** Canonical URI of a device resource */
	uri?: string | null;
};

export type RingCentralCallLogRecordLegInfo = RingCentralBaseCallLogRecord & {
	legType?: RingCentralCallLegTypeEnum | null;
	/** Returned for 'Detailed' call log. Specifies if the leg is master-leg */
	master?: boolean | null;
};

/** Linked message (Fax/Voicemail) */
export type RingCentralCallLogRecordMessage = {
	/** Internal identifier of a message */
	id?: string | null;
	/** Type of message */
	type?: string | null;
	/** Link to a message resource */
	uri?: string | null;
};

/** Call recording data. Returned if the call was recorded */
export type RingCentralCallLogRecordingInfo = {
	/** Internal identifier of the call recording */
	id?: string | null;
	/** Link to the call recording metadata resource */
	uri?: string | null;
	/** Indicates recording mode used */
	type?: string | null;
	/** Link to a call recording binary content. Has to be retrieved with proper authorization (access token must be passed via `Authorization` header or query parameter) */
	contentUri?: string | null;
};

export type RingCentralCallLogResponse = {
	/** Link to the list of company/user call log records */
	uri?: string | null;
	/** List of call log records */
	records?: Array<RingCentralCallLogRecord> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralCallLogSyncInfo = {
	syncType?: RingCentralCallLogSyncTypeEnum | null;
	/** Synchronization token */
	syncToken?: string | null;
	/** Time of the last synchronization in (ISO 8601)[https://en.wikipedia.org/wiki/ISO_8601] format including timezone, for example *2016-03-10T18:07:52.534Z* */
	syncTime?: string | null;
};

export type RingCentralCallLogSyncResponse = {
	/** Link to the list of call log records with sync information */
	uri?: string | null;
	/** List of call log records with synchronization information. For `ISync` the total number of returned records is limited to 250; this includes both new records and the old ones, specified by the recordCount parameter */
	records?: Array<RingCentralCallLogRecord> | null;
	syncInfo?: RingCentralCallLogSyncInfo | null;
};

/** Type of call log synchronization request: full or incremental sync */
export type RingCentralCallLogSyncTypeEnum = string;

export type RingCentralCallLogToParty = RingCentralCallLogParty &
	RingCentralBaseCallLogToParty;

export type RingCentralCallMonitoringGroup = {
	/** Link to a call monitoring group resource */
	uri?: string | null;
	/** Internal identifier of a group */
	id?: string | null;
	/** Name of a group */
	name?: string | null;
};

export type RingCentralCallMonitoringGroupMemberInfo = {
	/** Link to a call monitoring group member */
	uri?: string | null;
	/** Internal identifier of a call monitoring group member */
	id?: string | null;
	/** Extension number of a call monitoring group member */
	extensionNumber?: string | null;
	permissions?: Array<string> | null;
};

export type RingCentralCallMonitoringGroupMemberList = {
	/** Link to a call monitoring group members resource */
	uri?: string | null;
	/** List of a call monitoring group members */
	records?: Array<RingCentralCallMonitoringGroupMemberInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralCallMonitoringGroups = {
	/** Link to a call monitoring groups resource */
	uri?: string | null;
	/** List of call monitoring group members */
	records?: Array<RingCentralCallMonitoringGroup> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

/** Information on a party of a call session */
export type RingCentralCallParty = {
	/** Internal identifier of a party */
	id?: string | null;
	status?: RingCentralCallStatusInfo | null;
	/** Specifies if a call participant is muted or not. **Note:** If a call is also controlled via Hard phone or RingCentral App (not only through the API by calling call control methods) then it cannot be fully muted/unmuted via API only, in this case the action should be duplicated via Hard phone/RC… */
	muted?: boolean | null;
	/** If `true` then the party is not connected to a session voice conference, `false` means the party is connected to other parties in a session */
	standAlone?: boolean | null;
	park?: RingCentralParkInfo | null;
	from?: RingCentralPartyInfo | null;
	to?: RingCentralPartyInfo | null;
	owner?: RingCentralOwnerInfo | null;
	/** Direction of a call */
	direction?: string | null;
	/** A party's role in the conference scenarios. For calls of 'Conference' type only */
	conferenceRole?: string | null;
	/** A party's role in 'Ring Me'/'RingOut' scenarios. For calls of 'Ringout' type only */
	ringOutRole?: string | null;
	/** A party's role in 'Ring Me'/'RingOut' scenarios. For calls of 'Ringme' type only */
	ringMeRole?: string | null;
	/** Active recordings list */
	recordings?: Array<RingCentralRecordingInfo> | null;
};

export type RingCentralCallQueueDetails = RingCentralCallQueueInfo & {
	serviceLevelSettings?: RingCentralCallQueueServiceLevelSettings | null;
	/** Allows members to change their queue status */
	editableMemberStatus?: boolean | null;
	/** Alert timer or pickup setting. Delay time in seconds before call queue group members are notified when calls are queued */
	alertTimer?: number | null;
};

/** For Call Queue extension type only. Please note that legacy 'Department' extension type corresponds to 'Call Queue' extensions in modern RingCentral product terminology */
export type RingCentralCallQueueExtensionInfo = {
	/** Target percentage of calls that must be answered by agents within the service level time threshold */
	slaGoal?: number | null;
	/** Period of time in seconds that is considered to be an acceptable service level */
	slaThresholdSeconds?: number | null;
	/** If `true` abandoned calls (hanged up prior to being served) are included into service level calculation */
	includeAbandonedCalls?: boolean | null;
	/** Period of time in seconds specifying abandoned calls duration - calls that are shorter will not be included into the calculation of service level.; zero value means that abandoned calls of any duration will be included into calculation */
	abandonedThresholdSeconds?: number | null;
};

export type RingCentralCallQueueInfo = {
	/** Link to a call queue */
	uri?: string | null;
	/** Internal identifier of a call queue */
	id?: string | null;
	/** Extension number of a call queue */
	extensionNumber?: string | null;
	/** Name of a call queue */
	name?: string | null;
	/** Call queue status */
	status?: string | null;
	/** Indicates whether it is an emergency call queue extension or not */
	subType?: string | null;
};

/** Call queue member information */
export type RingCentralCallQueueMember = {
	/** Internal identifier of an extension */
	id?: string | null;
	/** Extension full name */
	name?: string | null;
	/** Extension number */
	extensionNumber?: string | null;
	site?: RingCentralSiteResource | null;
};

export type RingCentralCallQueueMemberInfo = {
	/** Link to a call queue member */
	uri?: string | null;
	/** Internal identifier of a call queue member */
	id?: number | null;
	/** Extension number of a call queue member */
	extensionNumber?: string | null;
};

export type RingCentralCallQueueMemberPresence = {
	member?: RingCentralCallQueueMember | null;
	/** Private member telephony availability status applied to calls of all queues */
	acceptQueueCalls?: boolean | null;
	/** Call queue member availability in this particular queue */
	acceptCurrentQueueCalls?: boolean | null;
};

export type RingCentralCallQueueMembers = {
	/** Link to a call queue members resource */
	uri?: string | null;
	/** List of call queue members */
	records?: Array<RingCentralCallQueueMemberInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralCallQueueOverflowSettings = {
	/** Call queue overflow status */
	enabled?: boolean | null;
	items?: Array<RingCentralCallQueueInfo> | null;
};

export type RingCentralCallQueuePresence = {
	records?: Array<RingCentralCallQueueMemberPresence> | null;
};

export type RingCentralCallQueueResource = {
	id?: string | null;
	name?: string | null;
};

/** Call queue service level settings */
export type RingCentralCallQueueServiceLevelSettings = {
	/** Target percentage of calls that must be answered by agents within the service level time threshold */
	slaGoal?: number | null;
	/** The period of time in seconds that is considered to be an acceptable service level */
	slaThresholdSeconds?: number | null;
	/** Includes abandoned calls (when callers hang up prior to being served by an agent) into service-level calculation */
	includeAbandonedCalls?: boolean | null;
	/** Abandoned calls that are shorter than the defined period of time in seconds will not be included into the calculation of Service Level */
	abandonedThresholdSeconds?: number | null;
};

export type RingCentralCallQueues = {
	/** Link to a call queues resource */
	uri?: string | null;
	/** List of call queues */
	records?: Array<RingCentralCallQueueInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralCallRecording = {
	/** Internal identifier of a call recording */
	id?: string | null;
	/** Call recording status */
	active?: boolean | null;
};

export type RingCentralCallRecordingCustomGreeting = {
	type?: string | null;
	custom?: RingCentralCallRecordingCustomGreetingData | null;
	language?: RingCentralCallRecordingCustomGreetingLanguage | null;
};

/** Custom greeting data */
export type RingCentralCallRecordingCustomGreetingData = {
	/** Link to a custom company greeting */
	uri?: string | null;
	/** Internal identifier of a custom company greeting */
	id?: string | null;
};

/** Custom greeting language */
export type RingCentralCallRecordingCustomGreetingLanguage = {
	/** Link to a language */
	uri?: string | null;
	/** Internal identifier of a language */
	id?: string | null;
	/** Language name */
	name?: string | null;
	/** Language locale code */
	localeCode?: string | null;
};

/** Returns data on call recording custom greetings. */
export type RingCentralCallRecordingCustomGreetings = {
	records?: Array<RingCentralCallRecordingCustomGreeting> | null;
};

export type RingCentralCallRecordingExtensionInfo = {
	/** Internal identifier of an extension */
	id?: string | null;
	/** Link to an extension resource */
	uri?: string | null;
	/** Number of an extension */
	extensionNumber?: string | null;
	/** Name of an extension */
	name?: string | null;
};

export type RingCentralCallRecordingExtensions = {
	/** Link to call recording extension list resource */
	uri?: string | null;
	records?: Array<RingCentralCallRecordingExtensionInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralCallRecordingSettingsResource = {
	onDemand?: RingCentralOnDemandResource | null;
	automatic?: RingCentralAutomaticRecordingResource | null;
	/** Collection of Greeting Info */
	greetings?: Array<RingCentralGreetingResource> | null;
};

/** The result of the call operation */
export type RingCentralCallResultEnum = string;

/** The reason of the call result: * `Accepted` - The call was connected to and accepted by this number * `Connected` - The call was answered, but there was no response on how to handle the call (for example, a voice mail system answered the call and did not push "1" to accept) * `Line Busy` - The… */
export type RingCentralCallResultReasonEnum = string;

export type RingCentralCallSession = {
	session?: RingCentralCallSessionObject | null;
};

/** Call session information */
export type RingCentralCallSessionObject = {
	/** Internal identifier of a call session */
	id?: string | null;
	origin?: RingCentralOriginInfo | null;
	parties?: Array<RingCentralCallParty> | null;
	/** Date and time of the latest session update represented in Unix time format */
	creationTime?: string | null;
};

/** Status data of a call session */
export type RingCentralCallStatusInfo = {
	/** Status code of a call */
	code?: string | null;
	peerId?: RingCentralPeerInfo | null;
	/** Reason for call termination. For 'Disconnected' code only */
	reason?: string | null;
	/** Optional message */
	description?: string | null;
};

/** The type of call transport. 'PSTN' indicates that a call leg was initiated from the PSTN network provider; 'VoIP' - from an RC phone. */
export type RingCentralCallTransportEnum = string;

/** The type of call */
export type RingCentralCallTypeEnum = string;

export type RingCentralCalledNumberInfo = {
	/** Called phone number */
	phoneNumber?: string | null;
};

/** Returns the lists of blocked and allowed phone numbers */
export type RingCentralCallerBlockingSettings = {
	/** Call blocking options: either specific or all calls and faxes */
	mode?: string | null;
	/** Determines how to handle calls with no caller ID in `Specific` mode */
	noCallerId?: string | null;
	/** Blocking settings for pay phones */
	payPhones?: string | null;
	/** List of greetings played for blocked callers */
	greetings?: Array<RingCentralBlockedCallerGreetingInfo> | null;
};

/** Caller ID settings by device */
export type RingCentralCallerIdByDevice = {
	device?: RingCentralCallerIdDeviceInfo | null;
	callerId?: RingCentralCallerIdByDeviceInfo | null;
};

export type RingCentralCallerIdByDeviceInfo = {
	/** If 'PhoneNumber' value is specified, then a certain phone number is shown as a caller ID when using this telephony feature. If 'Blocked' value is specified, then a caller ID is hidden. The value 'CurrentLocation' can be specified for 'RingOut' feature only. The default is 'PhoneNumber' =… */
	type?: string | null;
	phoneInfo?: RingCentralCallerIdPhoneInfo | null;
};

/** Caller ID settings by feature */
export type RingCentralCallerIdByFeature = {
	feature?: string | null;
	callerId?: RingCentralCallerIdByFeatureInfo | null;
};

export type RingCentralCallerIdByFeatureInfo = {
	/** If 'PhoneNumber' value is specified, then a certain phone number is shown as a caller ID when using this telephony feature. If 'Blocked' value is specified, then a caller ID is hidden. The value 'CurrentLocation' can be specified for 'RingOut' feature only. The default is 'PhoneNumber' =… */
	type?: string | null;
	phoneInfo?: RingCentralCallerIdPhoneInfo | null;
};

export type RingCentralCallerIdDeviceInfo = {
	/** Internal identifier of a device */
	id?: string | null;
	/** Link to a device resource */
	uri?: string | null;
	/** Name of a device */
	name?: string | null;
};

export type RingCentralCallerIdPhoneInfo = {
	/** Internal identifier of a phone number */
	id?: string | null;
	/** Link to a phone number resource */
	uri?: string | null;
	/** Phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) (with '+' sign) format */
	phoneNumber?: string | null;
};

export type RingCentralCallersInfo = {
	/** Phone number of a caller */
	callerId?: string | null;
	/** Contact name of a caller */
	name?: string | null;
};

/** Data for calls with breakdown by action (HoldOff, HoldOn, ParkOn, ParkOff, BlindTransfer, WarmTransfer, DTMFTransfer) */
export type RingCentralCallsByActions = {
	valueType?: RingCentralValueType | null;
	values?: RingCentralCallsByActionsBreakdown | null;
};

/** Result breakdown by actions */
export type RingCentralCallsByActionsBreakdown = {
	/** Value for ParkOn action */
	parkOn?: number | null;
	/** Value for ParkOff action */
	parkOff?: number | null;
	/** Value for HoldOn action */
	holdOn?: number | null;
	/** Value for HoldOff action */
	holdOff?: number | null;
	/** Value for BlindTransfer action */
	blindTransfer?: number | null;
	/** Value for WarmTransfer action */
	warmTransfer?: number | null;
	/** Value for DTMFTransfer action */
	dtmfTransfer?: number | null;
};

/** Data for calls with breakdown by company hours (BusinessHours, AfterHours) */
export type RingCentralCallsByCompanyHours = {
	valueType?: RingCentralValueType | null;
	values?: RingCentralCallsByCompanyHoursBreakdown | null;
};

/** Result breakdown by company hours */
export type RingCentralCallsByCompanyHoursBreakdown = {
	/** Value for BusinessHours company hours */
	businessHours?: number | null;
	/** Value for AfterHours company hours */
	afterHours?: number | null;
};

/** Data for calls with breakdown by direction (Inbound, Outbound) */
export type RingCentralCallsByDirection = {
	valueType?: RingCentralValueType | null;
	values?: RingCentralCallsByDirectionBreakdown | null;
};

/** Result breakdown by direction */
export type RingCentralCallsByDirectionBreakdown = {
	/** Value for Inbound direction */
	inbound?: number | null;
	/** Value for Outbound direction */
	outbound?: number | null;
};

/** Data for calls with breakdown by origin (Internal, External) */
export type RingCentralCallsByOrigin = {
	valueType?: RingCentralValueType | null;
	values?: RingCentralCallsByOriginBreakdown | null;
};

/** Result breakdown by origin */
export type RingCentralCallsByOriginBreakdown = {
	/** Value for Internal origin */
	internal?: number | null;
	/** Value for External origin */
	external?: number | null;
};

/** Data for calls with breakdown by queue SLA (InSLA, OutSLA). This counter is only applicable to Queues grouping */
export type RingCentralCallsByQueueSla = {
	valueType?: RingCentralValueType | null;
	values?: RingCentralCallsByQueueSlaBreakdown | null;
};

/** Result breakdown by queue SLA */
export type RingCentralCallsByQueueSlaBreakdown = {
	/** Value for InSla queue SLA */
	inSla?: number | null;
	/** Value for OutSla queue SLA */
	outOfSla?: number | null;
};

/** Data for calls with breakdown by response (Answered, NotAnswered, Connected, NotConnected) */
export type RingCentralCallsByResponse = {
	valueType?: RingCentralValueType | null;
	values?: RingCentralCallsByResponseBreakdown | null;
};

/** Result breakdown by response */
export type RingCentralCallsByResponseBreakdown = {
	/** Value for Answered response */
	answered?: number | null;
	/** Value for NotAnswered response */
	notAnswered?: number | null;
	/** Value for Connected response */
	connected?: number | null;
	/** Value for NotConnected response */
	notConnected?: number | null;
};

/** Data for calls with breakdown by result (Completed, Abandoned, Voicemail, Unknown, Missed, Accepted) */
export type RingCentralCallsByResult = {
	valueType?: RingCentralValueType | null;
	values?: RingCentralCallsByResultBreakdown | null;
};

/** Result breakdown by call result */
export type RingCentralCallsByResultBreakdown = {
	/** Value for Completed result */
	completed?: number | null;
	/** Value for Abandoned result */
	abandoned?: number | null;
	/** Value for Voicemail result */
	voicemail?: number | null;
	/** Value for Missed result */
	missed?: number | null;
	/** Value for Accepted result */
	accepted?: number | null;
	/** Value for Unknown result */
	unknown?: number | null;
};

/** Data for calls with breakdown by segments (Ringing, LiveTalk, Hold, Park, Transfer, IvrPrompt, Voicemail, VmGreeting, Setup) */
export type RingCentralCallsBySegments = {
	valueType?: RingCentralValueType | null;
	values?: RingCentralCallsBySegmentsBreakdown | null;
};

/** Result breakdown by segments */
export type RingCentralCallsBySegmentsBreakdown = {
	/** Value for Ringing segment */
	ringing?: number | null;
	/** Value for LiveTalk segment */
	liveTalk?: number | null;
	/** Value for Hold segment */
	hold?: number | null;
	/** Value for Park segment */
	park?: number | null;
	/** Value for Transfer segment */
	transfer?: number | null;
	/** Value for IVRPrompt segment */
	ivrPrompt?: number | null;
	/** Value for Voicemail segment */
	voicemail?: number | null;
	/** Value for VMGreeting segment */
	vmGreeting?: number | null;
	/** Value for Setup segment */
	setup?: number | null;
};

/** Data for calls with breakdown by type (Direct, FromQueue, ParkRetrieval, Transferred, Outbound, Overflow) */
export type RingCentralCallsByType = {
	valueType?: RingCentralValueType | null;
	values?: RingCentralCallsByTypeBreakdown | null;
};

/** Result breakdown by type */
export type RingCentralCallsByTypeBreakdown = {
	/** Value for Direct type */
	direct?: number | null;
	/** Value for FromQueue type */
	fromQueue?: number | null;
	/** Value for ParkRetrieval type */
	parkRetrieval?: number | null;
	/** Value for Transferred type */
	transferred?: number | null;
	/** Value for Outbound type */
	outbound?: number | null;
	/** Value for Overflow type */
	overflow?: number | null;
};

/** Call volume data for the specified grouping */
export type RingCentralCallsCounters = {
	allCalls?: RingCentralAllCalls | null;
	callsByDirection?: RingCentralCallsByDirection | null;
	callsByOrigin?: RingCentralCallsByOrigin | null;
	callsByResponse?: RingCentralCallsByResponse | null;
	callsSegments?: RingCentralCallsBySegments | null;
	callsByResult?: RingCentralCallsByResult | null;
	callsActions?: RingCentralCallsByActions | null;
	callsByCompanyHours?: RingCentralCallsByCompanyHours | null;
	callsByQueueSla?: RingCentralCallsByQueueSla | null;
	callsByType?: RingCentralCallsByType | null;
	queueOpportunities?: RingCentralQueueOpportunities | null;
};

/** Call length data for the specified grouping */
export type RingCentralCallsTimers = {
	allCalls?: RingCentralAllCalls | null;
	callsByDirection?: RingCentralCallsByDirection | null;
	callsByOrigin?: RingCentralCallsByOrigin | null;
	callsByResponse?: RingCentralCallsByResponse | null;
	callsSegments?: RingCentralCallsBySegments | null;
	callsByResult?: RingCentralCallsByResult | null;
	callsByCompanyHours?: RingCentralCallsByCompanyHours | null;
	callsByQueueSla?: RingCentralCallsByQueueSla | null;
	callsByType?: RingCentralCallsByType | null;
};

/** Recording information, without the links that open the file (`url`, `mediaLink`) */
export type RingCentralCloudRecordingOutput = {
	/** Call id */
	id?: string | null;
	/** Short bridge id */
	shortId?: string | null;
	/** Start time ISO 8601 */
	startTime?: string | null;
	/** Meeting duration in seconds */
	duration?: number | null;
	/** Meeting name */
	displayName?: string | null;
	hostInfo?: RingCentralHost | null;
	/** Date after which recording will be deleted */
	expiresIn?: string | null;
};

/** Recordings page, without the recording links */
export type RingCentralCloudRecordingsOutput = {
	/** Recordings array */
	recordings?: Array<RingCentralCloudRecordingOutput> | null;
	paging?: RingCentralPaging | null;
};

export type RingCentralCommonEmergencyLocationAddressInfo =
	| RingCentralCommonEmergencyLocationAddressInfoDefault
	| RingCentralCommonEmergencyLocationAddressInfoAu
	| RingCentralCommonEmergencyLocationAddressInfoFr;

export type RingCentralCommonEmergencyLocationAddressInfoAu = {
	/** Country name */
	country?: string | null;
	/** Internal identifier of a country */
	countryId?: string | null;
	/** ISO code of a country */
	countryIsoCode?: string | null;
	/** Full name of a country */
	countryName?: string | null;
	/** State/Province name. Mandatory for the USA, the UK and Canada */
	state?: string | null;
	/** Internal identifier of a state */
	stateId?: string | null;
	/** ISO code of a state */
	stateIsoCode?: string | null;
	/** Full name of a state */
	stateName?: string | null;
	/** City name */
	city?: string | null;
	/** The name of the street (the field is utilized as 'streetName' field for AU addresses) */
	street?: string | null;
	/** Company name */
	companyName?: string | null;
	/** (Optional) Building name */
	buildingName?: string | null;
	/** Street type */
	streetType?: string | null;
	/** Building/street number */
	buildingNumber?: string | null;
	/** Second line address (apartment, suite, unit, building, floor, etc.) */
	street2?: string | null;
	/** Postal (Zip) code */
	zip?: string | null;
	/** Customer name */
	customerName?: string | null;
};

export type RingCentralCommonEmergencyLocationAddressInfoDefault = {
	/** Country name */
	country?: string | null;
	/** Internal identifier of a country */
	countryId?: string | null;
	/** ISO code of a country */
	countryIsoCode?: string | null;
	/** Full name of a country */
	countryName?: string | null;
	/** State/Province name. Mandatory for the USA, the UK and Canada */
	state?: string | null;
	/** Internal identifier of a state */
	stateId?: string | null;
	/** ISO code of a state */
	stateIsoCode?: string | null;
	/** Full name of a state */
	stateName?: string | null;
	/** City name */
	city?: string | null;
	/** First line address */
	street?: string | null;
	/** Second line address (apartment, suite, unit, building, floor, etc.) */
	street2?: string | null;
	/** Postal (Zip) code */
	zip?: string | null;
	/** Customer name */
	customerName?: string | null;
};

export type RingCentralCommonEmergencyLocationAddressInfoFr = {
	/** Country name */
	country?: string | null;
	/** Internal identifier of a country */
	countryId?: string | null;
	/** ISO code of a country */
	countryIsoCode?: string | null;
	/** Full name of a country */
	countryName?: string | null;
	/** State/Province name. Mandatory for the USA, the UK and Canada */
	state?: string | null;
	/** Internal identifier of a state */
	stateId?: string | null;
	/** ISO code of a state */
	stateIsoCode?: string | null;
	/** Full name of a state */
	stateName?: string | null;
	/** City name */
	city?: string | null;
	/** The name of the street (The field is utilized as 'streetName' field for FR addresses) */
	street?: string | null;
	/** Company name */
	companyName?: string | null;
	/** (Optional) Building name */
	buildingName?: string | null;
	/** Building/street number */
	buildingNumber?: string | null;
	/** Second line address (apartment, suite, unit, building, floor, etc.) */
	street2?: string | null;
	/** Postal (Zip) code */
	zip?: string | null;
	/** Customer name */
	customerName?: string | null;
};

/** Company emergency response location details */
export type RingCentralCommonEmergencyLocationResource = {
	/** Internal identifier of an emergency response location */
	id?: string | null;
	address?: RingCentralCommonEmergencyLocationAddressInfo | null;
	/** Emergency response location name */
	name?: string | null;
	site?: RingCentralShortSiteInfo | null;
	addressStatus?: RingCentralAddressStatus | null;
	usageStatus?: RingCentralUsageStatus | null;
	syncStatus?: RingCentralSyncStatus | null;
	addressType?: RingCentralEmergencyAddressType | null;
	visibility?: RingCentralVisibility | null;
	/** List of private location owners */
	owners?: Array<RingCentralLocationOwnerInfo> | null;
	/** Address format ID */
	addressFormatId?: string | null;
};

export type RingCentralCompanyAnsweringRuleCalledNumberInfoRequest = {
	/** Internal identifier of an account phone number */
	id?: string | null;
	/** Phone number of a callee */
	phoneNumber?: string | null;
};

export type RingCentralCompanyAnsweringRuleCallersInfoRequest = {
	/** Phone number of a caller */
	callerId?: string | null;
	/** Displayed name for a caller ID */
	name?: string | null;
};

export type RingCentralCompanyAnsweringRuleExtensionInfo = {
	/** Internal identifier of an extension */
	id?: string | null;
};

/** Extension to which the call is forwarded in 'Bypass' mode */
export type RingCentralCompanyAnsweringRuleExtensionInfoRequest = {
	/** Internal identifier of an extension */
	id?: string | null;
};

export type RingCentralCompanyAnsweringRuleInfo = {
	/** Internal identifier of an answering rule */
	id?: string | null;
	/** Canonical URI of an answering rule */
	uri?: string | null;
	/** Specifies if the rule is active or inactive */
	enabled?: boolean | null;
	/** Type of an answering rule */
	type?: string | null;
	/** Name of an answering rule specified by user. Max number of symbols is 30. The default value is 'My Rule N' where 'N' is the first free number */
	name?: string | null;
	/** Answering rule will be applied when calls are received from the specified caller(s) */
	callers?: Array<RingCentralCompanyAnsweringRuleCallersInfoRequest> | null;
	/** Answering rule will be applied when calling the specified number(s) */
	calledNumbers?: Array<RingCentralCompanyAnsweringRuleCalledNumberInfoRequest> | null;
	schedule?: RingCentralCompanyAnsweringRuleScheduleInfo | null;
	/** Specifies how incoming calls are forwarded. The default value is 'Operator' 'Operator' - play company greeting and forward to operator extension 'Disconnect' - play company greeting and disconnect 'Bypass' - bypass greeting to go to selected extension = ['Operator', 'Disconnect', 'Bypass'] */
	callHandlingAction?: string | null;
	extension?: RingCentralCompanyAnsweringRuleExtensionInfoRequest | null;
	/** Greetings applied for an answering rule; only predefined greetings can be applied, see Dictionary Greeting List */
	greetings?: Array<RingCentralGreetingInfo> | null;
};

export type RingCentralCompanyAnsweringRuleList = {
	/** Link to an answering rule resource */
	uri?: string | null;
	/** List of company answering rules */
	records?: Array<RingCentralListCompanyAnsweringRuleInfo> | null;
	paging?: RingCentralEnumeratedPagingModel | null;
	navigation?: RingCentralPageNavigationModel | null;
};

/** Schedule when an answering rule should be applied */
export type RingCentralCompanyAnsweringRuleScheduleInfo = {
	weeklyRanges?: RingCentralCompanyAnsweringRuleWeeklyScheduleInfoRequest | null;
	/** Specific data ranges. If specified, weeklyRanges cannot be specified */
	ranges?: Array<RingCentralRangesInfo> | null;
	/** Reference to Business Hours or After Hours schedule = ['BusinessHours', 'AfterHours'] */
	ref?: string | null;
};

export type RingCentralCompanyAnsweringRuleTimeIntervalRequest = {
	/** Time in format hh:mm */
	from?: string | null;
	/** Time in format hh:mm */
	to?: string | null;
};

/** Weekly schedule. If specified, ranges cannot be specified */
export type RingCentralCompanyAnsweringRuleWeeklyScheduleInfoRequest = {
	/** Time interval for a particular day */
	monday?: Array<RingCentralCompanyAnsweringRuleTimeIntervalRequest> | null;
	/** Time interval for a particular day */
	tuesday?: Array<RingCentralCompanyAnsweringRuleTimeIntervalRequest> | null;
	/** Time interval for a particular day */
	wednesday?: Array<RingCentralCompanyAnsweringRuleTimeIntervalRequest> | null;
	/** Time interval for a particular day */
	thursday?: Array<RingCentralCompanyAnsweringRuleTimeIntervalRequest> | null;
	/** Time interval for a particular day */
	friday?: Array<RingCentralCompanyAnsweringRuleTimeIntervalRequest> | null;
	/** Time interval for a particular day */
	saturday?: Array<RingCentralCompanyAnsweringRuleTimeIntervalRequest> | null;
	/** Time interval for a particular day */
	sunday?: Array<RingCentralCompanyAnsweringRuleTimeIntervalRequest> | null;
};

export type RingCentralCompanyBusinessHours = {
	/** Canonical URI of a business-hours resource */
	uri?: string | null;
	schedule?: RingCentralCompanyBusinessHoursScheduleInfo | null;
};

/** Schedule when an answering rule is applied */
export type RingCentralCompanyBusinessHoursScheduleInfo = {
	weeklyRanges?: RingCentralWeeklyScheduleInfo | null;
};

export type RingCentralCompanyPhoneNumberInfo = {
	/** Link to a company phone number resource */
	uri?: string | null;
	/** Internal identifier of a phone number */
	id?: number | null;
	country?: RingCentralCountryInfoBasicModel | null;
	extension?: RingCentralExtensionInfo | null;
	/** Custom user-defined name of a phone number, if any */
	label?: string | null;
	/** Location (City, State). Filled for local US numbers */
	location?: string | null;
	paymentType?: RingCentralPlatformPaymentType | null;
	/** Phone number */
	phoneNumber?: string | null;
	/** Status of a phone number. If the value is 'Normal', the phone number is ready to be used. If the value is 'Pending' it is an external number not yet ported to RingCentral. */
	status?: string | null;
	/** Phone number type */
	type?: string | null;
	/** Usage type of phone number. Usage type of phone number. Numbers of 'NumberPool' type are not returned in phone number list requests */
	usageType?: string | null;
	temporaryNumber?: RingCentralTemporaryNumberInfo | null;
	contactCenterProvider?: RingCentralContactCenterProvider | null;
	/** Vanity pattern for this number. Returned only when vanity search option is requested. Vanity pattern corresponds to request parameters `nxx` plus `line` or `numberPattern` */
	vanityPattern?: string | null;
	/** Specifies if a phone number is primary, i.e. displayed as 'main number' and called by default */
	primary?: boolean | null;
};

export type RingCentralContactAddressInfo = {
	/** Street address */
	street?: string | null;
	/** City name */
	city?: string | null;
	/** Country name */
	country?: string | null;
	/** State/province name */
	state?: string | null;
	/** Zip/Postal code */
	zip?: string | null;
};

export type RingCentralContactAddressInfoResource = {
	street?: string | null;
	city?: string | null;
	state?: string | null;
	zip?: string | null;
	country?: string | null;
};

/** User's business address. The default is Company (Auto-Receptionist) settings */
export type RingCentralContactBusinessAddressInfo = {
	/** Country name of a user's company */
	country?: string | null;
	/** State/province name of a user's company. Mandatory for the USA, UK and Canada */
	state?: string | null;
	/** City name of a user's company */
	city?: string | null;
	/** Street address of a user's company */
	street?: string | null;
	/** Zip code of a user's company */
	zip?: string | null;
};

/** CCRN (Contact Center Routing Number) provider. If not specified then the default value 'InContact/North America' is used, its ID is '1' */
export type RingCentralContactCenterProvider = {
	/** Internal identifier of the provider */
	id?: string | null;
	/** Provider's name */
	name?: string | null;
};

/** Detailed contact information */
export type RingCentralContactInfo = {
	/** User's first name (for extensions of `User` type only) */
	firstName?: string | null;
	/** For User extension type only. User's last name (for extensions of `User` type only) */
	lastName?: string | null;
	/** Extension name (for extensions of `User` type - concatenation of first and last name) */
	name?: string | null;
	/** User's company name */
	company?: string | null;
	/** User's job title */
	jobTitle?: string | null;
	/** User's contact email */
	email?: string | null;
	/** User's contact phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) (with '+' sign) format */
	businessPhone?: string | null;
	/** User's mobile (**non** Toll Free) phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) (with '+' sign) format */
	mobilePhone?: string | null;
	businessAddress?: RingCentralContactBusinessAddressInfo | null;
	/** Indicates that the contact email is enabled as a login name for this user. Please note that the email must be unique in this case. */
	emailAsLoginName?: boolean | null;
	pronouncedName?: RingCentralPronouncedNameInfo | null;
	/** User's department name */
	department?: string | null;
};

export type RingCentralContactList = {
	/** Link to the list of user personal contacts */
	uri?: string | null;
	/** List of personal contacts from the extension address book */
	records?: Array<RingCentralPersonalContactResource> | null;
	navigation?: RingCentralUserContactsNavigationInfo | null;
	paging?: RingCentralUserContactsPagingInfo | null;
	groups?: RingCentralUserContactsGroupsInfo | null;
};

export type RingCentralContactResource = {
	/** Contact extension identifier */
	id?: string | null;
	/** Contact type */
	type?: string | null;
	/** Contact status */
	status?: string | null;
	account?: RingCentralAccountResource | null;
	department?: string | null;
	email?: string | null;
	extensionNumber?: string | null;
	/** First name of a contact, for user extensions only */
	firstName?: string | null;
	/** Last name of a contact, for user extensions only */
	lastName?: string | null;
	/** Name of a contact, for non-user extensions */
	name?: string | null;
	jobTitle?: string | null;
	phoneNumbers?: Array<RingCentralPhoneNumberResource> | null;
	profileImage?: RingCentralAccountDirectoryProfileImageResource | null;
	site?: RingCentralBusinessSiteResource | null;
	hidden?: boolean | null;
	role?: RingCentralDirectoryRoleResource | null;
	callQueues?: Array<RingCentralCallQueueResource> | null;
	customFields?: Array<RingCentralCustomFieldResource> | null;
	groups?: Array<RingCentralGroupResource> | null;
	costCenter?: RingCentralCostCenterResource | null;
	integration?: RingCentralExternalIntegrationResource | null;
	subType?: RingCentralContactSubTypeEnum | null;
};

/** Extension subtype */
export type RingCentralContactSubTypeEnum = string;

export type RingCentralContentAttachment = {
	/** Type of the attachment, which is generally a MIME attachment type like "image/jpeg", etc. Security level in ED determines what type of attachment is allowed. Based on the security level the following attachment types are supported. "Strict" level allows safe extensions below: Content name and… */
	contentType?: string | null;
	/** Creation time of the attachment. */
	creationTime?: string | null;
	/** Embedded in a content. */
	embedded?: boolean | null;
	/** Filename of the attachment. */
	filename?: string | null;
	/** Identifier of the attachment. */
	id?: string | null;
	/** Privacy setting of the attachment. */
	public?: boolean | null;
	/** Size of the attachment. */
	size?: number | null;
	/** The time when the last modification was completed. */
	lastModifiedTime?: string | null;
	/** Uri of the attachment. */
	uri?: string | null;
};

/** An array containing the attachments that are attached to the content. */
export type RingCentralContentAttachments = Array<RingCentralContentAttachment>;

/** Identity identifier of the author of content. Not mandatory on creation, by default it uses the token's user first identity on channel. */
export type RingCentralContentAuthorIdentityId = string;

/** Auto submitted content: - won't reopen tasks or interventions - can be used to send automatic messages like asking an user to follow on twitter, sending a survey, etc, - doesn't get included in statistics */
export type RingCentralContentAutoSubmittedField = boolean;

/** The content's body. On creation this field is mandatory except for WhatsApp content using templates. The following are the max length restrictions for the different channels supported. Channel and max length * Apple Messages For Business (max length 10000) * Email (max length 262144) * RingCX… */
export type RingCentralContentBody = string;

/** Text and HTML formatted versions of the content body. */
export type RingCentralContentBodyFormatted = {
	html?: string | null;
	text?: string | null;
};

/** Values can be Text or Html. */
export type RingCentralContentBodyInputFormat = string;

/** Types of structured messages that can be used to reply to this type of message. */
export type RingCentralContentCapabilitiesSupported = Array<string>;

/** List of the category identifiers of the content. */
export type RingCentralContentCategoryIds = Array<string>;

/** Additional data of the content. The contextData hash keys are the custom fields keys. */
export type RingCentralContentContextData = Record<string, string>;

/** Created from of the content. */
export type RingCentralContentCreatedFrom = string;

/** RC user id of the creator */
export type RingCentralContentCreatorId = string;

/** External categories of the content. Present only if the content has foreignCategories. */
export type RingCentralContentForeignCategories = Array<string>;

/** Identifier of the content. */
export type RingCentralContentId = string;

/** The identity identifier of the content to which this content is a reply to. */
export type RingCentralContentInReplyToAuthorIdentityId = string;

/** The content identifier to which this content is a reply to. On creation, if omitted, a new discussion will be created. If the channel does not support to initiate discussion this parameter is mandatory. */
export type RingCentralContentInReplyToContentId = string;

/** The intervention identifier of the content. */
export type RingCentralContentInterventionId = string;

/** Language of the content. */
export type RingCentralContentLanguage = string;

export type RingCentralContentList = {
	records?: Array<RingCentralContentModel> | null;
	paging?: RingCentralNonEnumeratedPagingModel | null;
};

export type RingCentralContentModel = {
	attachments?: RingCentralContentAttachments | null;
	authorIdentityId?: RingCentralContentAuthorIdentityId | null;
	autoSubmitted?: RingCentralContentAutoSubmittedField | null;
	body?: RingCentralContentBody | null;
	bodyFormatted?: RingCentralContentBodyFormatted | null;
	bodyInputFormat?: RingCentralContentBodyInputFormat | null;
	categoryIds?: RingCentralContentCategoryIds | null;
	contextData?: RingCentralContentContextData | null;
	creationTime?: RingCentralSocMsgCreationTime | null;
	createdFrom?: RingCentralContentCreatedFrom | null;
	creatorId?: RingCentralContentCreatorId | null;
	foreignCategories?: RingCentralContentForeignCategories | null;
	id?: RingCentralContentId | null;
	inReplyToAuthorIdentityId?: RingCentralContentInReplyToAuthorIdentityId | null;
	inReplyToContentId?: RingCentralContentInReplyToContentId | null;
	interventionId?: RingCentralContentInterventionId | null;
	language?: RingCentralContentLanguage | null;
	public?: RingCentralContentPublic | null;
	published?: RingCentralContentPublished | null;
	rating?: RingCentralContentRating | null;
	remotelyDeleted?: RingCentralContentRemotelyDeleted | null;
	sourceId?: RingCentralContentSourceId | null;
	sourceType?: RingCentralContentSourceType | null;
	sourceUri?: RingCentralContentSourceUri | null;
	status?: RingCentralContentStatus | null;
	synchronizationStatus?: RingCentralContentSynchronizationStatus | null;
	synchronizationError?: RingCentralContentSynchronizationError | null;
	threadId?: RingCentralContentThreadId | null;
	title?: RingCentralContentTitle | null;
	type?: RingCentralContentType | null;
	lastModifiedTime?: RingCentralSocMsgLastModifiedTime | null;
	capabilitiesSupported?: RingCentralContentCapabilitiesSupported | null;
};

/** True if the content is publicly visible on the remote channel (default). Private content is NOT supported on every channel. */
export type RingCentralContentPublic = boolean;

/** True if the content is published on the remote channel. */
export type RingCentralContentPublished = boolean;

/** Rating of the content. Present only if the content supports rating and rating is filled. */
export type RingCentralContentRating = number;

/** True if the content has been deleted on the remote channel. */
export type RingCentralContentRemotelyDeleted = boolean;

/** Identifier of the channel. On creation if `inReplyToContentId` is specified, the channel will be determined from it. Otherwise, this parameter is mandatory. */
export type RingCentralContentSourceId = string;

/** Type of the channel. */
export type RingCentralContentSourceType = string;

/** External Uri of the content channel. */
export type RingCentralContentSourceUri = string;

/** Content status. */
export type RingCentralContentStatus = string;

/** Synchronization error details. */
export type RingCentralContentSynchronizationError = string;

/** Synchronization status. */
export type RingCentralContentSynchronizationStatus = string;

/** Content thread identifier of the content. */
export type RingCentralContentThreadId = string;

/** Applicable to Email channels only. The subject of the email. This field is mandatory when initiating a discussion. */
export type RingCentralContentTitle = string;

/** Type of the content. */
export type RingCentralContentType = string;

export type RingCentralContractedCountryListResponse = {
	/** List of countries with the country data */
	records?: Array<{
		/** Internal identifier of a country */
		id?: string | null;
		/** Official name of a country */
		name?: string | null;
	}> | null;
};

/** SMS and Pager only. Information about a conversation the message belongs to */
export type RingCentralConversationInfo = {
	/** Internal identifier of a conversation */
	id?: string | null;
	/** Deprecated. Link to a conversation resource */
	uri?: string | null;
};

export type RingCentralConversationalInsightsUnit = {
	name?: string | null;
	values?: Array<RingCentralConversationalInsightsUnitValues> | null;
};

export type RingCentralConversationalInsightsUnitValues = {
	confidence?: number | null;
	value?: string | null;
	start?: number | null;
	end?: number | null;
	/** Paragraph index of the long summary. */
	groupId?: string | null;
	speakerId?: string | null;
	assignee?: string | null;
	category?: string | null;
	text?: string | null;
	question?: string | null;
	answer?: string | null;
};

/** Cost center information. Applicable if Cost Center feature is enabled. The default is `root` cost center value */
export type RingCentralCostCenterInfo = {
	/** Internal identifier of a cost center */
	id?: string | null;
	/** Name of a cost center */
	name?: string | null;
};

export type RingCentralCostCenterResource = {
	id?: string | null;
	code?: string | null;
	name?: string | null;
};

export type RingCentralCountryInfoBasicModel =
	RingCentralCountryInfoMinimalModel & {
		/** The official name of a country */
		name?: string | null;
	};

export type RingCentralCountryInfoDictionaryModel =
	RingCentralCountryInfoShortModel & {
		/** Emergency calling feature availability/emergency address requirement indicator */
		emergencyCalling?: boolean | null;
		/** Country code according to the ISO standard, see [ISO 3166](https://www.iso.org/iso-3166-country-codes.html) */
		isoCode?: string | null;
		/** The official name of a country */
		name?: string | null;
		/** Indicates that phone numbers are available for this country */
		numberSelling?: boolean | null;
		/** Indicates that login with the phone number of this country is allowed */
		loginAllowed?: boolean | null;
		/** Indicates that signup/billing is allowed for this country */
		signupAllowed?: boolean | null;
		/** Indicates that free phone line for softphone is available for this country */
		freeSoftphoneLine?: boolean | null;
		/** Indicates that the local dialing is supported in this country and default area code can be set */
		localDialing?: boolean | null;
	};

export type RingCentralCountryInfoMinimalModel = {
	/** Internal identifier of a country */
	id?: string | null;
	/** Canonical URI of a country resource */
	uri?: string | null;
};

export type RingCentralCountryInfoShortModel =
	RingCentralCountryInfoBasicModel & {
		/** A ISO country code value complying with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. */
		isoCode?: string | null;
		/** Country calling code defined by [ITU-T](http://en.wikipedia.org/wiki/ITU-T) recommendations [E.123](http://en.wikipedia.org/wiki/E.123) and [E.164](http://en.wikipedia.org/wiki/E.164), see [Calling Codes](http://en.wikipedia.org/wiki/List_of_country_calling_codes) */
		callingCode?: string | null;
	};

export type RingCentralCountryListDictionaryModel = {
	/** Link to the list of countries supported */
	uri?: string | null;
	/** List of countries with the country data */
	records?: Array<RingCentralCountryInfoDictionaryModel> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralCreateAnsweringRuleForwardingNumberInfo = {
	/** Internal identifier of a forwarding number */
	id?: string | null;
	/** Canonical URI of a forwarding/call flip phone number */
	uri?: string | null;
	/** Forwarding/Call flip phone number */
	phoneNumber?: string | null;
	/** Forwarding/Call flip number title */
	label?: string | null;
	/** Type of forwarding number */
	type?: string | null;
};

/** Forwarding device information. Applicable for 'PhoneLine' type only. Cannot be specified together with 'phoneNumber' parameter */
export type RingCentralCreateForwardingNumberDeviceInfo = {
	/** Internal identifier of the other extension device */
	id?: string | null;
};

/** Information on a task for multiple switches creation */
export type RingCentralCreateMultipleSwitchesResponse = {
	task?: Array<RingCentralBulkTaskInfo> | null;
};

export type RingCentralCreateMultipleWirelessPointsResponse = {
	task?: RingCentralBulkTaskInfo | null;
};

export type RingCentralCreateSipRegistrationResponse = {
	device?: RingCentralSipRegistrationDeviceInfo | null;
	/** SIP settings for device */
	sipInfo?: Array<RingCentralSipInfoResponse> | null;
	/** SIP PSTN settings for device */
	sipInfoPstn?: Array<RingCentralSipInfoResponse> | null;
	sipFlags?: RingCentralSipFlagsResponse | null;
	sipErrorCodes?: Array<string> | null;
	/** Suggested interval in seconds to periodically call SIP-provision API and update the local cache */
	pollingInterval?: number | null;
};

/** Task creator information */
export type RingCentralCreatorInfo = {
	/** Internal identifier of a user */
	id?: string | null;
	/** First name of a user */
	firstName?: string | null;
	/** Last name of a user */
	lastName?: string | null;
};

/** Currency information */
export type RingCentralCurrencyInfo = {
	/** Internal identifier of a currency */
	id?: number | null;
	/** Official code of a currency */
	code?: string | null;
	/** Official name of a currency */
	name?: string | null;
	/** Graphic symbol of a currency */
	symbol?: string | null;
	/** Minor graphic symbol of a currency */
	minorSymbol?: string | null;
};

export type RingCentralCurrencyResource = {
	id?: string | null;
	code?: string | null;
	name?: string | null;
	symbol?: string | null;
	minorSymbol?: string | null;
};

export type RingCentralCustomAnsweringRuleInfo = {
	/** Canonical URI to an answering rule resource */
	uri?: string | null;
	/** Internal identifier of an answering rule */
	id?: string | null;
	/** Type of an answering rule */
	type?: string | null;
	/** Name of an answering rule specified by user */
	name?: string | null;
	/** Specifies if an answering rule is active or inactive */
	enabled?: boolean | null;
	schedule?: RingCentralScheduleInfo | null;
	/** Answering rules are applied when calling to selected number(s) */
	calledNumbers?: Array<RingCentralCalledNumberInfo> | null;
	/** Answering rules are applied when calls are received from specified caller(s) */
	callers?: Array<RingCentralCallersInfo> | null;
	/** Specifies how incoming calls are forwarded */
	callHandlingAction?: string | null;
	forwarding?: RingCentralForwardingInfo | null;
	unconditionalForwarding?: RingCentralUnconditionalForwardingInfo | null;
	queue?: RingCentralQueueInfo | null;
	transfer?: RingCentralTransferredExtensionInfo | null;
	voicemail?: RingCentralVoicemailInfo | null;
	/** Greetings applied for an answering rule; only predefined greetings can be applied, see Dictionary Greeting List */
	greetings?: Array<RingCentralGreetingInfo> | null;
	/** Call screening status. 'Off' - no call screening; 'NoCallerId' - if caller ID is missing, then callers are asked to say their name before connecting; 'UnknownCallerId' - if caller ID is not in contact list, then callers are asked to say their name before connecting; 'Always' - the callers are… */
	screening?: string | null;
	sharedLines?: RingCentralSharedLinesInfo | null;
};

export type RingCentralCustomCompanyGreetingInfo = {
	/** Link to an extension custom greeting */
	uri?: string | null;
	/** Internal identifier of an answering rule */
	id?: string | null;
	/** Type of company greeting */
	type?: string | null;
	/** Content media type */
	contentType?: string | null;
	/** Link to a greeting content (audio file) */
	contentUri?: string | null;
	answeringRule?: RingCentralCustomGreetingAnsweringRuleInfo | null;
	language?: RingCentralCustomCompanyGreetingLanguageInfo | null;
};

/** Information on a greeting language. Supported for types 'StopRecording', 'StartRecording', 'AutomaticRecording' */
export type RingCentralCustomCompanyGreetingLanguageInfo = {
	/** Internal identifier of a greeting language */
	id?: string | null;
	/** Link to a greeting language */
	uri?: string | null;
	/** Name of a greeting language */
	name?: string | null;
	/** Locale code of a greeting language */
	localeCode?: string | null;
};

export type RingCentralCustomFieldInfo = {
	/** Internal identifier of a custom field */
	id?: string | null;
	/** Custom field value */
	value?: string | null;
	displayName?: string | null;
};

export type RingCentralCustomFieldList = {
	records?: Array<RingCentralCustomFieldModel> | null;
};

export type RingCentralCustomFieldModel = {
	/** Custom field identifier */
	id?: string | null;
	/** Object category to attach custom fields */
	category?: string | null;
	/** Custom field display name */
	displayName?: string | null;
};

export type RingCentralCustomFieldResource = {
	id?: string | null;
	name?: string | null;
	value?: string | null;
};

/** Information on an answering rule that the greeting is applied to */
export type RingCentralCustomGreetingAnsweringRuleInfo = {
	/** Canonical URI of an answering rule */
	uri?: string | null;
	/** Internal identifier of an answering rule */
	id?: string | null;
};

export type RingCentralCustomGreetingInfoRequest = {
	/** Internal identifier of a custom user greeting */
	id?: string | null;
};

export type RingCentralCustomUserGreetingInfo = {
	/** Link to a custom user greeting */
	uri?: string | null;
	/** Internal identifier of a custom user greeting */
	id?: string | null;
	/** Type of custom user greeting */
	type?: string | null;
	/** Content media type */
	contentType?: string | null;
	/** Link to a greeting content (audio file) */
	contentUri?: string | null;
	answeringRule?: RingCentralCustomGreetingAnsweringRuleInfo | null;
};

export type RingCentralDataExportTask = {
	/** Canonical URI of a task */
	uri?: string | null;
	/** Internal identifier of a task */
	id?: string | null;
	/** Task creation timestamp */
	creationTime?: string | null;
	/** Task last modification timestamp */
	lastModifiedTime?: string | null;
	/** Task status */
	status?: string | null;
	creator?: RingCentralCreatorInfo | null;
	specific?: RingCentralSpecificInfo | null;
	/** Data collection archives. Returned by task ID */
	datasets?: Array<RingCentralExportTaskResultInfo> | null;
};

/** List of users whose data is collected. The following data will be exported: posts, tasks, events, etc. posted by the user(s); posts addressing the user(s) via direct and @Mentions; tasks assigned to the listed user(s). The list of 10 users per request is supported. */
export type RingCentralDataExportTaskContactInfo = {
	/** Internal identifier of a contact */
	id?: string | null;
	/** Email address of a contact */
	email?: string | null;
};

export type RingCentralDataExportTaskList = {
	tasks?: Array<RingCentralDataExportTask> | null;
	navigation?: RingCentralGlipDataExportNavigationInfo | null;
	paging?: RingCentralGlipDataExportPagingInfo | null;
};

export type RingCentralDefaultUserRole = {
	/** Link to a default role resource */
	uri?: string | null;
	/** Internal identifier of a default role */
	id?: string | null;
	/** Custom name of a default role */
	displayName?: string | null;
};

export type RingCentralDelegate = {
	/** Delegate id (equal as extension id of delegate) */
	id?: string | null;
	/** Delegate name */
	name?: string | null;
	/** Delegate account id */
	accountId?: string | null;
	/** Delegate extension id */
	extensionId?: string | null;
};

/** Call delegation type */
export type RingCentralDelegationTypeEnum = string;

export type RingCentralDelegatorsListResult = {
	items?: Array<RingCentralDelegate> | null;
};

export type RingCentralDeleteDeviceFromInventoryResponse = {
	records?: Array<{
		/** Specifies if a device is successfully deleted */
		bulkItemSuccessful?: boolean | null;
		/** Internal identifier of a device */
		deviceId?: string | null;
		/** The list of errors occurred during processing of particular item of bulk operation. Returned only if `bulkItemSuccessful` is false */
		bulkItemErrors?: Array<RingCentralApiError> | null;
	}> | null;
};

export type RingCentralDeletePhoneNumbersResponse = {
	records?: Array<RingCentralDeletePhoneNumbersResponseItem> | null;
};

export type RingCentralDeletePhoneNumbersResponseItem =
	RingCentralBulkItemResultModel & {
		id?: RingCentralPhoneNumberId | null;
		phoneNumber?: RingCentralPhoneNumberE164 | null;
	};

/** Please note that the `Department` extension type corresponds to 'Call Queue' extensions in modern RingCentral product terminology */
export type RingCentralDepartmentInfo = {
	/** Internal identifier of a department extension */
	id?: string | null;
	/** Canonical URI of an extension resource */
	uri?: string | null;
	/** Short number of a department extension */
	extensionNumber?: string | null;
};

export type RingCentralDetailedCallInfo = {
	callId?: string | null;
	toTag?: string | null;
	fromTag?: string | null;
	remoteUri?: string | null;
	localUri?: string | null;
	rcSessionId?: string | null;
};

export type RingCentralDeviceAddonInfo = {
	id?: string | null;
	name?: string | null;
	count?: number | null;
};

/** Device emergency settings */
export type RingCentralDeviceEmergencyInfo = {
	address?: RingCentralCommonEmergencyLocationAddressInfoDefault | null;
	location?: RingCentralDeviceEmergencyLocationInfo | null;
	/** Specifies if emergency address is out of country */
	outOfCountry?: boolean | null;
	/** Emergency address status */
	addressStatus?: string | null;
	/** Visibility of an emergency response location. If `Private` is set, then location is visible only for the restricted number of users, specified in `owners` array */
	visibility?: string | null;
	/** Resulting status of the emergency address synchronization. Returned if `syncEmergencyAddress` parameter is set to `true` */
	syncStatus?: string | null;
	/** Ability to register new emergency address for a phone line using devices sharing this line or only main device (line owner) */
	addressEditableStatus?: string | null;
};

/** Company emergency response location details */
export type RingCentralDeviceEmergencyLocationInfo = {
	/** Internal identifier of the emergency response location */
	id?: string | null;
	/** Location name */
	name?: string | null;
	/** Address format ID */
	addressFormatId?: string | null;
};

/** Address for emergency cases. The same emergency address is assigned to all the numbers of one device */
export type RingCentralDeviceEmergencyServiceAddressResourceAu = {
	street?: string | null;
	street2?: string | null;
	city?: string | null;
	zip?: string | null;
	customerName?: string | null;
	/** State/province name */
	state?: string | null;
	/** Internal identifier of a state */
	stateId?: string | null;
	/** ISO code of a state */
	stateIsoCode?: string | null;
	/** Full name of a state */
	stateName?: string | null;
	/** Internal identifier of a country */
	countryId?: string | null;
	/** ISO code of a country */
	countryIsoCode?: string | null;
	/** Country name */
	country?: string | null;
	/** Full name of a country */
	countryName?: string | null;
	/** Specifies if emergency address is out of country */
	outOfCountry?: boolean | null;
	/** (Optional) Building name */
	buildingName?: string | null;
	/** Street type */
	streetType?: string | null;
	/** Building/street number */
	buildingNumber?: string | null;
};

/** Address for emergency cases. The same emergency address is assigned to all the numbers of one device */
export type RingCentralDeviceEmergencyServiceAddressResourceDefault = {
	street?: string | null;
	street2?: string | null;
	city?: string | null;
	zip?: string | null;
	customerName?: string | null;
	/** State/province name */
	state?: string | null;
	/** Internal identifier of a state */
	stateId?: string | null;
	/** ISO code of a state */
	stateIsoCode?: string | null;
	/** Full name of a state */
	stateName?: string | null;
	/** Internal identifier of a country */
	countryId?: string | null;
	/** ISO code of a country */
	countryIsoCode?: string | null;
	/** Country name */
	country?: string | null;
	/** Full name of a country */
	countryName?: string | null;
	/** Specifies if emergency address is out of country */
	outOfCountry?: boolean | null;
};

/** Address for emergency cases. The same emergency address is assigned to all the numbers of one device */
export type RingCentralDeviceEmergencyServiceAddressResourceFr = {
	street?: string | null;
	street2?: string | null;
	city?: string | null;
	zip?: string | null;
	customerName?: string | null;
	/** State/province name */
	state?: string | null;
	/** Internal identifier of a state */
	stateId?: string | null;
	/** ISO code of a state */
	stateIsoCode?: string | null;
	/** Full name of a state */
	stateName?: string | null;
	/** Internal identifier of a country */
	countryId?: string | null;
	/** ISO code of a country */
	countryIsoCode?: string | null;
	/** Country name */
	country?: string | null;
	/** Full name of a country */
	countryName?: string | null;
	/** Specifies if emergency address is out of country */
	outOfCountry?: boolean | null;
	/** (Optional) Building name */
	buildingName?: string | null;
	/** Building/street number */
	buildingNumber?: string | null;
};

export type RingCentralDeviceExtensionInfo = {
	/** Internal identifier of an extension */
	id?: number | null;
	/** Canonical URL of an extension resource */
	uri?: string | null;
	/** Short extension number */
	extensionNumber?: string | null;
};

/** Device feature */
export type RingCentralDeviceFeatureEnum = string;

/** HardPhone model information */
export type RingCentralDeviceModelInfo = {
	/** Addon identifier. For HardPhones of certain types, which are compatible with this add-on identifier */
	id?: string | null;
	/** Device name */
	name?: string | null;
	/** Add-ons description */
	addons?: Array<RingCentralDeviceAddonInfo> | null;
	/** Device feature or multiple features supported */
	features?: Array<string> | null;
};

export type RingCentralDevicePhoneLinesEmergencyAddressInfo = {
	/** Indicates that emergency address is required */
	required?: boolean | null;
	/** Indicates that only local emergency address can be specified */
	localOnly?: boolean | null;
};

export type RingCentralDevicePhoneLinesInfo = {
	/** Internal identifier of a phone line */
	id?: string | null;
	/** Type of phone line */
	lineType?: string | null;
	emergencyAddress?: RingCentralDevicePhoneLinesEmergencyAddressInfo | null;
	phoneInfo?: RingCentralDevicePhoneNumberInfo | null;
};

/** Brief information on a phone number country */
export type RingCentralDevicePhoneNumberCountryInfo = {
	/** Internal identifier of a home country */
	id?: string | null;
	/** Canonical URI of a home country */
	uri?: string | null;
	/** Official name of a home country */
	name?: string | null;
};

/** Phone number information */
export type RingCentralDevicePhoneNumberInfo = {
	/** Internal identifier of a phone number */
	id?: number | null;
	country?: RingCentralDevicePhoneNumberCountryInfo | null;
	/** Payment type. 'External' is returned for forwarded numbers which are not terminated in the RingCentral phone system = ['External', 'TollFree', 'Local'] */
	paymentType?: string | null;
	/** Phone number */
	phoneNumber?: string | null;
	usageType?: string | null;
	/** Type of phone number */
	type?: string | null;
};

/** Information on the extension, to which the phone number is assigned. Returned only for the request of Account phone number list */
export type RingCentralDeviceProvisioningExtensionInfo = {
	/** Internal identifier of an extension */
	id?: string | null;
	/** Canonical URI of an extension */
	uri?: string | null;
	/** Number of extension */
	extensionNumber?: string | null;
	/** For Partner Applications Internal identifier of an extension created by partner. The RingCentral supports the mapping of accounts and stores the corresponding account ID/extension ID for each partner ID of a client application. In request URIs partner IDs are accepted instead of regular… */
	partnerId?: string | null;
};

export type RingCentralDeviceResource = {
	/** Internal identifier of a device */
	id?: string | null;
	/** Canonical URI of a device */
	uri?: string | null;
	/** Device identification number (SKU, Stock Keeping Unit) in the format TP-ID [-AT-AC], where TP is device type (HP for RC desk phones, DV for all other devices including soft phones); ID - device model ID; AT - add-on type ID; AC - add-on count (if any). For example 'HP-56-2-2' */
	sku?: string | null;
	/** Device type */
	type?: string | null;
	/** Device name. Mandatory if ordering SoftPhone or OtherPhone. Optional for HardPhone. If not specified for HardPhone, then a device model is used as a device name */
	name?: string | null;
	/** Serial number for HardPhone (is returned only when the phone is shipped and provisioned); endpoint ID for SoftPhone and mobile applications */
	serial?: string | null;
	/** Device status */
	status?: string | null;
	/** Computer name (for devices of `SoftPhone` type only) */
	computerName?: string | null;
	model?: RingCentralModelInfo | null;
	extension?: RingCentralExtensionInfoIntId | null;
	emergency?: RingCentralDeviceEmergencyInfo | null;
	emergencyServiceAddress?: RingCentralEmergencyServiceAddressResource | null;
	/** Phone lines information */
	phoneLines?: Array<RingCentralPhoneLinesInfo> | null;
	shipping?: RingCentralShippingInfo | null;
	/** Box billing identifier of a device. Applicable only for devices of `HardPhone` type. It is an alternative way to identify the device to be ordered. Either `model` structure, or `boxBillingId` must be specified */
	boxBillingId?: number | null;
	/** Supported only for devices assigned to Limited extensions. If true, enables users to log in to this phone as a common phone. */
	useAsCommonPhone?: boolean | null;
	/** This flag indicates whether this device is used for hot desking or not */
	hotDeskDevice?: boolean | null;
	/** Network location status. `true` if the device is located in the configured corporate network (On-Net); `false` for Off-Net location. Parameter is not returned if `EmergencyAddressAutoUpdate` feature is not enabled for the account/user, or if device network location is not determined */
	inCompanyNet?: boolean | null;
	site?: RingCentralDeviceSiteInfo | null;
	/** Date/time of receiving last location report in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format including timezone, for example *2016-03-10T18:07:52.534Z */
	lastLocationReportTime?: string | null;
	linePooling?: RingCentralLinePoolingEnum | null;
	billingStatement?: RingCentralBillingStatementInfo | null;
};

/** Site data */
export type RingCentralDeviceSiteInfo = {
	/** Internal identifier of a site */
	id?: string | null;
	/** Name of a site */
	name?: string | null;
};

export type RingCentralDiarizeApiResponse = {
	status?: string | null;
	response?: (RingCentralDiarizedObject | RingCentralCaiErrorResponse) | null;
};

export type RingCentralDiarizeSegment = {
	speakerId?: string | null;
	start?: number | null;
	end?: number | null;
	confidence?: number | null;
};

export type RingCentralDiarizedObject = {
	speakerCount?: number | null;
	utterances?: Array<RingCentralDiarizeSegment> | null;
};

export type RingCentralDictionaryGreetingInfo = {
	/** Internal identifier of a greeting */
	id?: string | null;
	/** Link to a greeting */
	uri?: string | null;
	/** Name of a greeting */
	name?: string | null;
	/** Usage type of greeting, specifying if the greeting is applied for user extension or department (call queue) extension. */
	usageType?: string | null;
	/** Text of a greeting, if any */
	text?: string | null;
	/** Link to a greeting content (audio file), if any */
	contentUri?: string | null;
	type?: RingCentralGreetingTypeEnum | null;
	/** Category of a greeting, specifying data form. The category value 'None' specifies that greetings of a certain type ('Introductory', 'ConnectingAudio', etc.) are switched off for an extension = ['Music', 'Message', 'RingTones', 'None'] */
	category?: string | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralDictionaryGreetingList = {
	/** Canonical URI of greetings list resource */
	uri?: string | null;
	/** List of greetings */
	records?: Array<RingCentralDictionaryGreetingInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralDirectoryResource = {
	paging?: RingCentralEnumeratedPagingModel | null;
	records?: Array<RingCentralContactResource> | null;
};

export type RingCentralDirectoryRoleResource = {
	id?: string | null;
	name?: string | null;
	domain?: string | null;
	displayName?: string | null;
};

export type RingCentralDisabledFilterInfo = {
	/** Event filter that is disabled for the user */
	filter?: string | null;
	/** Reason why the filter is disabled for the user */
	reason?: string | null;
	/** Error message */
	message?: string | null;
};

/** Emergency response location information */
export type RingCentralERLLocationInfo = {
	/** Internal identifier of an emergency response location */
	id?: string | null;
	/** Emergency response location name */
	name?: string | null;
	/** Address format ID */
	addressFormatId?: string | null;
};

export type RingCentralEmailRecipientInfo = {
	/** Internal identifier of an extension */
	extensionId?: string | null;
	/** User full name */
	fullName?: string | null;
	/** User extension number */
	extensionNumber?: string | null;
	/** Current state of an extension */
	status?: string | null;
	/** List of user email addresses from extension notification settings. By default, main email address from contact information is returned */
	emailAddresses?: Array<string> | null;
	/** Call queue manager permission */
	permission?: string | null;
};

export type RingCentralEmergencyAddress = {
	/** If set to `true` then specifying emergency address is required */
	required?: boolean | null;
	/** If set to `true` then only local emergency address can be specified */
	localOnly?: boolean | null;
	/** This status is associated with a phone line provision state */
	lineProvisioningStatus?: string | null;
};

export type RingCentralEmergencyAddressAutoUpdateSiteInfo = {
	/** Internal identifier of a site */
	id?: string | null;
	/** Name pf a site */
	name?: string | null;
};

export type RingCentralEmergencyAddressInfo =
	RingCentralCommonEmergencyLocationAddressInfo & {
		/** Resulting status of emergency address synchronization. Returned for 'Get Device Info' request if `syncEmergencyAddress` parameter is set to `true` */
		syncStatus?: string | null;
	};

export type RingCentralEmergencyAddressType = string;

/** Emergency response location information */
export type RingCentralEmergencyLocationInfo = {
	/** Internal identifier of an emergency response location */
	id?: string | null;
	/** Emergency response location name */
	name?: string | null;
	/** Address format ID */
	addressFormatId?: string | null;
};

export type RingCentralEmergencyLocationResponseResource =
	RingCentralCommonEmergencyLocationResource & {
		/** If 'true' address validation for non-us addresses is skipped */
		trusted?: boolean | null;
	};

export type RingCentralEmergencyLocationsPaging = {
	page?: number | null;
	totalPages?: number | null;
	perPage?: number | null;
	totalElements?: number | null;
	pageStart?: number | null;
	pageEnd?: number | null;
};

export type RingCentralEmergencyLocationsResource = {
	records?: Array<RingCentralCommonEmergencyLocationResource> | null;
	paging?: RingCentralEmergencyLocationsPaging | null;
};

/** Address for emergency cases. The same emergency address is assigned to all the numbers of one device */
export type RingCentralEmergencyServiceAddressResource = {
	street?: string | null;
	street2?: string | null;
	city?: string | null;
	zip?: string | null;
	customerName?: string | null;
	/** State/province name */
	state?: string | null;
	/** Internal identifier of a state */
	stateId?: string | null;
	/** ISO code of a state */
	stateIsoCode?: string | null;
	/** Full name of a state */
	stateName?: string | null;
	/** Internal identifier of a country */
	countryId?: string | null;
	/** ISO code of a country */
	countryIsoCode?: string | null;
	/** Country name */
	country?: string | null;
	/** Full name of a country */
	countryName?: string | null;
	/** Specifies if emergency address is out of country */
	outOfCountry?: boolean | null;
	/** Resulting status of emergency address synchronization. Returned if `syncEmergencyAddress` parameter is set to `true` */
	syncStatus?: string | null;
	/** Name of an additional contact person. Should be specified for countries except the US, Canada, the UK and Australia. */
	additionalCustomerName?: string | null;
	/** Email of a primary contact person (receiver). Should be specified for countries except the US, Canada, the UK and Australia. */
	customerEmail?: string | null;
	/** Email of an additional contact person. Should be specified for countries except the US, Canada, the UK and Australia. */
	additionalCustomerEmail?: string | null;
	/** Phone number of a primary contact person (receiver). Should be specified for countries except the US, Canada, the UK and Australia */
	customerPhone?: string | null;
	/** Phone number of an additional contact person. Should be specified for countries except the US, Canada, the UK & Australia. */
	additionalCustomerPhone?: string | null;
	/** Status of digital line provisioning */
	lineProvisioningStatus?: string | null;
	/** Internal identifier of a tax */
	taxId?: string | null;
};

export type RingCentralEmotionApiResponse = {
	status?: string | null;
	response?: (RingCentralEmotionObject | RingCentralCaiErrorResponse) | null;
};

export type RingCentralEmotionObject = Array<RingCentralEmotionSegment>;

export type RingCentralEmotionSegment = {
	start?: number | null;
	end?: number | null;
	emotion?: string | null;
	confidence?: number | null;
};

export type RingCentralEnrollmentStatus = {
	/** Quality of the enrollment. */
	enrollmentQuality?: string | null;
	/** Status of the enrollment. */
	enrollmentComplete?: boolean | null;
	speakerId?: string | null;
	/** Total speech duration of the enrollment in seconds. */
	totalEnrollDuration?: number | null;
	/** Total duration of the enrollment in seconds. */
	totalSpeechDuration?: number | null;
};

export type RingCentralEnumeratedPagingModel = {
	/** Current page size, describes how many items are in each page. Matches "perPage" parameter from the request. */
	perPage?: number | null;
	/** The current page number. 1-indexed, so the first page is 1 by default. May be omitted if result is empty (because non-existent page was specified or perPage=0 was requested) */
	page?: number | null;
	/** The zero-based number of the first element on the current page. Omitted if the page is omitted or result is empty */
	pageStart?: number | null;
	/** The zero-based index of the last element on the current page. Omitted if the page is omitted or result is empty */
	pageEnd?: number | null;
	/** The total number of pages in a dataset. May be omitted for some resources due to performance reasons */
	totalPages?: number | null;
	/** The total number of elements in a dataset. May be omitted for some resource due to performance reasons */
	totalElements?: number | null;
};

export type RingCentralErrorEntity = {
	/** Error code */
	errorCode?: string | null;
	/** Error message */
	message?: string | null;
	/** Name of invalid parameter */
	parameterName?: string | null;
	/** Value of invalid parameter */
	parameterValue?: string | null;
};

export type RingCentralEventRecurrenceInfo = {
	/** Event recurrence settings. For non-periodic events the value is `None`. Must be greater or equal to event duration: 1- Day/Weekday; 7 - Week; 28 - Month; 365 - Year */
	schedule?: string | null;
	/** Condition of ending an event */
	endingCondition?: string | null;
	/** Count of event iterations. For periodic events only. Value range is 1 - 10. Must be specified if `endingCondition` is `Count` */
	endingAfter?: number | null;
	/** Iterations ending datetime for periodic events in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format */
	endingOn?: string | null;
};

/** Controls whether participants can start and pause recording */
export type RingCentralEveryoneCanControl = {
	/** Controls whether preference is enabled */
	enabled?: boolean | null;
	/** Describes whether preference is locked on Service Web */
	locked?: boolean | null;
};

export type RingCentralEveryoneTeamInfo = {
	/** Internal identifier of a chat */
	id?: string | null;
	/** Type of chat */
	type?: string | null;
	/** Chat name */
	name?: string | null;
	/** Chat description */
	description?: string | null;
	/** Chat creation datetime in ISO 8601 format */
	creationTime?: string | null;
	/** Chat last change datetime in ISO 8601 format */
	lastModifiedTime?: string | null;
};

export type RingCentralExportTaskResultInfo = {
	/** Internal identifier of a dataset */
	id?: string | null;
	/** Link for downloading a dataset */
	uri?: string | null;
	/** Size of ta dataset in bytes */
	size?: number | null;
};

/** Information on a task for updating multiple extensions */
export type RingCentralExtensionBulkUpdateTaskResource = {
	/** Link to a task resource */
	uri?: string | null;
	/** Internal identifier of a task */
	id?: string | null;
	/** Task status */
	status?: string | null;
	/** Task creation date/time */
	creationTime?: string | null;
	/** Task latest update date/time */
	lastModifiedTime?: string | null;
	result?: RingCentralExtensionBulkUpdateTaskResult | null;
};

/** Result record on multiple extension update task */
export type RingCentralExtensionBulkUpdateTaskResult = {
	affectedItems?: Array<RingCentralExtensionUpdateShortResult> | null;
	errors?: Array<RingCentralErrorEntity> | null;
};

export type RingCentralExtensionCallQueuePresence = {
	callQueue?: RingCentralPresenceCallQueueInfo | null;
	/** Call queue agent availability for calls of this queue */
	acceptCalls?: boolean | null;
};

export type RingCentralExtensionCallQueuePresenceList = {
	records?: Array<RingCentralExtensionCallQueuePresence> | null;
};

export type RingCentralExtensionCallerIdInfo = {
	/** Canonical URL of a caller ID resource */
	uri?: string | null;
	byDevice?: Array<RingCentralCallerIdByDevice> | null;
	byFeature?: Array<RingCentralCallerIdByFeature> | null;
	/** If `true`, then user first name and last name will be used as caller ID when making outbound calls from extension */
	extensionNameForOutboundCalls?: boolean | null;
	/** If `true`, then extension number will be used as caller ID when making internal calls */
	extensionNumberForInternalCalls?: boolean | null;
};

export type RingCentralExtensionCreationResponse = {
	/** Internal identifier of an extension */
	id?: number | null;
	/** Canonical URI of an extension */
	uri?: string | null;
	contact?: RingCentralContactInfo | null;
	costCenter?: RingCentralCostCenterInfo | null;
	customFields?: Array<RingCentralCustomFieldInfo> | null;
	/** Extension number */
	extensionNumber?: string | null;
	/** Extension name. For user extension types the value is a combination of the specified first name and last name */
	name?: string | null;
	/** For Partner Applications Internal identifier of an extension created by partner. The RingCentral supports the mapping of accounts and stores the corresponding account ID/extension ID for each partner ID of a client application. In request URIs partner IDs are accepted instead of regular… */
	partnerId?: string | null;
	permissions?: RingCentralExtensionPermissions | null;
	profileImage?: RingCentralProfileImageInfo | null;
	/** List of non-RC internal identifiers assigned to an extension */
	references?: Array<RingCentralReferenceInfo> | null;
	regionalSettings?: RingCentralRegionalSettings | null;
	/** Extension service features returned in response only when the logged-in user requests his/her own extension info, see also Extension Service Features */
	serviceFeatures?: Array<RingCentralExtensionServiceFeatureInfo> | null;
	setupWizardState?: RingCentralSetupWizardStateForUpdateEnum | null;
	site?: RingCentralProvisioningSiteInfo | null;
	/** Extension current state. If 'Unassigned' is specified, then extensions without `extensionNumber` are returned. If not specified, then all extensions are returned */
	status?: string | null;
	statusInfo?: RingCentralExtensionStatusInfo | null;
	/** Extension type. Please note that legacy 'Department' extension type corresponds to 'Call Queue' extensions in modern RingCentral product terminology */
	type?: string | null;
	/** Hides an extension from showing in company directory. Supported for extensions of 'User' type only */
	hidden?: boolean | null;
	assignedCountry?: RingCentralAssignedCountryInfo | null;
};

/** Information on the extension, to which the phone number is assigned. Returned only for the request of Account phone number list */
export type RingCentralExtensionInfo = {
	/** Internal identifier of an extension */
	id?: number | null;
	/** Canonical URI of an extension */
	uri?: string | null;
	/** Extension name */
	name?: string | null;
	/** Extension short number */
	extensionNumber?: string | null;
	/** For partner applications. Internal identifier of an extension created by partner. The RingCentral supports the mapping of accounts and stores the corresponding account ID/extension ID for each partner ID of a client application. In request URIs partner IDs are accepted instead of regular… */
	partnerId?: string | null;
};

/** Information about extension on whose behalf a call is initiated. For Secretary call log the Boss extension info is returned */
export type RingCentralExtensionInfoCallLog = {
	/** Internal identifier of an extension */
	id?: number | null;
	/** Canonical URI of an extension */
	uri?: string | null;
};

/** Extension information */
export type RingCentralExtensionInfoGrants = {
	/** Internal identifier of an extension */
	id?: string | null;
	/** Canonical URI of an extension */
	uri?: string | null;
	/** Extension short number (usually 3 or 4 digits) */
	extensionNumber?: string | null;
	/** Name of extension */
	name?: string | null;
	/** Extension type. Please note that legacy 'Department' extension type corresponds to 'Call Queue' extensions in modern RingCentral product terminology */
	type?: string | null;
};

/** This attribute can be omitted for unassigned devices */
export type RingCentralExtensionInfoIntId = {
	/** Internal identifier of an extension */
	id?: number | null;
	/** Canonical URI of an extension */
	uri?: string | null;
	/** Number of extension */
	extensionNumber?: string | null;
	/** For Partner Applications Internal identifier of an extension created by partner. The RingCentral supports the mapping of accounts and stores the corresponding account ID/extension ID for each partner ID of a client application. In request URIs partner IDs are accepted instead of regular… */
	partnerId?: string | null;
};

/** Short number of an extension. Actual max length depends on system length limit for extension. */
export type RingCentralExtensionNumber = string;

/** Extension permissions, corresponding to the Service Web permissions 'Admin' and 'InternationalCalling' */
export type RingCentralExtensionPermissions = {
	admin?: RingCentralPermissionInfoAdmin | null;
	internationalCalling?: RingCentralPermissionInfoInt | null;
};

export type RingCentralExtensionServiceFeatureInfo = {
	/** Feature status; shows feature availability for an extension */
	enabled?: boolean | null;
	/** Feature name */
	featureName?: string | null;
	/** Reason for limitation of a particular service feature. Returned only if the enabled parameter value is `false`, see Service Feature Limitations and Reasons. When retrieving service features for an extension, the reasons for limitations, if any, are returned in response */
	reason?: string | null;
};

export type RingCentralExtensionShortInfoResource = {
	/** Internal identifier of an extension */
	id?: string | null;
	/** Extension name */
	name?: string | null;
	/** Extension number */
	extensionNumber?: string | null;
};

/** Status information (reason, comment). Returned for 'Disabled' status only */
export type RingCentralExtensionStatusInfo = {
	/** A free-form user comment, describing the status change reason */
	comment?: string | null;
	/** Type of suspension */
	reason?: string | null;
	/** Date until which an account will get deleted. The default value is 30 days since the current date */
	till?: string | null;
};

export type RingCentralExtensionUpdateShortResult = {
	/** Internal identifier of an extension */
	extensionId?: string | null;
	/** Extension update status */
	status?: string | null;
	errors?: Array<RingCentralErrorEntity> | null;
};

export type RingCentralExtensionWithRolesCollectionResource = {
	uri?: string | null;
	records?: Array<RingCentralExtensionWithRolesResource> | null;
	paging?: RingCentralEnumeratedPagingModel | null;
	navigation?: RingCentralPageNavigationModel | null;
};

export type RingCentralExtensionWithRolesResource = {
	uri?: string | null;
	extensionId?: string | null;
	roles?: Array<RingCentralAssignedRoleResource> | null;
};

export type RingCentralExternalIntegrationResource = {
	id?: string | null;
	typeId?: string | null;
	type?: string | null;
	displayName?: string | null;
	routingType?: string | null;
	outboundEdgeId?: string | null;
};

export type RingCentralFavoriteContactList = {
	uri?: string | null;
	records?: Array<RingCentralFavoriteContactResource> | null;
};

export type RingCentralFavoriteContactResource = {
	id?: number | null;
	extensionId?: string | null;
	accountId?: string | null;
	contactId?: string | null;
};

export type RingCentralFaxCoverPageInfo = {
	/** Internal identifier of a fax cover page. The supported value range is 0-13 (for language setting en-US) and 0, 15-28 (for all other languages) */
	id?: string | null;
	/** Name of a fax cover page pattern */
	name?: string | null;
};

export type RingCentralFaxErrorCodeEnum = string;

/** Fax only. Resolution of a fax message. 'High' for black and white image scanned at 200 dpi, 'Low' for black and white image scanned at 100 dpi */
export type RingCentralFaxResolutionEnum = string;

export type RingCentralFaxResponse = {
	/** Internal identifier of a message */
	id?: number | null;
	/** Canonical URI of a message */
	uri?: string | null;
	/** Message type - 'Fax' */
	type?: string | null;
	from?: RingCentralMessageStoreCallerInfoResponseFrom | null;
	/** Recipient information */
	to?: Array<RingCentralFaxResponseTo> | null;
	/** Message creation date/time in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z */
	creationTime?: string | null;
	readStatus?: RingCentralMessageReadStatusEnum | null;
	priority?: RingCentralMessagePriorityEnum | null;
	/** List of message attachments */
	attachments?: Array<RingCentralMessageAttachmentInfoIntId> | null;
	direction?: RingCentralMessageDirectionEnum | null;
	availability?: RingCentralMessageAvailabilityEnum | null;
	messageStatus?: RingCentralMessageStatusEnum | null;
	faxResolution?: RingCentralFaxResolutionEnum | null;
	/** Page count in a fax message */
	faxPageCount?: number | null;
	/** Date/time when the message was modified on server in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z */
	lastModifiedTime?: string | null;
	/** Cover page identifier. If `coverIndex` is set to '0' (zero), a cover page is not attached. For a list of available cover page identifiers (1-13) please call the Fax Cover Pages method. If not specified, the default cover page is attached (which is configured in 'Outbound Fax Settings') */
	coverIndex?: number | null;
	/** Cover page text, entered by a fax sender and printed on a cover page. Maximum length is limited to 1024 symbols */
	coverPageText?: string | null;
};

export type RingCentralFaxResponseTo = {
	/** Internal identifier of a fax recipient */
	recipientId?: string | null;
	/** Phone number in E.164 (with '+' sign) format */
	phoneNumber?: string | null;
	/** Name of a fax recipient listed on a fax cover page */
	name?: string | null;
	messageStatus?: RingCentralMessageStatusEnum | null;
	/** Contains party location (city, state) if one can be determined from phoneNumber. This property is filled only when phoneNumber is not empty and server can calculate location information from it (for example, this information is unavailable for US toll-free numbers) */
	location?: string | null;
};

export type RingCentralFeatureInfo = {
	/** Internal identifier of a feature */
	id?: string | null;
	/** Specifies if the feature is available for the current user according to services enabled for the account, type, entitlements and permissions of the extension. If the authorized user gets features of the other extension, only features that can be delegated are returned (such as configuration by… */
	available?: boolean | null;
	params?: Array<RingCentralParamsInfo> | null;
	reason?: RingCentralReasonInfo | null;
};

export type RingCentralFeatureList = {
	records?: Array<RingCentralFeatureInfo> | null;
};

export type RingCentralFederatedAccountResource = {
	companyName?: string | null;
	conflictCount?: number | null;
	federatedName?: string | null;
	id?: string | null;
	linkCreationTime?: string | null;
	mainNumber?: RingCentralPhoneNumberResource | null;
};

export type RingCentralFederationResource = {
	accounts?: Array<RingCentralFederatedAccountResource> | null;
	creationTime?: string | null;
	displayName?: string | null;
	id?: string | null;
	lastModifiedTime?: string | null;
	type?: RingCentralFederationType | null;
};

/** Federation type */
export type RingCentralFederationType = string;

export type RingCentralFixedAnswerModel = RingCentralRegQuestionBaseModel & {
	/** The list of answer IDs */
	answerIds?: Array<string> | null;
};

export type RingCentralFixedOrderAgents = {
	extension?: RingCentralFixedOrderAgentsExtensionInfo | null;
	/** Ordinal of an agent (call queue member) */
	index?: number | null;
};

export type RingCentralFixedOrderAgentsExtensionInfo = {
	/** Internal identifier of an extension */
	id?: string | null;
	/** Canonical URI of an extension */
	uri?: string | null;
	/** Number of extension */
	extensionNumber?: string | null;
	/** Name of agent extension */
	name?: string | null;
};

/** Formatting language preferences for numbers, dates and currencies */
export type RingCentralFormattingLocaleInfo = {
	/** Internal identifier of a formatting language */
	id?: string | null;
	/** Localization code of a formatting language */
	localeCode?: string | null;
	/** Official name of a formatting language */
	name?: string | null;
};

export type RingCentralForwardAllCallsReason = {
	/** Specifies the type of limitation. `ExtensionLimitation` means that the feature is turned off for this particular extension. `FeatureLimitation` means that the user may enable this feature and setup the rule via the Service Web UI */
	code?: string | null;
	/** Error message depending on the type of limitation */
	message?: string | null;
};

export type RingCentralForwardAllCompanyCallsInfo = {
	/** Indicates whether the *Forward All Company Calls* feature is enabled or disabled for an account */
	enabled?: boolean | null;
	/** Specific data ranges. If specified, weeklyRanges cannot be specified */
	ranges?: Array<RingCentralRangesInfo> | null;
	callHandlingAction?: RingCentralIvrCallHandlingActionEnum | null;
	extension?: RingCentralExtensionShortInfoResource | null;
	reason?: RingCentralForwardAllCallsReason | null;
};

/** Information on a party of a call session */
export type RingCentralForwardCallPartyResponse = {
	/** Internal identifier of a party */
	id?: string | null;
	status?: RingCentralCallStatusInfo | null;
	/** Specifies if a call participant is muted or not. **Note:** If a call is also controlled via Hard phone or RingCentral App (not only through the API by calling call control methods) then it cannot be fully muted/unmuted via API only, in this case the action should be duplicated via Hard phone/RC… */
	muted?: boolean | null;
	/** If `true` then the party is not connected to a session voice conference, `false` means the party is connected to other parties in a session */
	standAlone?: boolean | null;
	park?: RingCentralParkInfo | null;
	from?: RingCentralPartyInfo | null;
	to?: RingCentralPartyInfo | null;
	owner?: RingCentralOwnerInfo | null;
	/** Direction of a call */
	direction?: string | null;
	/** A party's role in the conference scenarios. For calls of 'Conference' type only */
	conferenceRole?: string | null;
	/** A party's role in 'Ring Me'/'RingOut' scenarios. For calls of 'Ringout' type only */
	ringOutRole?: string | null;
	/** A party's role in 'Ring Me'/'RingOut' scenarios. For calls of 'Ringme' type only */
	ringMeRole?: string | null;
	/** Active recordings list */
	recordings?: Array<RingCentralRecordingInfo> | null;
};

/** Forwarding parameters. Returned if 'ForwardCalls' is specified in 'callHandlingAction'. These settings determine the forwarding numbers to which the call will be forwarded */
export type RingCentralForwardingInfo = {
	/** Specifies if the user's softphone(s) are notified before forwarding the incoming call to desk phones and forwarding numbers */
	notifyMySoftPhones?: boolean | null;
	/** Deprecated parameter. Specifies if the administrator's softphone is notified before forwarding the incoming call to desk phones and forwarding numbers. The default value is `false` */
	notifyAdminSoftPhones?: boolean | null;
	/** Number of rings before forwarding starts */
	softPhonesRingCount?: number | null;
	/** Specifies that desktop and mobile applications of the user will ring till the end of their forwarding list. If set to `true` then `softPhonesRingCount` is ignored */
	softPhonesAlwaysRing?: boolean | null;
	/** Specifies the order in which the forwarding numbers ring. 'Sequentially' means that forwarding numbers are ringing one at a time, in order of priority. 'Simultaneously' means that forwarding numbers are ring all at the same time */
	ringingMode?: string | null;
	/** Information on a call forwarding rule */
	rules?: Array<RingCentralForwardingRuleInfo> | null;
	/** Specifies if desktop and mobile applications of the user are notified before (true) or after (false) forwarding the incoming call to desk phones and forwarding numbers. Applicable only if `notifyMySoftPhones` parameter is set to `true` */
	softPhonesPositionTop?: boolean | null;
	/** Deprecated parameter. Specifies if mobile timeout is activated for the rule */
	mobileTimeout?: boolean | null;
};

export type RingCentralForwardingNumberInfo = {
	/** Internal identifier of a forwarding/call flip phone number */
	id?: string | null;
	/** Canonical URI of a forwarding/call flip phone number */
	uri?: string | null;
	/** Forwarding/Call flip phone number */
	phoneNumber?: string | null;
	/** Forwarding/Call flip number title */
	label?: string | null;
	/** Type of option this phone number is used for. Multiple values are accepted */
	features?: Array<string> | null;
	/** Number assigned to the call flip phone number, corresponds to the shortcut dial number */
	flipNumber?: string | null;
	device?: RingCentralCreateForwardingNumberDeviceInfo | null;
	/** Forwarding phone number type */
	type?: string | null;
	/** Extension information. Returned only if extension type is 'ExtensionApps' */
	extension?: {
		/** Internal identifier of an extension */
		id?: string | null;
		/** Number of an extension */
		extensionNumber?: string | null;
		/** Extension name */
		name?: string | null;
	} | null;
};

export type RingCentralForwardingNumberResource = {
	uri?: string | null;
	id?: string | null;
	phoneNumber?: string | null;
	label?: string | null;
	features?: Array<string> | null;
	flipNumber?: string | null;
	/** Forwarding phone number type */
	type?: string | null;
};

export type RingCentralForwardingRuleInfo = {
	/** Forwarding number (or group) ordinal */
	index?: number | null;
	/** Number of rings for a forwarding number (or group) */
	ringCount?: number | null;
	/** Forwarding number status. Returned only if `showInactiveNumbers` is set to `true` */
	enabled?: boolean | null;
	/** Forwarding number (or group) data */
	forwardingNumbers?: Array<RingCentralCreateAnsweringRuleForwardingNumberInfo> | null;
};

export type RingCentralGetAccountInfoResponse = {
	/** Internal identifier of an account */
	id?: number | null;
	/** Canonical URI of an account */
	uri?: string | null;
	/** Internal identifier of an account in the billing system */
	bsid?: string | null;
	/** Main phone number of the current account */
	mainNumber?: string | null;
	operator?: RingCentralAccountOperatorInfo | null;
	/** Additional account identifier, created by partner application and applied on client side */
	partnerId?: string | null;
	serviceInfo?: RingCentralServiceInfo | null;
	setupWizardState?: RingCentralSetupWizardStateEnum | null;
	signupInfo?: RingCentralSignupInfoResource | null;
	/** Status of the current account */
	status?: string | null;
	statusInfo?: RingCentralAccountStatusInfo | null;
	regionalSettings?: RingCentralAccountRegionalSettings | null;
	/** Specifies whether an account is included into any federation of accounts or not */
	federated?: boolean | null;
	/** If outbound call prefix is not specified, or set to null (0), then the parameter is not returned; the supported value range is 2-9 */
	outboundCallPrefix?: number | null;
	/** Customer facing identifier. Returned for accounts with the turned off PBX features. Equals to main company number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) (without "+" sign)format */
	cfid?: string | null;
	limits?: RingCentralAccountLimits | null;
};

export type RingCentralGetCallRecordingResponse = {
	/** Internal identifier of a call recording */
	id?: string | null;
	/** Link to a call recording binary content. Has to be retrieved with proper authorization (access token must be passed via `Authorization` header or query parameter) */
	contentUri?: string | null;
	/** Call recording file MIME format. Supported format is `audio/wav` and `audio/mpeg` */
	contentType?: string | null;
	/** Recorded call duration */
	duration?: number | null;
};

export type RingCentralGetConferencingInfoResponse = {
	/** Canonical URI of a conferencing */
	uri?: string | null;
	/** Determines if host user allows conference participants to join before the host */
	allowJoinBeforeHost?: boolean | null;
	/** Internal parameter specifying a conferencing engine */
	mode?: string | null;
	/** Access code for any participant */
	participantCode?: string | null;
	/** Primary conference phone number for user's home country returned in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format */
	phoneNumber?: string | null;
	/** Link to a branded support page */
	supportUri?: string | null;
	/** Short URL leading to the service web page Tap to Join for audio conference bridge */
	tapToJoinUri?: string | null;
	/** List of multiple dial-in phone numbers to connect to audio conference service, relevant for the user's brand. Each number is given with the country and location information, in order to let the user choose less expensive way to connect to a conference. The first number in the list is a primary… */
	phoneNumbers?: Array<RingCentralPhoneNumberInfoConferencing> | null;
};

export type RingCentralGetCountryInfoNumberParser = {
	/** Internal identifier of a country */
	id?: string | null;
	/** Canonical URI of a country resource */
	uri?: string | null;
	/** Country calling code defined by ITU-T recommendations `E.123` and `E.164`, see Calling Codes */
	callingCode?: string | null;
	/** Country code in `ISO 3166` alpha-2 format */
	isoCode?: string | null;
	/** The official name of the country. */
	name?: string | null;
};

/** Account information */
export type RingCentralGetExtensionAccountInfo = {
	/** Internal identifier of an account */
	id?: string | null;
	/** Canonical URI of an account resource */
	uri?: string | null;
};

export type RingCentralGetExtensionDevicesResponse = {
	/** Link to a list of extension devices */
	uri?: string | null;
	/** List of extension devices */
	records?: Array<RingCentralDeviceResource> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralGetExtensionForwardingNumberListResponse = {
	/** Link to the forwarding number list resource */
	uri?: string | null;
	/** List of forwarding phone numbers */
	records?: Array<RingCentralForwardingNumberInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralGetExtensionGrantListResponse = {
	/** Link to the list of extension grants */
	uri?: string | null;
	/** List of extension grants with details */
	records?: Array<RingCentralGrantInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralGetExtensionInfoResponse = {
	/** Internal identifier of an extension */
	id?: number | null;
	/** Canonical URI of an extension */
	uri?: string | null;
	account?: RingCentralGetExtensionAccountInfo | null;
	contact?: RingCentralContactInfo | null;
	costCenter?: RingCentralCostCenterInfo | null;
	customFields?: Array<RingCentralCustomFieldInfo> | null;
	/** Information on department extension(s), to which the requested extension belongs. Returned only for user extensions, members of department, requested by single extensionId. Please note that legacy 'Department' extension type corresponds to 'Call Queue' extensions in modern RingCentral product… */
	departments?: Array<RingCentralDepartmentInfo> | null;
	/** Extension short number */
	extensionNumber?: string | null;
	extensionNumbers?: Array<string> | null;
	/** Extension name. For user extension types the value is a combination of the specified first name and last name */
	name?: string | null;
	/** For Partner Applications Internal identifier of an extension created by partner. The RingCentral supports mapping of accounts and stores the corresponding account ID/extension ID for each partner ID of a client application. In request URIs partner IDs are accepted instead of regular RingCentral… */
	partnerId?: string | null;
	permissions?: RingCentralExtensionPermissions | null;
	profileImage?: RingCentralProfileImageInfo | null;
	/** List of non-RC internal identifiers assigned to an extension */
	references?: Array<RingCentralReferenceInfo> | null;
	roles?: Array<RingCentralRoles> | null;
	regionalSettings?: RingCentralRegionalSettings | null;
	/** Extension service features is returned in response only when the logged-in user requests their own extension info, see also Extension Service Features */
	serviceFeatures?: Array<RingCentralExtensionServiceFeatureInfo> | null;
	setupWizardState?: RingCentralSetupWizardStateForUpdateEnum | null;
	/** Extension current state. If 'Unassigned' is specified, then extensions without `extensionNumber` are returned. If not specified, then all extensions are returned */
	status?: string | null;
	statusInfo?: RingCentralExtensionStatusInfo | null;
	/** Extension type. Please note that legacy 'Department' extension type corresponds to 'Call Queue' extensions in modern RingCentral product terminology */
	type?: string | null;
	/** Extension subtype, if applicable. For any unsupported subtypes the `Unknown` value will be returned */
	subType?: string | null;
	callQueueInfo?: RingCentralCallQueueExtensionInfo | null;
	/** Hides extension from showing in company directory. Supported for extensions of User type only */
	hidden?: boolean | null;
	site?: RingCentralProvisioningSiteInfo | null;
	assignedCountry?: RingCentralAssignedCountryInfo | null;
};

export type RingCentralGetExtensionListInfoResponse = {
	/** Internal identifier of an extension */
	id?: number | null;
	/** Canonical URI of an extension */
	uri?: string | null;
	contact?: RingCentralContactInfo | null;
	/** Extension short number */
	extensionNumber?: string | null;
	/** Extension name. For user extension types the value is a combination of the specified first name and last name */
	name?: string | null;
	permissions?: RingCentralExtensionPermissions | null;
	profileImage?: RingCentralProfileImageInfo | null;
	/** Extension current state. If 'Unassigned' is specified, then extensions without `extensionNumber` are returned. If not specified, then all extensions are returned */
	status?: string | null;
	/** Extension type. Please note that legacy 'Department' extension type corresponds to 'Call Queue' extensions in modern RingCentral product terminology */
	type?: string | null;
	/** Extension subtype, if applicable. For any unsupported subtypes the `Unknown` value will be returned */
	subType?: string | null;
	callQueueInfo?: RingCentralCallQueueExtensionInfo | null;
	/** Hides extension from showing in company directory. Supported for extensions of User type only */
	hidden?: boolean | null;
	site?: RingCentralProvisioningSiteInfo | null;
	assignedCountry?: RingCentralAssignedCountryInfo | null;
	costCenter?: RingCentralCostCenterInfo | null;
};

export type RingCentralGetExtensionListResponse = {
	/** Link to an extension list resource */
	uri?: string | null;
	/** List of extensions with extension information */
	records?: Array<RingCentralGetExtensionListInfoResponse> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralGetExtensionPhoneNumbersResponse = {
	/** Link to the user phone number list resource */
	uri?: string | null;
	/** List of phone numbers */
	records?: Array<RingCentralUserPhoneNumberInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralGetInternalTextMessageInfoResponse = {
	/** Internal identifier of a message */
	id?: number | null;
	/** Canonical URI of a message */
	uri?: string | null;
	/** The list of message attachments */
	attachments?: Array<RingCentralMessageAttachmentInfo> | null;
	availability?: RingCentralMessageAvailabilityEnum | null;
	/** SMS and Pager only. Identifier of a conversation that the message belongs to */
	conversationId?: number | null;
	conversation?: RingCentralConversationInfo | null;
	/** Message creation date/time in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z */
	creationTime?: string | null;
	direction?: RingCentralMessageDirectionEnum | null;
	from?: RingCentralMessageStoreCallerInfoResponseFrom | null;
	/** Date/time when the message was modified on server in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z */
	lastModifiedTime?: string | null;
	messageStatus?: RingCentralMessageStatusEnum | null;
	/** Pager only. `true` if at least one of a message recipients is 'Department' extension */
	pgToDepartment?: boolean | null;
	priority?: RingCentralMessagePriorityEnum | null;
	readStatus?: RingCentralMessageReadStatusEnum | null;
	/** Message subject. For SMS and Pager messages it replicates message text which is also returned as an attachment */
	subject?: string | null;
	/** Recipient information */
	to?: Array<RingCentralMessageStoreCallerInfoResponseTo> | null;
	/** Message type */
	type?: string | null;
};

export type RingCentralGetLocationDeletionMultiResponse = {
	deletion?: string | null;
	reassignment?: string | null;
	emergencyLocations?: Array<RingCentralLocationDeletionInfo> | null;
};

export type RingCentralGetLocationListResponse = {
	/** Link to the location list resource */
	uri?: string | null;
	/** List of locations */
	records?: Array<RingCentralLocationInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralGetMessageInfoResponse = {
	/** Internal identifier of a message */
	id?: number | null;
	/** Canonical URI of a message */
	uri?: string | null;
	/** Internal identifier of an extension */
	extensionId?: string | null;
	/** List of message attachments */
	attachments?: Array<RingCentralMessageAttachmentInfo> | null;
	availability?: RingCentralMessageAvailabilityEnum | null;
	/** SMS and Pager only. Identifier of a conversation the message belongs to */
	conversationId?: number | null;
	conversation?: RingCentralConversationInfo | null;
	/** Message creation date/time in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z */
	creationTime?: string | null;
	/** SMS only. Delivery error code returned by gateway */
	deliveryErrorCode?: string | null;
	direction?: RingCentralMessageDirectionEnum | null;
	/** Fax only. Page count in a fax message */
	faxPageCount?: number | null;
	faxResolution?: RingCentralFaxResolutionEnum | null;
	from?: RingCentralMessageStoreCallerInfoResponseFrom | null;
	/** The date/time when the message was modified on server in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z */
	lastModifiedTime?: string | null;
	messageStatus?: RingCentralMessageStatusEnum | null;
	/** Pager only. `true` if at least one of the message recipients is 'Department' extension */
	pgToDepartment?: boolean | null;
	priority?: RingCentralMessagePriorityEnum | null;
	readStatus?: RingCentralMessageReadStatusEnum | null;
	/** SMS only. Date/time when outbound SMS was delivered to recipient's handset in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z. It is filled only if a carrier sends a delivery receipt to RingCentral */
	smsDeliveryTime?: string | null;
	/** SMS only. Number of attempts made to send an outbound SMS to the Gateway (if Gateway is temporary unavailable) */
	smsSendingAttemptsCount?: number | null;
	/** Message subject. For SMS and Pager messages it replicates message text which is also returned as an attachment */
	subject?: string | null;
	/** Recipient information */
	to?: Array<RingCentralMessageStoreCallerInfoResponseTo> | null;
	/** Message type */
	type?: string | null;
	/** Voicemail only. Status of a voicemail to text transcription. If 'VoicemailToText' feature is not activated for account, the 'NotAvailable' value is returned */
	vmTranscriptionStatus?: string | null;
	/** Cover page identifier. If coverIndex is set to '0' (zero) cover page is not attached. For the list of available cover page identifiers (1-13) please call the Fax Cover Pages method. If not specified, the default cover page is attached (which is configured in 'Outbound Fax Settings') */
	coverIndex?: number | null;
	/** Cover page text, entered by the fax sender and printed on the cover page. Maximum length is limited to 1024 symbols */
	coverPageText?: string | null;
};

export type RingCentralGetMessageList = {
	/** Link to a list of user messages */
	uri?: string | null;
	/** List of records with message information */
	records?: Array<RingCentralGetMessageInfoResponse> | null;
	navigation?: RingCentralMessagingNavigationInfo | null;
	paging?: RingCentralMessagingPagingInfo | null;
};

export type RingCentralGetMessageSyncResponse = {
	/** Link to the message sync resource */
	uri?: string | null;
	/** List of message records with synchronization information */
	records?: Array<RingCentralGetMessageInfoResponse> | null;
	syncInfo?: RingCentralSyncInfoMessages | null;
};

/** Information on extension, for which this presence data is returned */
export type RingCentralGetPresenceExtensionInfo = {
	/** Internal identifier of an extension */
	id?: number | null;
	/** Canonical URI of an extension */
	uri?: string | null;
	/** Extension number (usually 3 or 4 digits) */
	extensionNumber?: string | null;
};

export type RingCentralGetPresenceInfo = {
	/** Canonical URI of a presence info resource */
	uri?: string | null;
	/** If set to `true` - enables other extensions to see the extension presence status */
	allowSeeMyPresence?: boolean | null;
	/** Configures the user presence visibility. When the `allowSeeMyPresence` parameter is set to `true`, the following visibility options are supported via this parameter - All, None, PermittedUsers */
	callerIdVisibility?: string | null;
	/** Extended DnD (Do not Disturb) status. Cannot be set for Department/Announcement/Voicemail (Take Messages Only)/Fax User/Shared Lines Group/Paging Only Group/IVR Menu/Application Extension/Park Location extensions. The 'DoNotAcceptDepartmentCalls' and 'TakeDepartmentCallsOnly' values are… */
	dndStatus?: string | null;
	extension?: RingCentralGetPresenceExtensionInfo | null;
	/** Custom status message (as previously published by user) */
	message?: string | null;
	/** If `true` enables the extension user to pick up a monitored line on hold */
	pickUpCallsOnHold?: boolean | null;
	/** Aggregated presence status, calculated from a number of sources */
	presenceStatus?: string | null;
	/** If `true` enables to ring extension phone, if any user monitored by this extension is ringing */
	ringOnMonitoredCall?: boolean | null;
	/** Telephony presence status */
	telephonyStatus?: string | null;
	/** User-defined presence status (as previously published by the user) */
	userStatus?: string | null;
	/** RingCentral Meetings presence */
	meetingStatus?: string | null;
	/** Information on active calls */
	activeCalls?: Array<RingCentralActiveCallInfo> | null;
};

export type RingCentralGetRingOutStatusResponse = {
	/** Internal identifier of a RingOut call */
	id?: string | null;
	/** Link to a RingOut call resource */
	uri?: string | null;
	status?: RingCentralRingOutStatusInfo | null;
};

export type RingCentralGetSMSMessageInfoResponse = {
	/** Internal identifier of a message */
	id?: number | null;
	/** Canonical URI of a message */
	uri?: string | null;
	/** List of message attachments */
	attachments?: Array<RingCentralMessageAttachmentInfo> | null;
	availability?: RingCentralMessageAvailabilityEnum | null;
	/** SMS and Pager only. Identifier of a conversation that the message belongs to */
	conversationId?: number | null;
	conversation?: RingCentralConversationInfo | null;
	/** Message creation date/time in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z */
	creationTime?: string | null;
	/** SMS only. Delivery error code returned by gateway */
	deliveryErrorCode?: string | null;
	direction?: RingCentralMessageDirectionEnum | null;
	from?: RingCentralMessageStoreCallerInfoResponseFrom | null;
	/** Date/time when the message was modified on server in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z */
	lastModifiedTime?: string | null;
	messageStatus?: RingCentralMessageStatusEnum | null;
	priority?: RingCentralMessagePriorityEnum | null;
	readStatus?: RingCentralMessageReadStatusEnum | null;
	/** SMS only. The date/time when outbound SMS was delivered to recipient's handset in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z. It is filled only if the carrier sends a delivery receipt to RingCentral */
	smsDeliveryTime?: string | null;
	/** SMS only. Number of attempts made to send an outbound SMS to the Gateway (if Gateway is temporary unavailable) */
	smsSendingAttemptsCount?: number | null;
	/** Message subject. For SMS and Pager messages it replicates message text which is also returned as an attachment */
	subject?: string | null;
	/** Recipient information */
	to?: Array<RingCentralMessageStoreCallerInfoResponseTo> | null;
	/** Message type */
	type?: string | null;
};

export type RingCentralGetStateInfoResponse = {
	/** Internal identifier of a state */
	id?: string | null;
	/** Canonical URI of a state */
	uri?: string | null;
	country?: RingCentralCountryInfoMinimalModel | null;
	/** Short code for a state (2-letter usually) */
	isoCode?: string | null;
	/** Official name of a state */
	name?: string | null;
};

export type RingCentralGetStateListResponse = {
	/** Link to a states list resource */
	uri?: string | null;
	/** List of states */
	records?: Array<RingCentralGetStateInfoResponse> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralGetTimezoneInfoResponse = {
	/** Internal identifier of a timezone */
	id?: string | null;
	/** Canonical URI of a timezone */
	uri?: string | null;
	/** Short name of a timezone */
	name?: string | null;
	/** Description of a timezone */
	description?: string | null;
	bias?: string | null;
};

export type RingCentralGetTimezoneListResponse = {
	/** Link to the timezone list resource */
	uri?: string | null;
	/** List of timezones */
	records?: Array<RingCentralGetTimezoneInfoResponse> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralGetUserBusinessHoursResponse = {
	/** Canonical URI of a business-hours resource */
	uri?: string | null;
	schedule?: RingCentralScheduleInfoUserBusinessHours | null;
};

export type RingCentralGlipDataExportNavigationInfo = {
	firstPage?: RingCentralGlipDataExportNavigationInfoUri | null;
	nextPage?: RingCentralGlipDataExportNavigationInfoUri | null;
	previousPage?: RingCentralGlipDataExportNavigationInfoUri | null;
	lastPage?: RingCentralGlipDataExportNavigationInfoUri | null;
};

export type RingCentralGlipDataExportNavigationInfoUri = {
	/** Canonical URI for the corresponding page of the list */
	uri?: string | null;
};

export type RingCentralGlipDataExportPagingInfo = {
	/** The current page number. 1-indexed, so the first page is 1 by default. May be omitted if result is empty (because non-existent page was specified or perPage=0 was requested) */
	page?: number | null;
	/** Current page size, describes how many items are in each page. Default value is 100. Maximum value is 1000. If perPage value in the request is greater than 1000, the maximum value (1000) is applied */
	perPage?: number | null;
	/** The zero-based number of the first element on the current page. Omitted if the page is omitted or result is empty */
	pageStart?: number | null;
	/** The zero-based index of the last element on the current page. Omitted if the page is omitted or result is empty */
	pageEnd?: number | null;
	/** The total number of pages in a dataset. May be omitted for some resources due to performance reasons */
	totalPages?: number | null;
	/** The total number of elements in a dataset. May be omitted for some resource due to performance reasons */
	totalElements?: number | null;
};

export type RingCentralGrantInfo = {
	/** Canonical URI of a grant */
	uri?: string | null;
	extension?: RingCentralExtensionInfoGrants | null;
	/** Specifies if picking up of other extensions' calls is allowed for the extension. If 'Presence' feature is disabled for the given extension, the flag is not returned */
	callPickup?: boolean | null;
	/** Specifies if monitoring of other extensions' calls is allowed for the extension. If 'CallMonitoring' feature is disabled for the given extension, the flag is not returned */
	callMonitoring?: boolean | null;
	/** Specifies whether the current extension is able to make or receive calls on behalf of the user referenced in extension object */
	callOnBehalfOf?: boolean | null;
	/** Specifies whether the current extension can delegate a call to the user referenced in extension object */
	callDelegation?: boolean | null;
	/** Specifies whether the current extension is allowed to call Paging Only group referenced to in extension object */
	groupPaging?: boolean | null;
	/** Specifies whether the current extension is assigned as a Full-Access manager in the call queue referenced in extension object */
	callQueueSetup?: boolean | null;
	/** Specifies whether the current extension is assigned as a Members-Only manager in the call queue referenced in extension object */
	callQueueMembersSetup?: boolean | null;
	/** Specifies whether the current extension is assigned as a Messages Manager in the queue referenced in extension object */
	callQueueMessages?: boolean | null;
	/** Specifies whether the current extension is granted *Forward All Calls (FAC)* permission */
	callQueueFacSetup?: boolean | null;
	/** Specifies whether the user referenced in extension object is sharing voicemails with the current extension */
	sharedVoicemails?: boolean | null;
};

export type RingCentralGreetingInfo = {
	type?: RingCentralGreetingTypeEnum | null;
	preset?: RingCentralPresetInfo | null;
	custom?: RingCentralCustomGreetingInfoRequest | null;
};

/** Information on language used for telephony greetings */
export type RingCentralGreetingLanguageInfo = {
	/** Internal identifier of a greeting language */
	id?: string | null;
	/** Localization code of a greeting language */
	localeCode?: string | null;
	/** Official name of a greeting language */
	name?: string | null;
};

export type RingCentralGreetingResource = {
	type?: string | null;
	/** Here `Default` indicates that all greetings of that type (in all languages) are default. If at least one greeting (in any language) of the specified type is custom, then `Custom` is returned. */
	mode?: string | null;
};

/** Type of greeting, specifying the case when the greeting is played. */
export type RingCentralGreetingTypeEnum = string;

export type RingCentralGroupResource = {
	id?: string | null;
	name?: string | null;
};

/** The selected grouping option */
export type RingCentralGroupingOptions = string;

/** Describes how the image should be aligned if it must be cropped or if using repeat fill mode */
export type RingCentralHorizontalAlignment = string;

/** Meeting host */
export type RingCentralHost = {
	/** Account id */
	accountId?: string | null;
	/** Extension id */
	extensionId?: string | null;
	/** Display name */
	displayName?: string | null;
};

export type RingCentralHostModel = RingCentralRcwBaseContactModel &
	RingCentralRcwLinkedUserModel;

export type RingCentralIVRMenuActionsInfo = {
	/** Key. The following values are supported: numeric: '1' to '9' Star Hash NoInput */
	input?: string | null;
	/** Internal identifier of an answering rule */
	action?: string | null;
	extension?: RingCentralIVRMenuExtensionInfo | null;
	/** For 'Transfer' action only. PSTN number in E.164 format */
	phoneNumber?: string | null;
};

/** For 'Connect' or 'Voicemail' actions only. Extension reference */
export type RingCentralIVRMenuExtensionInfo = {
	/** Link to an extension resource */
	uri?: string | null;
	/** Internal identifier of an extension */
	id?: string | null;
	/** Name of an extension */
	name?: string | null;
};

export type RingCentralIVRMenuInfo = {
	/** Internal identifier of an IVR Menu extension */
	id?: string | null;
	/** Link to an IVR Menu extension resource */
	uri?: string | null;
	/** First name of an IVR Menu user */
	name?: string | null;
	/** Number of an IVR Menu extension */
	extensionNumber?: string | null;
	site?: RingCentralIvrMenuSiteInfo | null;
	prompt?: RingCentralIvrMenuPromptInfo | null;
	/** Keys handling settings */
	actions?: Array<RingCentralIVRMenuActionsInfo> | null;
};

export type RingCentralIVRMenuList = {
	/** Link to an IVR Menu list */
	uri?: string | null;
	/** List of ivr menus */
	records?: Array<RingCentralIVRMenuListInfo> | null;
};

export type RingCentralIVRMenuListInfo = {
	/** Internal identifier of an IVR Menu extension */
	id?: string | null;
	/** Link to an IVR Menu extension resource */
	uri?: string | null;
	/** First name of an IVR Menu user */
	name?: string | null;
	/** Number of an IVR Menu extension */
	extensionNumber?: string | null;
};

export type RingCentralIdentitiesList = {
	records?: Array<RingCentralIdentityModel> | null;
	paging?: RingCentralNonEnumeratedPagingModel | null;
};

/** Viber API version of the identity. Applicable to Viber channels only. */
export type RingCentralIdentityApiVersion = string;

/** Identity's avatar Uri. */
export type RingCentralIdentityAvatarURI = string;

/** Viber country of the identity. Applicable to Viber channels only. */
export type RingCentralIdentityCountry = string;

/** Viber device type of the identity. Applicable to Viber channels only. */
export type RingCentralIdentityDeviceType = string;

/** Display name of the identity. */
export type RingCentralIdentityDisplayName = string;

/** Additional data to store along the identity. */
export type RingCentralIdentityExtraValues = Record<string, string>;

/** Facebook biography of the identity. Applicable to Facebook and Messenger channels only. */
export type RingCentralIdentityFbBio = string;

/** Facebook category of the identity. Applicable to Facebook and Messenger channels only. */
export type RingCentralIdentityFbCategory = string;

/** Facebook locale of the identity. Applicable to Facebook and Messenger channels only. */
export type RingCentralIdentityFbLocale = string;

/** The identity group id references the identity group that contains all information (phone, notes, etc.). Many identities may belong to this group. If the identity group id is null, it means that identity does not have a group and any extra information. */
export type RingCentralIdentityGroupId = string;

/** Identity identifier. */
export type RingCentralIdentityId = string;

/** Instagram followers count of the identity. Applicable to Instagram and InstagramMessaging channels only. */
export type RingCentralIdentityIgFollowersCount = number;

/** Viber language of the identity. Applicable to Viber channels only. */
export type RingCentralIdentityLanguage = string;

/** Viber mobile country code of the identity. Applicable to Viber channels only. */
export type RingCentralIdentityMcc = string;

/** Viber mobile network code of the identity. Applicable to Viber channels only. */
export type RingCentralIdentityMnc = string;

/** Device info of the identity. Applicable to RingCX Digital Messaging channels only. */
export type RingCentralIdentityMobileDeviceInfo = string;

export type RingCentralIdentityModel = {
	id?: RingCentralIdentityId | null;
	avatarUri?: RingCentralIdentityAvatarURI | null;
	company?: RingCentralSocMsgCompany | null;
	creationTime?: RingCentralSocMsgCreationTime | null;
	displayName?: RingCentralIdentityDisplayName | null;
	emailAddress?: RingCentralSocMsgEmailAddress | null;
	extraValues?: RingCentralIdentityExtraValues | null;
	firstName?: RingCentralSocMsgFirstName | null;
	gender?: RingCentralSocMsgGender | null;
	homePhone?: RingCentralSocMsgPhoneNumber | null;
	identityGroupId?: RingCentralIdentityGroupId | null;
	lastName?: RingCentralSocMsgLastName | null;
	mobilePhone?: RingCentralSocMsgPhoneNumber | null;
	screenName?: RingCentralIdentityScreenName | null;
	type?: RingCentralIdentityType | null;
	lastModifiedTime?: RingCentralSocMsgLastModifiedTime | null;
	userIds?: RingCentralIdentityUserIds | null;
	uuid?: RingCentralIdentityUUID | null;
	mobileDeviceInfo?: RingCentralIdentityMobileDeviceInfo | null;
	fbBio?: RingCentralIdentityFbBio | null;
	fbCategory?: RingCentralIdentityFbCategory | null;
	fbLocale?: RingCentralIdentityFbLocale | null;
	igFollowersCount?: RingCentralIdentityIgFollowersCount | null;
	twDescription?: RingCentralIdentityTwDescription | null;
	twFollowersCount?: RingCentralIdentityTwFollowersCount | null;
	twFollowingCount?: RingCentralIdentityTwFollowingCount | null;
	twStatusesCount?: RingCentralIdentityTwStatusesCount | null;
	twLocation?: RingCentralIdentityTwLocation | null;
	apiVersion?: RingCentralIdentityApiVersion | null;
	country?: RingCentralIdentityCountry | null;
	deviceType?: RingCentralIdentityDeviceType | null;
	language?: RingCentralIdentityLanguage | null;
	mcc?: RingCentralIdentityMcc | null;
	mnc?: RingCentralIdentityMnc | null;
	primaryDeviceOs?: RingCentralIdentityPrimaryDeviceOs | null;
	viberVersion?: RingCentralIdentityViberVersion | null;
};

/** Viber primary device OS of the identity. Applicable to Viber channels only. */
export type RingCentralIdentityPrimaryDeviceOs = string;

/** Screen name of the identity. */
export type RingCentralIdentityScreenName = string;

/** Twitter description of the identity. Applicable to Twitter channels only. */
export type RingCentralIdentityTwDescription = string;

/** Twitter followers count of the identity. Applicable to Twitter channels only. */
export type RingCentralIdentityTwFollowersCount = number;

/** Count of Twitter accounts followed by the identity. Applicable to Twitter channels only. */
export type RingCentralIdentityTwFollowingCount = number;

/** Twitter location of the identity. Applicable to Twitter channels only. */
export type RingCentralIdentityTwLocation = string;

/** Count of tweets of the identity. Applicable to Twitter channels only. */
export type RingCentralIdentityTwStatusesCount = number;

/** Type of the identity. */
export type RingCentralIdentityType = string;

/** UUID of the identity. */
export type RingCentralIdentityUUID = string;

/** List of the associated user identifiers who can use the identity. */
export type RingCentralIdentityUserIds = Array<string>;

/** Viber application version of the identity. Applicable to Viber channels only. */
export type RingCentralIdentityViberVersion = string;

/** Describes how the image should fill the area */
export type RingCentralImageFillMode = string;

export type RingCentralInboundFaxesInfo = {
	/** Email notification flag */
	notifyByEmail?: boolean | null;
	/** SMS notification flag */
	notifyBySms?: boolean | null;
	/** List of recipient email addresses for inbound fax notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedEmailAddresses?: Array<string> | null;
	/** List of recipient phone numbers for inbound fax notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedSmsEmailAddresses?: Array<string> | null;
	/** Indicates whether fax should be attached to email */
	includeAttachment?: boolean | null;
	/** Indicates whether email should be automatically marked as read */
	markAsRead?: boolean | null;
};

export type RingCentralInboundTextsInfo = {
	/** Email notification flag */
	notifyByEmail?: boolean | null;
	/** SMS notification flag */
	notifyBySms?: boolean | null;
	/** List of recipient email addresses for inbound text message notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedEmailAddresses?: Array<string> | null;
	/** List of recipient phone numbers for inbound text message notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedSmsEmailAddresses?: Array<string> | null;
};

export type RingCentralInteractionApiResponse = {
	status?: string | null;
	response?:
		| (RingCentralInteractionObject | RingCentralCaiErrorResponse)
		| null;
};

export type RingCentralInteractionObject = {
	utteranceInsights?: Array<RingCentralUtteranceInsightsObject> | null;
	speakerInsights?: RingCentralSpeakerInsightsObject | null;
	conversationalInsights?: Array<RingCentralConversationalInsightsUnit> | null;
};

export type RingCentralInviteeBaseModel = RingCentralRcwResourceBaseModel &
	RingCentralInviteeContactModel &
	RingCentralRcwLinkedUserModel &
	RingCentralRcwRoleAttributeModel &
	RingCentralInviteeSettingsModel;

export type RingCentralInviteeContactModel = RingCentralRcwBaseContactModel & {
	email?: RingCentralRcwEmailModel | null;
	/** Job title */
	jobTitle?: string | null;
};

export type RingCentralInviteeListResource = {
	records?: Array<RingCentralInviteeModel> | null;
	paging?: RingCentralRcwPagingModel | null;
};

export type RingCentralInviteeModel = RingCentralParticipantBaseModel & {
	/** Indicates if invite/cancellation emails was sent to this invitee. */
	sendInvite?: boolean | null;
	/** Indicates that this invitee joined the session */
	joined?: boolean | null;
};

export type RingCentralInviteeResource = RingCentralInviteeBaseModel;

export type RingCentralInviteeSettingsModel = {
	type?: RingCentralRcwInviteeTypeEnum | null;
	/** Indicates if invite/cancellation emails have to be sent to this invitee. For "Host" it cannot be set to false. If it is true it can't be changed back to false. */
	sendInvite?: boolean | null;
};

/** Specifies how incoming calls are forwarded. The default value is 'Operator' 'Operator' - play company greeting and forward to operator extension 'Disconnect' - play company greeting and disconnect 'Bypass' - bypass greeting to go to selected extension = ['Operator', 'Disconnect', 'Bypass'] */
export type RingCentralIvrCallHandlingActionEnum = string;

/** Prompt metadata */
export type RingCentralIvrMenuPromptInfo = {
	/** Prompt mode: custom media or text */
	mode?: string | null;
	audio?: RingCentralAudioPromptInfo | null;
	/** For 'TextToSpeech' mode only. Prompt text */
	text?: string | null;
	language?: RingCentralPromptLanguageInfo | null;
};

/** Site data */
export type RingCentralIvrMenuSiteInfo = {
	/** Internal identifier of a site. If the value is not specified in request, then the `main-site` default value is used */
	id?: string | null;
	/** Site name */
	name?: string | null;
};

export type RingCentralIvrPrompts = {
	/** Link to prompts library resource */
	uri?: string | null;
	/** List of Prompts */
	records?: Array<RingCentralPromptInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralJobStatusResponse = {
	jobId?: string | null;
	creationTime?: string | null;
	completionTime?: string | null;
	expirationTime?: string | null;
} & (
	| RingCentralSummaryApiOutput
	| RingCentralPunctuateApiOutput
	| RingCentralDiarizeApiResponse
	| RingCentralSpeakerIdentifyApiResponse
	| RingCentralAsrApiResponse
	| RingCentralEmotionApiResponse
	| RingCentralInteractionApiResponse
);

export type RingCentralJsValue = Record<string, RingCentralJsonValue>;

/** Additional info about the key */
export type RingCentralKeyInfo = {
	/** Extension's number */
	extensionNumber?: string | null;
	/** Extension's name */
	name?: string | null;
};

/** User interface language data */
export type RingCentralLanguageInfo = {
	/** Internal identifier of a language */
	id?: string | null;
	/** Canonical URI of a language */
	uri?: string | null;
	/** Indicates whether a language is available as greeting language */
	greeting?: boolean | null;
	/** Indicates whether a language is available as formatting locale */
	formattingLocale?: boolean | null;
	/** Localization code of a language */
	localeCode?: string | null;
	/** Country code according to the ISO standard, see [ISO 3166](https://www.iso.org/iso-3166-country-codes.html) */
	isoCode?: string | null;
	/** Official name of a language */
	name?: string | null;
	/** Indicates whether a language is available as UI language */
	ui?: boolean | null;
	/** Time format */
	timeFormat?: string | null;
	/** Date format */
	dateFormat?: string | null;
};

export type RingCentralLanguageList = {
	/** Canonical URI of the language list resource */
	uri?: string | null;
	/** Language data */
	records?: Array<RingCentralLanguageInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

/** Note last modification information */
export type RingCentralLastModifiedByInfo = {
	/** Internal identifier of the user who last updated the note */
	id?: string | null;
};

/** Pooling type of device: - `Host` - device with a standalone paid phone line which can be linked to soft phone client instance; - `Guest` - device with a linked phone line; - `None` - device without a phone line or with a specific line (free, BLA, etc.) */
export type RingCentralLinePoolingEnum = string;

export type RingCentralListCompanyAnsweringRuleInfo = {
	/** Internal identifier of an answering rule */
	id?: string | null;
	/** Canonical URI of an answering rule */
	uri?: string | null;
	/** Specifies if the rule is active or inactive. The default value is `true` */
	enabled?: boolean | null;
	/** Type of an answering rule, the default value is 'Custom' = ['BusinessHours', 'AfterHours', 'Custom'] */
	type?: string | null;
	/** Name of an answering rule specified by user. Max number of symbols is 30. The default value is 'My Rule N' where 'N' is the first free number */
	name?: string | null;
	/** Answering rules are applied when calling to selected number(s) */
	calledNumbers?: Array<RingCentralCalledNumberInfo> | null;
	extension?: RingCentralCompanyAnsweringRuleExtensionInfo | null;
};

export type RingCentralListDevicesAutomaticLocationUpdates = {
	/** Link to a devices resource */
	uri?: string | null;
	/** List of the user(s) devices with the current status of Emergency Address Auto Update Feature */
	records?: Array<RingCentralAutomaticLocationUpdatesDeviceInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralListEnrolledSpeakers = {
	paging?: RingCentralPagingSchema | null;
	records?: Array<RingCentralEnrollmentStatus> | null;
};

export type RingCentralListFaxCoverPagesResponse = {
	uri?: string | null;
	records?: Array<RingCentralFaxCoverPageInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralLocationDeletionErrorInfo = {
	/** Error code */
	errorCode?: string | null;
	/** Error message */
	message?: string | null;
	/** Additional attribute for this error, for example `parameterName` */
	additionalInfo?: string | null;
};

export type RingCentralLocationDeletionInfo = {
	id?: string | null;
	name?: string | null;
	/** Identifies the possibility and status of emergency location deletion */
	deletion?: string | null;
	errors?: RingCentralLocationDeletionErrorInfo | null;
};

export type RingCentralLocationInfo = {
	/** Canonical URI of a location */
	uri?: string | null;
	/** Area code of the location */
	areaCode?: string | null;
	/** Official name of the city, belonging to the certain state */
	city?: string | null;
	/** Area code of the location (3-digit usually), according to the NANP number format, that can be summarized as NPA-NXX-xxxx and covers Canada, the United States, parts of the Caribbean Sea, and some Atlantic and Pacific islands. See for details North American Numbering Plan */
	npa?: string | null;
	/** Central office code of the location, according to the NANP number format, that can be summarized as NPA-NXX-xxxx and covers Canada, the United States, parts of the Caribbean Sea, and some Atlantic and Pacific islands. See for details North American Numbering Plan */
	nxx?: string | null;
	state?: RingCentralLocationStateInfo | null;
};

export type RingCentralLocationOwnerInfo = {
	/** Internal identifier of a user - private location owner */
	id?: string | null;
	/** Extension number of a location number */
	extensionNumber?: string | null;
	/** Name of a location owner */
	name?: string | null;
};

/** Information on a state this location belongs to */
export type RingCentralLocationStateInfo = {
	/** Internal identifier of a state */
	id?: string | null;
	/** Link to a state resource */
	uri?: string | null;
};

/** Returned for the note being edited (locked) at the current moment. Information on the user editing the note */
export type RingCentralLockedByInfo = {
	/** Internal identifier of the user editing the note */
	id?: string | null;
};

/** Meeting information */
export type RingCentralMeeting = {
	/** Call id */
	id?: string | null;
	/** Bridge id */
	bridgeId?: string | null;
	/** Short bridge id */
	shortId?: string | null;
	/** Start time ISO 8601 */
	startTime?: string | null;
	/** Duration second */
	duration?: number | null;
	/** Meetings name */
	displayName?: string | null;
	/** Meeting type */
	type?: string | null;
	/** Meeting status */
	status?: string | null;
	hostInfo?: RingCentralHost | null;
	/** Describe access rights which has participants to meeting */
	rights?: Array<string> | null;
	/** During meeting AI team analyze code and after meeting finished generates text summary about this meeting */
	longSummary?: string | null;
	/** During meeting AI team analyze code and after meeting finished generates text summary about this meeting */
	shortSummary?: string | null;
	/** During meeting AI team analyze code and after meeting finished generates key words used in meeting */
	keywords?: Array<string> | null;
	/** List of the participants in the meeting */
	participants?: Array<RingCentralParticipant> | null;
	/** Recording information */
	recordings?: Array<RingCentralRecording> | null;
	/** Link to the meeting chat on the media host (`https://media.ringcentral.com/rcvideo/v1/chats/...`); it needs the access token, like other media links. */
	chatUrl?: string | null;
};

/** Meetings page */
export type RingCentralMeetingPage = {
	/** Meetings array */
	meetings?: Array<RingCentralMeeting> | null;
	paging?: RingCentralPaging | null;
};

export type RingCentralMessageAttachmentInfo = {
	/** Internal identifier of a message attachment */
	id?: number | null;
	/** Canonical URI of a message attachment */
	uri?: string | null;
	type?: RingCentralMessageAttachmentTypeEnum | null;
	/** MIME type for a given attachment, for instance 'audio/wav' */
	contentType?: string | null;
	/** Supported for `Voicemail` only. Duration of a voicemail in seconds */
	vmDuration?: number | null;
	/** Name of a file attached */
	fileName?: string | null;
	/** Size of attachment in bytes */
	size?: number | null;
	/** Attachment height in pixels if available */
	height?: number | null;
	/** Attachment width in pixels if available */
	width?: number | null;
};

export type RingCentralMessageAttachmentInfoIntId = {
	/** Internal identifier of a message attachment */
	id?: number | null;
	/** Canonical URI of a message attachment */
	uri?: string | null;
	/** Type of message attachment */
	type?: string | null;
	/** MIME type for a given attachment, for instance 'audio/wav' */
	contentType?: string | null;
	/** Name of a file attached */
	filename?: string | null;
	/** Size of an attachment in bytes */
	size?: number | null;
};

/** Type of message attachment */
export type RingCentralMessageAttachmentTypeEnum = string;

/** Message availability status. Message in 'Deleted' state is still preserved with all its attachments and can be restored. 'Purged' means that all attachments are already deleted and the message itself is about to be physically deleted shortly */
export type RingCentralMessageAvailabilityEnum = string;

/** Batch of A2P SMS messages. This object provides a specification to send message(s) to many recipients. It contains top-level attributes which apply to all messages. In addition to that, it is possible to override this attribute for each message. This way a single API call may be used to send… */
export type RingCentralMessageBatchResponse = {
	/** Unique identifier of the message batch */
	id?: string | null;
	/** Phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format from which the messages are going to be sent */
	from?: string | null;
	/** Total number of messages in the accepted batch */
	batchSize?: number | null;
	/** Total number of messages currently processed in the batch */
	processedCount?: number | null;
	/** The last time the batch was processed. */
	lastModifiedTime?: string | null;
	/** Current status of a message batch */
	status?: string | null;
	/** The time at which the batch was created */
	creationTime?: string | null;
	/** The list of rejected/invalid recipients */
	rejected?: Array<RingCentralRejectedRecipientResponseResource> | null;
	/** The estimated batch cost for completed batch. Calculated after batch processing is completed. */
	cost?: number | null;
};

/** Complete details of the message */
export type RingCentralMessageDetailsResponse = {
	/** Internal identifier of a message */
	id?: string | null;
	/** Phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format from which the message was sent */
	from?: string | null;
	/** List of phone numbers in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format to which the message was sent */
	to?: Array<string> | null;
	/** Text of a message, maximum number of characters is 1000 */
	text?: string | null;
	/** The time when this is message was created. */
	creationTime?: string | null;
	/** The time when this message was last updated. */
	lastModifiedTime?: string | null;
	messageStatus?: RingCentralSmsStatusEnum | null;
	/** Number of segments of a message */
	segmentCount?: number | null;
	/** Cost of a message */
	cost?: number | null;
	/** The batch in which the message was submitted */
	batchId?: string | null;
	direction?: RingCentralSmsDirectionEnum | null;
	/** The RC error code of the message sending failure reason */
	errorCode?: string | null;
};

/** Text message direction. Note that for some message types not all directions are allowed. For example voicemail messages can be only inbound */
export type RingCentralMessageDirectionEnum = string;

/** The short detail of the message in the get batch response */
export type RingCentralMessageListMessageResponse = {
	/** The Id of the message */
	id?: number | null;
	/** Internal identifier of a batch the message was submitted in */
	batchId?: string | null;
	/** Phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format from which the message is sent */
	from?: string | null;
	/** Phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format to which a message is sent */
	to?: Array<string> | null;
	/** The time at which the message was created */
	creationTime?: string | null;
	/** The time at which the messages was last updated */
	lastModifiedTime?: string | null;
	messageStatus?: RingCentralSmsStatusEnum | null;
	/** Number of segments of a message */
	segmentCount?: number | null;
	/** Text of a message. Returned if the `view` parameter is set to 'Detailed' */
	text?: string | null;
	/** Cost of a message */
	cost?: number | null;
	direction?: RingCentralSmsDirectionEnum | null;
	/** The RC error code of the message sending failure reason */
	errorCode?: string | null;
};

/** List of messages retrieved for an account and other filter criteria such as `batchId` and `fromPhoneNumber` specified in the request */
export type RingCentralMessageListResponse = {
	/** An array containing individual messages */
	records?: Array<RingCentralMessageListMessageResponse> | null;
	paging?: RingCentralPagingResource | null;
};

/** Message priority */
export type RingCentralMessagePriorityEnum = string;

/** Message read status */
export type RingCentralMessageReadStatusEnum = string;

/** Message status parameters */
export type RingCentralMessageStatusCounts = {
	/** Total cost of all messages with this status code */
	cost?: number | null;
	/** Count of messages with this status code */
	count?: number | null;
	/** Message sending/delivery errors. Returned in `deliveryFailed` and `sendingFailed` resources */
	errorCodeCounts?: Record<string, number> | null;
};

/** Message status. Different message types may have different allowed status values. For outbound faxes the aggregated message status is returned. If, for outbound message, a status for at least one recipient is 'Queued', then the 'Queued' value is returned. If a status for at least one recipient… */
export type RingCentralMessageStatusEnum = string;

/** The messages status object with details of each status */
export type RingCentralMessageStatusesResponse = {
	queued?: RingCentralMessageStatusCounts | null;
	delivered?: RingCentralMessageStatusCounts | null;
	deliveryFailed?: RingCentralMessageStatusCounts | null;
	sent?: RingCentralMessageStatusCounts | null;
	sendingFailed?: RingCentralMessageStatusCounts | null;
};

/** Sender information */
export type RingCentralMessageStoreCallerInfoResponseFrom = {
	/** Extension short number (usually 3 or 4 digits). This property is filled when parties communicate by means of short internal numbers, for example when calling to other extension or sending/receiving Company Pager message */
	extensionNumber?: string | null;
	/** Internal identifier of an extension */
	extensionId?: string | null;
	/** Contains party location (city, state) if one can be determined from phoneNumber. This property is filled only when phoneNumber is not empty and server can calculate location information from it (for example, this information is unavailable for US toll-free numbers) */
	location?: string | null;
	/** Symbolic name associated with a party. If the phone does not belong to the known extension, only the location is returned, the name is not determined then */
	name?: string | null;
	/** Phone number of a party. Usually it is a plain number including country and area code like 18661234567. But sometimes it could be returned from database with some formatting applied, for example (866)123-4567. This property is filled in all cases where parties communicate by means of global… */
	phoneNumber?: string | null;
};

export type RingCentralMessageStoreCallerInfoResponseTo = {
	/** Extension short number (usually 3 or 4 digits). This property is filled when parties communicate by means of short internal numbers, for example when calling to other extension or sending/receiving Company Pager messages */
	extensionNumber?: string | null;
	extensionId?: string | null;
	/** Contains party location (city, state) if one can be determined from a phone number. This property is filled only when `phoneNumber` is not empty and a server can calculate location information from it (for example, this information is unavailable for US toll-free numbers) */
	location?: string | null;
	/** The `true` value specifies that message is sent exactly to this recipient. Returned in the `to` field for group MMS. Useful if one extension has several phone numbers' */
	target?: boolean | null;
	messageStatus?: RingCentralMessageStatusEnum | null;
	faxErrorCode?: RingCentralFaxErrorCodeEnum | null;
	/** Symbolic name associated with a party. If the phone does not belong to the known extension, only the location is returned, the name is not determined then */
	name?: string | null;
	/** Phone number of a party. Usually it is a plain number including country and area code like 18661234567. But sometimes it could be returned from database with some formatting applied, for example (866)123-4567. This property is filled in all cases where parties communicate by means of global… */
	phoneNumber?: string | null;
	/** Internal identifier of a message recipient */
	recipientId?: string | null;
};

export type RingCentralMessageStoreConfiguration = {
	/** Retention policy setting, specifying how long to keep messages; the supported value range is 7-90 days. Currently, the retention period is supported for `Fax` and `Voicemail` messages only. SMS messages are stored with no time limits */
	retentionPeriod?: number | null;
};

export type RingCentralMessageStoreReport = {
	/** Internal identifier of a message store report task */
	id?: string | null;
	/** Canonical URI of a task */
	uri?: string | null;
	/** Status of a message store report task */
	status?: string | null;
	/** Internal identifier of an account */
	accountId?: string | null;
	/** Internal identifier of an extension */
	extensionId?: string | null;
	/** The end of the time range to collect message records in ISO 8601 format including timezone */
	dateTo?: string | null;
	/** The beginning of the time range to collect call log records in ISO 8601 format including timezone */
	dateFrom?: string | null;
	/** The time when this task was started */
	startTime?: string | null;
	/** The time when this task was finished */
	finishTime?: string | null;
	/** Type of messages to be collected. */
	messageTypes?: Array<RingCentralPicMessageTypeEnum> | null;
};

export type RingCentralMessageStoreReportArchive = {
	records?: Array<RingCentralArchiveInfo> | null;
};

export type RingCentralMessageTemplateResponse = {
	/** Internal identifier of a template */
	id?: string | null;
	/** Name of a template */
	displayName?: string | null;
	body?: RingCentralTemplateInfo | null;
	scope?: RingCentralVisibilityType | null;
	site?: RingCentralSite | null;
};

export type RingCentralMessageTemplatesListResponse = {
	/** List of text message templates */
	records?: Array<RingCentralMessageTemplateResponse> | null;
};

/** Information on navigation */
export type RingCentralMessagingNavigationInfo = {
	firstPage?: RingCentralMessagingNavigationInfoURI | null;
	nextPage?: RingCentralMessagingNavigationInfoURI | null;
	previousPage?: RingCentralMessagingNavigationInfoURI | null;
	lastPage?: RingCentralMessagingNavigationInfoURI | null;
};

/** Canonical URI for the corresponding page of the list */
export type RingCentralMessagingNavigationInfoURI = {
	uri?: string | null;
};

/** Information on paging */
export type RingCentralMessagingPagingInfo = {
	/** Current page number. 1-indexed, so the first page is 1 by default. May be omitted if result is empty (because non-existent page was specified or perPage=0 was requested) */
	page?: number | null;
	/** Current page size, describes how many items are in each page. Default value is 100. Maximum value is 1000. If perPage value in the request is greater than 1000, the maximum value (1000) is applied */
	perPage?: number | null;
	/** Zero-based number of the first element on the current page. Omitted if the page is omitted or result is empty */
	pageStart?: number | null;
	/** Zero-based index of the last element on the current page. Omitted if the page is omitted or result is empty */
	pageEnd?: number | null;
	/** Total number of pages in a dataset. May be omitted for some resources due to performance reasons */
	totalPages?: number | null;
	/** Total number of elements in a dataset. May be omitted for some resource due to performance reasons */
	totalElements?: number | null;
};

/** Specifies an extension (a calling group) which should be used for the missed call transfer. Returned only if the `actionType` is set to 'ConnectToExtension' */
export type RingCentralMissedCallExtensionInfo = {
	/** Internal identifier of an extension which should be used for the missed call transfer */
	id?: string | null;
	externalNumber?: RingCentralMissedCallExtensionInfoExternalNumber | null;
};

/** Specifies an external PSTN number which should be used for the missed call transfer. Returned only if the actionType is set to `ConnectToExternalNumber` */
export type RingCentralMissedCallExtensionInfoExternalNumber = {
	/** Phone number to which the call is forwarded. In addition to common [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format, the following number patterns are supported: 11xxxxxxxxxxx, 444xxxxxxxxxxx, 616xxxxxxxxxxx, 1700yyyy; where `xxxxxxxxxxx` is a phone number in e.164 format (without… */
	phoneNumber?: string | null;
};

/** Specifies behavior for the missed call scenario. Returned only if `enabled` parameter of a voicemail is set to 'false' */
export type RingCentralMissedCallInfo = {
	/** Specifies the action that should be executed on a missed call. It can either be playing greeting message and disconnection, or sending call to a calling group. If 'ConnectToExtension' is set, then calling group extension should be specified */
	actionType?: string | null;
	extension?: RingCentralMissedCallExtensionInfo | null;
};

export type RingCentralMissedCallsInfo = {
	/** Email notification flag */
	notifyByEmail?: boolean | null;
	/** SMS notification flag */
	notifyBySms?: boolean | null;
	/** List of recipient email addresses for missed call notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedEmailAddresses?: Array<string> | null;
	/** List of recipient phone numbers for missed call notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedSmsEmailAddresses?: Array<string> | null;
};

export type RingCentralMobileDeliveryMode =
	RingCentralMobileDeliveryModeRequest & {
		/** Specifies if notification messages will be encrypted or not. */
		encryption?: boolean | null;
	};

export type RingCentralMobileDeliveryModeRequest = {
	/** The transport type for this subscription, or the channel by which an app should be notified of an event */
	transportType?: string | null;
	/** Certificate name for mobile notification transports */
	certificateName?: string | null;
	/** Device instance ID for mobile notification transports */
	registrationId?: string | null;
};

/** HardPhone model information */
export type RingCentralModelInfo = {
	/** Internal identifier of a HardPhone device model */
	id?: string | null;
	/** Device name */
	name?: string | null;
	/** Add-ons description */
	addons?: Array<RingCentralAddonInfo> | null;
	deviceClass?: string | null;
	/** Device feature or multiple features supported */
	features?: Array<RingCentralDeviceFeatureEnum> | null;
	/** Max supported count of phone lines */
	lineCount?: number | null;
};

export type RingCentralNetworkInfo = {
	/** Internal identifier of a network */
	id?: string | null;
	/** Link to a network resource */
	uri?: string | null;
	name?: string | null;
	site?: RingCentralAutomaticLocationUpdatesSiteInfo | null;
	publicIpRanges?: Array<RingCentralPublicIpRangeInfo> | null;
	privateIpRanges?: Array<RingCentralPrivateIpRangeInfo> | null;
};

export type RingCentralNetworksList = {
	/** Link to a networks resource */
	uri?: string | null;
	records?: Array<RingCentralNetworkInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralNonEnumeratedPagingModel = {
	/** Current page size, describes how many items are in each page. Matches "perPage" parameter from the request. */
	perPage?: number | null;
	/** Current page token. May be omitted if result is empty (because non-existent page was specified or perPage=0 was requested) */
	pageToken?: string | null;
	/** A page token to be used to fetch the next page of the result set. May be omitted if the current page is the last one. */
	nextPageToken?: string | null;
	/** A page token to be used to fetch the previous page of the result set. May be omitted if the current page is the first one or if the result set does not support backward navigation. */
	previousPageToken?: string | null;
	/** A page token to be used to fetch the first page of the result set. */
	firstPageToken?: string | null;
};

/** Notification delivery transport information */
export type RingCentralNotificationDeliveryMode =
	| RingCentralWebhookDeliveryMode
	| RingCentralMobileDeliveryMode
	| RingCentralPubNubDeliveryMode
	| RingCentralWebSocketDeliveryMode;

export type RingCentralNotificationSettings = {
	/** Canonical URI of notifications settings resource */
	uri?: string | null;
	/** List of extensions specified as email notification recipients. Returned only for call queues where queue managers are assigned as user extensions. */
	emailRecipients?: Array<RingCentralEmailRecipientInfo> | null;
	/** List of notification recipient email addresses */
	emailAddresses?: Array<string> | null;
	/** Specifies if managers' emails are included in the list of emails to which notifications are sent */
	includeManagers?: boolean | null;
	/** List of notification recipient email addresses */
	smsEmailAddresses?: Array<string> | null;
	/** Specifies notifications settings mode. If `true` then advanced mode is on, it allows using different emails and/or phone numbers for each notification type. If `false` then basic mode is on. Advanced mode settings are returned in both modes, if specified once, but if basic mode is switched on,… */
	advancedMode?: boolean | null;
	voicemails?: RingCentralVoicemailsInfo | null;
	inboundFaxes?: RingCentralInboundFaxesInfo | null;
	outboundFaxes?: RingCentralOutboundFaxesInfo | null;
	inboundTexts?: RingCentralInboundTextsInfo | null;
	missedCalls?: RingCentralMissedCallsInfo | null;
};

export type RingCentralOnDemandResource = {
	/** Flag for controlling OnDemand Call Recording settings */
	enabled?: boolean | null;
	/** Retention period of a call recording, the default value is 90 days */
	retentionPeriod?: number | null;
};

/** Site Fax/SMS recipient (operator) reference. Multi-level IVR should be enabled */
export type RingCentralOperatorInfo = {
	/** Internal identifier of an operator */
	id?: string | null;
	/** Link to an operator resource */
	uri?: string | null;
	/** Extension number (pin) */
	extensionNumber?: string | null;
	/** Operator extension user full name */
	name?: string | null;
};

/** Represents a failure of adding opt-out / opt-in. A pair of a recipient phone number and an error message */
export type RingCentralOptOutBulkAssignFailedEntry = {
	/** A recipient phone number */
	to?: string | null;
	/** An error happened on adding opt-out / opt-in */
	errorMessage?: string | null;
};

/** The results of adding opt-outs and opt-ins */
export type RingCentralOptOutBulkAssignResponse = {
	/** Contains successful and failed opt-ins */
	optIns?: {
		/** Recipients' phone numbers which opt-ins were successfully added for. */
		successful?: Array<string> | null;
		/** Recipients' phone numbers which opt-ins were failed to be added for. Plus, error messages */
		failed?: Array<RingCentralOptOutBulkAssignFailedEntry> | null;
	} | null;
	/** Contains successful and failed opt-outs */
	optOuts?: {
		/** Recipients' phone numbers which opt-outs were successfully added for. */
		successful?: Array<string> | null;
		/** Recipients' phone numbers which opt-outs were failed to be added for. Plus, error messages */
		failed?: Array<RingCentralOptOutBulkAssignFailedEntry> | null;
	} | null;
};

/** The list of opt outs */
export type RingCentralOptOutListResponse = {
	/** List of individual opt-out number records */
	records?: Array<RingCentralOptOutResponse> | null;
	paging?: RingCentralPagingResource | null;
};

/** Opt-out record */
export type RingCentralOptOutResponse = {
	/** Phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format from which the recipient has opted out */
	from?: string | null;
	/** Phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format which is opted out */
	to?: string | null;
	/** Status of a phone number */
	status?: string | null;
	source?: string | null;
};

/** Session origin details */
export type RingCentralOriginInfo = {
	/** Session origin type */
	type?: string | null;
};

/** Role assigned to participant when invite was sent or during join time (if an invite was not sent) */
export type RingCentralOriginalRoleModel = {
	originalRole?: RingCentralRcwRoleEnum | null;
};

export type RingCentralOutboundFaxesInfo = {
	/** Email notification flag */
	notifyByEmail?: boolean | null;
	/** SMS notification flag */
	notifyBySms?: boolean | null;
	/** List of recipient email addresses for outbound fax notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedEmailAddresses?: Array<string> | null;
	/** List of recipient phone numbers for outbound fax notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedSmsEmailAddresses?: Array<string> | null;
};

export type RingCentralOutboundProxyInfo = {
	/** Geographical region */
	region?: string | null;
	/** SIP outbound proxy */
	proxy?: string | null;
	/** SIP details for TLS (Transport Layer Security) */
	proxyTLS?: string | null;
};

/** Deprecated. Information on a call owner */
export type RingCentralOwnerInfo = {
	/** Internal identifier of an account that monitors a call */
	accountId?: string | null;
	/** Internal identifier of an extension that monitors a call */
	extensionId?: string | null;
};

export type RingCentralPackageInfo = {
	/** Billing package version */
	version?: string | null;
	/** Billing package identifier */
	id?: string | null;
};

/** Links to other pages of the current result set */
export type RingCentralPageNavigationModel = {
	firstPage?: RingCentralPageNavigationUri | null;
	nextPage?: RingCentralPageNavigationUri | null;
	previousPage?: RingCentralPageNavigationUri | null;
	lastPage?: RingCentralPageNavigationUri | null;
};

export type RingCentralPageNavigationUri = {
	/** Canonical URI to retrieve the particular page of the result set */
	uri?: string | null;
};

/** Paging information */
export type RingCentralPaging = {
	/** Current offset token */
	currentPageToken?: string | null;
	/** Next page offset token */
	nextPageToken?: string | null;
};

export type RingCentralPagingDeviceInfo = {
	/** Internal identifier of a paging device */
	id?: string | null;
	/** Link to a paging device resource */
	uri?: string | null;
	/** Name of a paging device */
	name?: string | null;
};

export type RingCentralPagingGroupExtensionInfo = {
	/** Internal identifier of a paging group user extension */
	id?: string | null;
	/** Link to a paging group user extension */
	uri?: string | null;
	/** Extension number of a paging group user */
	extensionNumber?: string | null;
	/** Name of a paging group user */
	name?: string | null;
};

export type RingCentralPagingOnlyGroupDevices = {
	/** Link to a list of devices assigned to the paging only group */
	uri?: string | null;
	/** List of paging devices assigned to this group */
	records?: Array<RingCentralPagingDeviceInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralPagingOnlyGroupUsers = {
	/** Link to a list of users allowed to page the Paging Only group */
	uri?: string | null;
	/** List of users allowed to page the Paging Only group */
	records?: Array<RingCentralPagingGroupExtensionInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

/** Pagination details */
export type RingCentralPagingResource = {
	/** Page token of the current response list */
	pageToken?: string | null;
	/** Number of records per page */
	perPage?: number | null;
	/** First page token of the current filter criteria */
	firstPageToken?: string | null;
	/** Previous page token of the current filter criteria */
	previousPageToken?: string | null;
	/** Next page token of the current filter criteria */
	nextPageToken?: string | null;
};

export type RingCentralPagingSchema = {
	page?: number | null;
	totalPages?: number | null;
	perPage?: number | null;
};

export type RingCentralParamsInfo = {
	/** Parameter name */
	name?: string | null;
	/** Parameter value */
	value?: string | null;
};

/** Call park information */
export type RingCentralParkInfo = {
	/** Call park identifier */
	id?: string | null;
};

export type RingCentralParsePhoneNumberResponse = {
	/** Canonical URI of a resource */
	uri?: string | null;
	homeCountry?: RingCentralGetCountryInfoNumberParser | null;
	/** Parsed phone numbers information */
	phoneNumbers?: Array<RingCentralPhoneNumberInfoNumberParser> | null;
};

/** Participant information */
export type RingCentralParticipant = {
	/** Participant type */
	type?: string | null;
	/** id */
	id?: string | null;
	/** Account id */
	accountId?: string | null;
	/** Extension id */
	extensionId?: string | null;
	/** Display name */
	displayName?: string | null;
	/** Caller id */
	callerId?: string | null;
	/** Pass-thru parameter in join url */
	correlationId?: string | null;
};

export type RingCentralParticipantBaseModel =
	RingCentralParticipantReducedModel & {
		email?: RingCentralRcwEmailModel | null;
		/** Boolean to indicate if the participant was blocked from Q&A */
		qnaBlocked?: boolean | null;
	};

export type RingCentralParticipantExtendedModel =
	RingCentralParticipantBaseModel & {
		/** The time (earliest) when this participant joined the session */
		joinTime?: string | null;
		/** The time (latest) when this participant left the session */
		leaveTime?: string | null;
		/** Indicates if this participant was ejected from the webinar */
		wasEjected?: boolean | null;
		/** For invited participants - Invitee ID (matches Configuration API Invitee IDs) */
		inviteeId?: string | null;
		/** Registrant ID */
		registrantId?: string | null;
		/** The hash string which is unique for each unique user */
		uniqueUserHash?: string | null;
	};

export type RingCentralParticipantListResource = {
	records?: Array<RingCentralParticipantExtendedModel> | null;
	paging?: RingCentralRcwPagingModel | null;
};

export type RingCentralParticipantReducedModel = RingCentralRcwResourceIdModel &
	RingCentralRcwBaseContactModel &
	RingCentralRcwRoleAttributeModel &
	RingCentralOriginalRoleModel &
	RingCentralRcwLinkedUserModel &
	RingCentralAvatarOwnerModel &
	RingCentralParticipantTypeModel;

export type RingCentralParticipantTypeModel = {
	/** The type of the participant specified in invite or determined at join time */
	type?: string | null;
};

export type RingCentralPartyInfo = {
	/** Phone number of a party */
	phoneNumber?: string | null;
	/** Displayed name of a party */
	name?: string | null;
	/** Internal identifier of a device */
	deviceId?: string | null;
	/** Internal identifier of an extension */
	extensionId?: string | null;
};

export type RingCentralPartySuperviseResponse = {
	from?: RingCentralPartyInfo | null;
	to?: RingCentralPartyInfo | null;
	/** Direction of a call */
	direction?: string | null;
	/** Internal identifier of a party that monitors a call */
	id?: string | null;
	/** Internal identifier of an account that monitors a call */
	accountId?: string | null;
	/** Internal identifier of an extension that monitors a call */
	extensionId?: string | null;
	/** Specifies if a call party is muted */
	muted?: boolean | null;
	owner?: RingCentralOwnerInfo | null;
	/** Specifies if a device is stand-alone */
	standAlone?: boolean | null;
	status?: RingCentralCallStatusInfo | null;
};

/** Peer session/party details. Valid in 'Gone' state of a call */
export type RingCentralPeerInfo = {
	sessionId?: string | null;
	telephonySessionId?: string | null;
	partyId?: string | null;
};

export type RingCentralPermissionCategoryCollectionResource = {
	uri?: string | null;
	records?: Array<RingCentralPermissionCategoryResource> | null;
	paging?: RingCentralEnumeratedPagingModel | null;
	navigation?: RingCentralPageNavigationModel | null;
};

export type RingCentralPermissionCategoryIdResource = {
	uri?: string | null;
	id?: string | null;
};

export type RingCentralPermissionCategoryResource = {
	uri?: string | null;
	id?: string | null;
	displayName?: string | null;
	description?: string | null;
};

export type RingCentralPermissionCollectionResource = {
	uri?: string | null;
	records?: Array<RingCentralPermissionResource> | null;
	paging?: RingCentralEnumeratedPagingModel | null;
	navigation?: RingCentralPageNavigationModel | null;
};

export type RingCentralPermissionIdResource = {
	uri?: string | null;
	id?: string | null;
	/** Site compatibility flag set for permission */
	siteCompatible?: string | null;
	/** Specifies if the permission is editable on UI (if set to `true`) or not (if set to `false`) */
	readOnly?: boolean | null;
	/** Specifies if the permission can be assigned by the account administrator */
	assignable?: boolean | null;
	permissionsCapabilities?: RingCentralPermissionsCapabilities | null;
};

/** Admin permission */
export type RingCentralPermissionInfoAdmin = {
	/** Specifies if a permission is enabled or not */
	enabled?: boolean | null;
};

/** International Calling permission */
export type RingCentralPermissionInfoInt = {
	/** Specifies if a permission is enabled or not */
	enabled?: boolean | null;
};

export type RingCentralPermissionResource = {
	uri?: string | null;
	id?: string | null;
	displayName?: string | null;
	description?: string | null;
	assignable?: boolean | null;
	readOnly?: boolean | null;
	/** Site compatibility flag set for permission */
	siteCompatible?: string | null;
	category?: RingCentralPermissionCategoryIdResource | null;
	includedPermissions?: Array<RingCentralPermissionIdResource> | null;
};

/** Advanced permissions capabilities. Returned if `advancedPermissions` query parameter is set to `true`. */
export type RingCentralPermissionsCapabilities = {
	/** Specifies whether the user is enabled with the listed permission or not */
	enabled?: boolean | null;
	/** Specifies if the user can manage the listed permission and is allowed to enable it on other users */
	manageEnabled?: boolean | null;
	/** Specifies if the users who were enabled with the listed permission can grant it further to other users */
	grantEnabled?: boolean | null;
};

export type RingCentralPersonalContactResource = {
	/** Canonical URI of a contact */
	uri?: string | null;
	/** This property has a special meaning only on Address Book Sync (e.g. a contact can be `Deleted`). For simple contact list reading it has always the default value - `Alive` */
	availability?: string | null;
	/** Email of a contact */
	email?: string | null;
	/** Internal identifier of availability contact */
	id?: number | null;
	/** Notes for a contact */
	notes?: string | null;
	/** Company name of a contact */
	company?: string | null;
	/** First name of a contact */
	firstName?: string | null;
	/** Last name of a contact */
	lastName?: string | null;
	/** Job title of a contact */
	jobTitle?: string | null;
	/** Date of birth of a contact */
	birthday?: string | null;
	/** The contact home page URL */
	webPage?: string | null;
	/** Middle name of a contact */
	middleName?: string | null;
	/** Nick name of a contact */
	nickName?: string | null;
	/** Second email of a contact */
	email2?: string | null;
	/** Third email of a contact */
	email3?: string | null;
	/** Home phone number of a contact in e.164 (with "+") format */
	homePhone?: string | null;
	/** Second home phone number of a contact in e.164 (with "+") format */
	homePhone2?: string | null;
	/** Business phone of the contact in e.164 (with "+") format */
	businessPhone?: string | null;
	/** Second business phone of a contact in e.164 (with "+") format */
	businessPhone2?: string | null;
	/** Mobile phone of a contact in e.164 (with "+") format */
	mobilePhone?: string | null;
	/** Business fax number of a contact in e.164 (with "+") format */
	businessFax?: string | null;
	/** Company number of a contact in e.164 (with "+") format */
	companyPhone?: string | null;
	/** Phone number of a contact assistant in e.164 (with "+") format */
	assistantPhone?: string | null;
	/** Car phone number of a contact in e.164 (with "+") format */
	carPhone?: string | null;
	/** Other phone number of a contact in e.164 (with "+") format */
	otherPhone?: string | null;
	/** Other fax number of a contact in e.164 (with "+") format */
	otherFax?: string | null;
	/** Callback phone number of a contact in e.164 (with "+") format */
	callbackPhone?: string | null;
	businessAddress?: RingCentralContactAddressInfo | null;
	homeAddress?: RingCentralContactAddressInfo | null;
	otherAddress?: RingCentralContactAddressInfo | null;
	/** Contact ringtone. Max number of symbols is 64 */
	ringtoneIndex?: string | null;
};

/** The type of phone line */
export type RingCentralPhoneLineTypeEnum = string;

export type RingCentralPhoneLinesInfo = {
	/** Internal identifier of a phone line */
	id?: string | null;
	lineType?: RingCentralPhoneLineTypeEnum | null;
	phoneInfo?: RingCentralPhoneNumberInfoIntId | null;
	emergencyAddress?: RingCentralEmergencyAddress | null;
};

/** Brief information on a phone number country */
export type RingCentralPhoneNumberCountryInfo = {
	/** Internal identifier of a home country */
	id?: string | null;
	/** Canonical URI of a home country */
	uri?: string | null;
	/** Official name of a home country */
	name?: string | null;
};

/** Phone number in e.164 format (with '+' prefix) */
export type RingCentralPhoneNumberE164 = string;

/** Internal unique identifier of a phone number */
export type RingCentralPhoneNumberId = string;

export type RingCentralPhoneNumberInfoConferencing = {
	country?: RingCentralCountryInfoShortModel | null;
	/** The value should be `true` if the number is default for the conference. Default conference number is a domestic number that can be set by user (otherwise it is set by the system). Only one default number per country is allowed */
	default?: boolean | null;
	/** The value should be `true` if any greeting message is played on this number */
	hasGreeting?: boolean | null;
	/** Location (city, region, state) of a conference phone number */
	location?: string | null;
	/** Dial-in phone number to connect to a conference */
	phoneNumber?: string | null;
	/** Indicates if the number is 'premium' (account phone number with the `ConferencingNumber` usageType) */
	premium?: boolean | null;
};

/** Phone number information */
export type RingCentralPhoneNumberInfoIntId = {
	/** Internal identifier of a phone number */
	id?: number | null;
	country?: RingCentralPhoneNumberCountryInfo | null;
	extension?: RingCentralDeviceProvisioningExtensionInfo | null;
	/** Custom user-defined name of a phone number, if any */
	label?: string | null;
	/** Location (City, State). Filled for local US numbers */
	location?: string | null;
	/** Payment type. 'External' is returned for forwarded numbers which are not terminated in the RingCentral phone system */
	paymentType?: string | null;
	/** Phone number */
	phoneNumber?: string | null;
	/** Status of a phone number. If the value is 'Normal', the phone number is ready to be used. Otherwise, it is an external number not yet ported to RingCentral */
	status?: string | null;
	/** Phone number type */
	type?: string | null;
	/** Usage type of the phone number */
	usageType?: string | null;
};

export type RingCentralPhoneNumberInfoNumberParser = {
	/** Original phone number string as it was passed in the request */
	originalString?: string | null;
	country?: RingCentralGetCountryInfoNumberParser | null;
	/** Area code of location. The portion of the [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) number that identifies a specific geographic region/numbering area of the national numbering plan (NANP); that can be summarized as `NPA-NXX-xxxx` and covers Canada, the United States, parts of the… */
	areaCode?: string | null;
	/** Dialing format of a phone number */
	dialable?: string | null;
	/** Phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format */
	e164?: string | null;
	/** The formatted phone number string in international format */
	formattedInternational?: string | null;
	/** The formatted phone number string in domestic format */
	formattedNational?: string | null;
	/** Indicates if the number is in a special format (for example N11 code)' */
	special?: boolean | null;
	/** Phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format without plus sign ('+') */
	normalized?: string | null;
	/** Indicates if the number is toll free */
	tollFree?: boolean | null;
	/** Sub-Address. The portion of the number that identifies a subscriber into the subscriber internal (non-public) network. */
	subAddress?: string | null;
	/** Subscriber number. The portion of the [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) number that identifies a subscriber in a network or numbering area. */
	subscriberNumber?: string | null;
	/** DTMF (Dual Tone Multi-Frequency) postfix */
	dtmfPostfix?: string | null;
};

export type RingCentralPhoneNumberResource = {
	formattedPhoneNumber?: string | null;
	phoneNumber?: string | null;
	type?: string | null;
	/** Custom user name of a phone number, if any */
	label?: string | null;
	/** Usage type of phone number */
	usageType?: string | null;
	/** Specifies if a phone number should be hidden or not */
	hidden?: boolean | null;
	/** Specifies if the number is primary, i.e. displayed as 'main number' and called by default */
	primary?: boolean | null;
};

/** Status of a phone number. If the value is 'Normal', the phone number is ready to be used. Otherwise, it is an external number not yet ported to RingCentral */
export type RingCentralPhoneNumberStatus = string;

/** Indicates if a number is toll or toll-free */
export type RingCentralPhoneNumberTollType = string;

/** Type of phone number */
export type RingCentralPhoneNumberType = string | null;

/** Usage type of phone number */
export type RingCentralPhoneNumberUsageType = string;

/** Type of messages to be collected */
export type RingCentralPicMessageTypeEnum = string;

/** Payment type. 'External' is returned for forwarded numbers which are not terminated in the RingCentral phone system */
export type RingCentralPlatformPaymentType = string;

/** Postal address/location */
export type RingCentralPostalAddress = {
	/** Street address */
	street?: string | null;
	/** Street address (2nd line) */
	street2?: string | null;
	/** City name */
	city?: string | null;
	/** State or province information in the target country */
	state?: string | null;
	/** Postal code in the target country */
	zip?: string | null;
	/** ISO-3166-1 2-letter country code (alpha2) */
	country?: string | null;
};

/** Call queue information */
export type RingCentralPresenceCallQueueInfo = {
	/** Internal identifier of a call queue */
	id?: string | null;
	/** Name of a call queue */
	name?: string | null;
	/** Extension number of a call queue */
	extensionNumber?: string | null;
	/** Flag allow members to change their queue status */
	editableMemberStatus?: boolean | null;
};

export type RingCentralPresenceInfoResponse = {
	/** Link to the presence resource */
	uri?: string | null;
	userStatus?: string | null;
	dndStatus?: string | null;
	message?: string | null;
	allowSeeMyPresence?: boolean | null;
	/** Configures the user presence visibility. When the `allowSeeMyPresence` parameter is set to `true`, the following visibility options are supported via this parameter - All, None, PermittedUsers */
	callerIdVisibility?: string | null;
	ringOnMonitoredCall?: boolean | null;
	pickUpCallsOnHold?: boolean | null;
	activeCalls?: Array<RingCentralActiveCallInfo> | null;
	extension?: RingCentralGetPresenceExtensionInfo | null;
	/** Meetings presence status */
	meetingStatus?: string | null;
	/** Telephony presence status. Returned if telephony status is changed */
	telephonyStatus?: string | null;
	/** Aggregated presence status, calculated from a number of sources */
	presenceStatus?: string | null;
};

/** Information on navigation */
export type RingCentralPresenceNavigationInfo = {
	firstPage?: RingCentralPresenceNavigationInfoURI | null;
	nextPage?: RingCentralPresenceNavigationInfoURI | null;
	previousPage?: RingCentralPresenceNavigationInfoURI | null;
	lastPage?: RingCentralPresenceNavigationInfoURI | null;
};

/** Canonical URI for the corresponding page of the list */
export type RingCentralPresenceNavigationInfoURI = {
	uri?: string | null;
};

/** Information on paging */
export type RingCentralPresencePagingInfo = {
	/** The current page number. 1-indexed, so the first page is 1 by default. May be omitted if result is empty (because non-existent page was specified or perPage=0 was requested) */
	page?: number | null;
	/** Current page size, describes how many items are in each page. Default value is 100. Maximum value is 1000. If perPage value in the request is greater than 1000, the maximum value (1000) is applied */
	perPage?: number | null;
	/** The zero-based number of the first element on the current page. Omitted if the page is omitted or result is empty */
	pageStart?: number | null;
	/** The zero-based index of the last element on the current page. Omitted if the page is omitted or result is empty */
	pageEnd?: number | null;
	/** The total number of pages in a dataset. May be omitted for some resources due to performance reasons */
	totalPages?: number | null;
	/** The total number of elements in a dataset. May be omitted for some resource due to performance reasons */
	totalElements?: number | null;
};

export type RingCentralPresetInfo = {
	/** Link to a greeting resource */
	uri?: string | null;
	/** Internal identifier of a greeting */
	id?: string | null;
	/** Name of a greeting */
	name?: string | null;
};

/** Primary call session information. Supported for Call Queues only */
export type RingCentralPrimaryCQInfo = {
	/** Call information to be displayed as 'Line 1' for a call queue call session */
	type?: string | null;
	/** Call information value */
	value?: string | null;
};

export type RingCentralPrivateIpRangeInfo = {
	id?: string | null;
	startIp?: string | null;
	endIp?: string | null;
	/** Network name */
	name?: string | null;
	emergencyAddress?: RingCentralCommonEmergencyLocationAddressInfo | null;
	/** Emergency response location (address) internal identifier. Only one of a pair `emergencyAddress` or `emergencyLocationId` should be specified, otherwise an error is returned */
	emergencyLocationId?: string | null;
	matched?: boolean | null;
	emergencyLocation?: RingCentralEmergencyLocationInfo | null;
};

/** Information on profile image */
export type RingCentralProfileImageInfo = {
	/** Link to a profile image. If an image is not uploaded for an extension, only `uri` is returned */
	uri?: string | null;
	/** Identifier of an image */
	etag?: string | null;
	/** Date/time when an image was last updated, in ISO 8601 format, for example 2016-03-10T18:07:52.534Z */
	lastModified?: string | null;
	/** The type of image */
	contentType?: string | null;
	/** List of URIs to profile images in different dimensions */
	scales?: Array<RingCentralProfileImageInfoURI> | null;
};

export type RingCentralProfileImageInfoURI = {
	uri?: string | null;
};

export type RingCentralPromptInfo = {
	/** Internal identifier of a prompt */
	uri?: string | null;
	/** Link to a prompt metadata */
	id?: string | null;
	/** Type of prompt media content */
	contentType?: string | null;
	/** Link to a prompt media content */
	contentUri?: string | null;
	/** Name of a prompt */
	filename?: string | null;
};

/** For 'TextToSpeech' mode only. Prompt language metadata */
export type RingCentralPromptLanguageInfo = {
	/** Link to a prompt language */
	uri?: string | null;
	/** Internal identifier of a language */
	id?: string | null;
	/** Language name */
	name?: string | null;
	/** Language locale code */
	localeCode?: string | null;
};

export type RingCentralPronouncedNameInfo = {
	/** The method used to pronounce the user's name: - `Default` - default extension name; first and last name specified in user's profile are pronounced using text-to-speech; - `TextToSpeech` - custom text specified by a user pronounced using text-to-speech; - `Recorded` - custom audio uploaded by a… */
	type?: string | null;
	/** Custom text (for `TextToSpeech` type only) */
	text?: string | null;
	prompt?: RingCentralPronouncedNamePromptInfo | null;
};

export type RingCentralPronouncedNamePromptInfo = {
	id?: string | null;
	/** Link to a prompt resource */
	contentUri?: string | null;
	/** Content media type */
	contentType?: string | null;
};

/** Site data. If multi-site feature is turned on for an account, then ID of a site must be specified. In order to assign a wireless point to the main site (company) the site ID should be set to `main-site` */
export type RingCentralProvisioningSiteInfo = {
	/** Internal identifier of a site */
	id?: string | null;
	/** Link to a site resource */
	uri?: string | null;
	/** Name of a site */
	name?: string | null;
	/** Site code value. Returned only if specified */
	code?: string | null;
};

export type RingCentralPubNubDeliveryMode =
	RingCentralPubNubDeliveryModeRequest & {
		/** PubNub channel name */
		address?: string | null;
		/** (Only for a "PubNub" transport, returned only if `encryption` is `true`) Encryption algorithm used */
		encryptionAlgorithm?: string | null;
	};

export type RingCentralPubNubDeliveryModeRequest = {
	/** The transport type for this subscription, or the channel by which an app should be notified of an event */
	transportType?: string | null;
	/** Optional. Specifies if notification messages will be encrypted or not. Please note that for some event filters (e.g. presence) encryption is mandatory and `false` value provided by caller will be ignored. */
	encryption?: boolean | null;
};

export type RingCentralPublicIpRangeInfo = {
	id?: string | null;
	startIp?: string | null;
	endIp?: string | null;
	matched?: boolean | null;
};

export type RingCentralPunctuateApiOutput = {
	status?: string | null;
	response?: RingCentralPunctuateApiResponse | null;
};

export type RingCentralPunctuateApiResponse =
	| RingCentralPunctuateOutput
	| RingCentralCaiErrorResponse;

export type RingCentralPunctuateOutput = {
	texts?: Array<string> | null;
};

/** Queue settings applied for department (call queue) extension type, with the 'AgentQueue' value specified as a call handling action */
export type RingCentralQueueInfo = {
	/** Specifies how calls are transferred to group members */
	transferMode?: string | null;
	/** Call transfer information */
	transfer?: Array<RingCentralTransferInfo> | null;
	/** Specifies the type of action to be taken if: members are available but no one answers, or all members are busy/unavailable. This option is available for Business hours only. For simultaneous transfer mode only 'WaitPrimaryMembers' and 'WaitPrimaryAndOverflowMembers' are supported */
	noAnswerAction?: string | null;
	/** Information on a call forwarding rule */
	fixedOrderAgents?: Array<RingCentralFixedOrderAgents> | null;
	/** Connecting audio interruption mode */
	holdAudioInterruptionMode?: string | null;
	/** Connecting audio interruption message period in seconds */
	holdAudioInterruptionPeriod?: number | null;
	/** Specifies the type of action to be taken after the hold time (waiting for an available call queue member) expires. If 'TransferToExtension' option is selected, the extension specified in `transfer` field is used. The default value is `Voicemail` */
	holdTimeExpirationAction?: string | null;
	/** Maximum time in seconds to wait for a call queue member before trying the next member */
	agentTimeout?: number | null;
	/** Minimum post-call wrap up time in seconds before agent status is automatically set; the value range is from 0 to 300 sec. */
	wrapUpTime?: number | null;
	/** Maximum hold time in seconds to wait for an available call queue member */
	holdTime?: number | null;
	/** Maximum count of callers on hold; the limitation is 25 callers */
	maxCallers?: number | null;
	/** Specifies the type of action to be taken if count of callers on hold exceeds the supported maximum */
	maxCallersAction?: string | null;
	unconditionalForwarding?: Array<RingCentralUnconditionalForwardingInfo> | null;
};

/** Queue opportunities data for the specified grouping */
export type RingCentralQueueOpportunities = {
	valueType?: RingCentralValueType | null;
	/** Value for queue opportunities */
	values?: number | null;
};

export type RingCentralQueueShortInfoResource = {
	/** Call queue extension identifier */
	id?: string | null;
	/** Call queue name (read-only) */
	name?: string | null;
};

export type RingCentralRangesInfo = {
	/** Beginning timestamp of the range in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), for example *2018-10-29T14:00:00*, *2018-10-29T14:00:00Z*, *2018-10-29T14:00:00+0100* */
	from?: string | null;
	/** Ending timestamp of the range in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), for example *2018-10-29T14:00:00*, *2018-10-29T14:00:00Z*, *2018-10-29T14:00:00+0100* */
	to?: string | null;
};

export type RingCentralRcwBaseContactModel = {
	/** First (given) name */
	firstName?: string | null;
	/** Last (family) name */
	lastName?: string | null;
};

export type RingCentralRcwDomainUserModel = RingCentralRcwUserModel & {
	/** Identity domain */
	domain?: string | null;
};

/** User's contact email */
export type RingCentralRcwEmailModel = string;

export type RingCentralRcwImmutableResourceIdModel = {
	/** Internal object ID */
	id?: string | null;
};

/** The type of the webinar invitee */
export type RingCentralRcwInviteeTypeEnum = string;

/** The internal IDs of RC-authenticated users. */
export type RingCentralRcwLinkedUserModel = {
	linkedUser?: RingCentralRcwDomainUserModel | null;
};

export type RingCentralRcwPagingForwardModel = {
	/** Number of items per page */
	perPage?: number | null;
	/** Current page token */
	pageToken?: string | null;
	/** Next page token (absent for the last page of the result set) */
	nextPageToken?: string | null;
	/** Previous page token (absent for the first page of the result set) May be omitted if the result set does not support backward navigation. */
	previousPageToken?: string | null;
};

export type RingCentralRcwPagingModel = RingCentralRcwPagingForwardModel & {
	/** Previous page token (absent for the first page of the result set) */
	previousPageToken?: string | null;
};

export type RingCentralRcwResourceBaseModel =
	RingCentralRcwImmutableResourceIdModel & {
		/** Object creation time */
		creationTime?: string | null;
		/** Object last modification time */
		lastModifiedTime?: string | null;
	};

export type RingCentralRcwResourceIdModel = {
	/** Internal object ID */
	id?: string | null;
};

/** The attribute declaration to indicate webinar session participant/invitee role */
export type RingCentralRcwRoleAttributeModel = {
	role?: RingCentralRcwRoleEnum | null;
};

/** The role of the webinar session participant/invitee. See also: [Understanding Webinar Roles](https://support.ringcentral.com/webinar/getting-started/understanding-ringcentral-webinar-roles.html) */
export type RingCentralRcwRoleEnum = string;

/** Webinar session status */
export type RingCentralRcwSessionStatusModel = string;

export type RingCentralRcwUserModel = {
	/** User ID */
	userId?: string | null;
	/** Account ID */
	accountId?: string | null;
};

/** Reason for the feature unavailability. Returned only if `available` is set to `false` */
export type RingCentralReasonInfo = {
	/** Reason code */
	code?: string | null;
	/** Reason description */
	message?: string | null;
	permission?: string | null;
};

/** Recipient data */
export type RingCentralRecipientInfo = {
	/** Link to a voicemail recipient extension resource */
	uri?: string | null;
	/** Internal identifier of a voicemail recipient */
	id?: string | null;
};

/** Recording information */
export type RingCentralRecording = {
	/** Recording id */
	id?: string | null;
	/** Recording start time */
	startTime?: number | null;
	metadata?: RingCentralJsValue | null;
	/** Recording processing status */
	status?: string | null;
	/** Availability status */
	availabilityStatus?: string | null;
	/** During meeting AI team analyze code and after meeting finished generates text summary about this meeting */
	longSummary?: string | null;
	/** During meeting AI team analyze code and after meeting finished generates text summary about this meeting */
	shortSummary?: string | null;
	/** During meeting AI team analyze code and after meeting finished generates key words used in meeting */
	keywords?: Array<string> | null;
	/** Link to the recording file on the media host (`https://media.ringcentral.com/rcvideo/v1/recordings/...`); it needs the access token, like other media links. */
	url?: string | null;
};

export type RingCentralRecordingAdminExtendedItemModel =
	RingCentralRecordingItemExtendedModel & {
		session?: RingCentralSessionRefAdminModel | null;
	};

export type RingCentralRecordingAdminListResource = {
	records?: Array<RingCentralRecordingAdminModel> | null;
	paging?: RingCentralRcwPagingModel | null;
};

export type RingCentralRecordingAdminModel = RingCentralRecordingItemModel & {
	session?: RingCentralSessionRefAdminModel | null;
};

export type RingCentralRecordingBaseModel = {
	status?: RingCentralRecordingStatusModel | null;
	failureReason?: RingCentralApiError | null;
	/** Recording duration in seconds */
	duration?: number | null;
	shared?: RingCentralRecordingSharedStatusModel | null;
	sharedUriExpirationTime?: RingCentralRecordingSharedLinkExpiryModel | null;
};

export type RingCentralRecordingDownloadModel = {
	/** Download URI (available only for webinar host or admin) */
	downloadUri?: string | null;
	/** MIME type of the file to download. */
	downloadContentType?: string | null;
	/** Download file size in bytes */
	downloadSize?: number | null;
};

export type RingCentralRecordingExtendedModel =
	RingCentralRcwResourceBaseModel & RingCentralRecordingBaseModel;

export type RingCentralRecordingInfo = {
	/** Internal identifier of a recording resource */
	id?: string | null;
	/** True if the recording is active. False if the recording is paused. */
	active?: boolean | null;
};

export type RingCentralRecordingItemExtendedModel =
	RingCentralRecordingExtendedModel & {
		session?: RingCentralSessionRefModel | null;
	};

export type RingCentralRecordingItemModel = RingCentralRecordingModel & {
	session?: RingCentralSessionRefModel | null;
};

export type RingCentralRecordingListResource = {
	records?: Array<RingCentralRecordingItemModel> | null;
	paging?: RingCentralRcwPagingModel | null;
};

export type RingCentralRecordingModel = RingCentralRcwResourceBaseModel &
	RingCentralRecordingBaseModel;

/** Time after which recording shared link cannot be accessed by recipients. */
export type RingCentralRecordingSharedLinkExpiryModel = string | null;

/** Indicates if Host or Admin has shared a recording. Can be set to true only then recording status is 'Available'. */
export type RingCentralRecordingSharedStatusModel = boolean;

/** Recording status */
export type RingCentralRecordingStatusModel = string;

/** Recordings preferences */
export type RingCentralRecordingsPreferences = {
	everyoneCanControl?: RingCentralEveryoneCanControl | null;
	autoShared?: RingCentralAutoShared | null;
};

export type RingCentralReferenceInfo = {
	/** Non-RC identifier of an extension */
	ref?: string | null;
	/** Type of external identifier */
	type?: string | null;
	/** Primary federation admin account identifier */
	refAccId?: string | null;
};

export type RingCentralRegAnswerModel =
	| RingCentralFixedAnswerModel
	| RingCentralVariableAnswerModel;

export type RingCentralRegQuestionBaseModel = {
	/** ID of the custom question */
	questionId?: string | null;
};

export type RingCentralRegSessionModel = {
	/** ID of the session */
	id?: string | null;
	/** Status of the registration */
	registrationStatus?: string | null;
	/** The URI of the registration landing page */
	registrationPageUri?: string | null;
	/** The URI of the branding descriptor */
	brandingDescriptorUri?: string | null;
	/** The current number of registrants */
	registrantCount?: number | null;
	/** Indicates that there are non-test registrants */
	hasRealRegistrants?: boolean | null;
	/** Sequence number for iCalendar email attachments */
	icalendarSequence?: number | null;
	settings?: {
		/** The maximum number of registrants which forces closing the registration (0 means "off"). */
		autoCloseLimit?: number | null;
		/** Indicates that emails to registrants should be suppressed (should be supported by external party) */
		suppressEmails?: boolean | null;
		/** Indicates that registration digest should be sent to host. */
		registrationDigestEnabled?: boolean | null;
		/** Indicates that registrants are allowed to join from multiple devices. */
		preventMultipleDeviceJoins?: boolean | null;
		/** Indicates that work email address is required for registration. */
		workEmailRequired?: boolean | null;
		/** Indicates that recording will be shown after the webinar and in emails. */
		viewRecording?: boolean | null;
		/** Duration of on-demand webinar. The default value can only be used if the session is on demand. */
		onDemandDuration?: string | null;
		/** Indicates that recording exists for the session. */
		recordingExist?: boolean | null;
	} | null;
};

/** Information on a language set as regional */
export type RingCentralRegionalLanguageInfo = {
	/** Internal identifier of a language set as regional */
	id?: string | null;
	/** Localization code of a language set as regional */
	localeCode?: string | null;
	/** Official name of a language set as regional */
	name?: string | null;
};

/** Regional data (timezone, home country, language) of an extension/account. The default is Company (Auto-Receptionist) settings */
export type RingCentralRegionalSettings = {
	homeCountry?: RingCentralCountryInfoShortModel | null;
	timezone?: RingCentralTimezoneInfo | null;
	language?: RingCentralRegionalLanguageInfo | null;
	greetingLanguage?: RingCentralGreetingLanguageInfo | null;
	formattingLocale?: RingCentralFormattingLocaleInfo | null;
	/** Time format setting. The default value is '12h' = ['12h', '24h'] */
	timeFormat?: string | null;
};

export type RingCentralRegistrantBaseModel =
	RingCentralRegistrantMinimalModel & {
		/** Visitor ID passed from registration page */
		visitorId?: string | null;
		/** ID of a registrant passed from external system */
		externalId?: string | null;
		/** Registration time (can be earlier than "creationTime" due to indirect persistence) */
		registrationTime?: string | null;
		/** IP address of the registrant's user agent */
		ipAddress?: string | null;
		/** Registration channel source (coming from registration URI) */
		source?: string | null;
		/** ID of session participant (from Runtime Service - if this registrant attended the webinar) */
		participantId?: string | null;
	};

export type RingCentralRegistrantBaseModelWithQuestionnaire =
	RingCentralRegistrantBaseModel & {
		/** Answers on custom registration questions */
		questionnaire?: Array<RingCentralRegAnswerModel> | null;
	};

export type RingCentralRegistrantListResource = {
	records?: Array<RingCentralRegistrantModelWithQuestionnaire> | null;
	paging?: RingCentralRcwPagingForwardModel | null;
};

export type RingCentralRegistrantMinimalModel =
	RingCentralRcwBaseContactModel & {
		email?: RingCentralRcwEmailModel | null;
		/** Indicates if the registrant was registered to on-demand webinar */
		registeredPostWebinar?: boolean | null;
	};

export type RingCentralRegistrantModelResponsePostWithQuestionnaire =
	RingCentralRegistrantModelWithQuestionnaire & {
		/** Sequence number for iCalendar email attachments */
		icalendarSequence?: number | null;
	};

export type RingCentralRegistrantModelWithQuestionnaire =
	RingCentralRcwResourceBaseModel &
		RingCentralRegistrantBaseModelWithQuestionnaire;

/** The rejected recipient details */
export type RingCentralRejectedRecipientResponseResource = {
	/** The index of the messages list in the send batch request where the invalid recipient was found */
	index?: number | null;
	/** The invalid recipient number as found in the request */
	to?: Array<string> | null;
	/** The error code */
	errorCode?: string | null;
	/** The description of the error */
	description?: string | null;
};

export type RingCentralRemoveLineResponse = {
	/** Internal identifier of a source device */
	id?: string | null;
	/** Device type */
	type?: string | null;
	/** The display name of a source device */
	name?: string | null;
	/** Serial number of a device (HardPhone) */
	serial?: string | null;
};

export type RingCentralReplyParty = {
	/** Internal identifier of a party */
	id?: string | null;
	status?: RingCentralCallStatusInfo | null;
	/** Specifies if a call participant is muted or not. **Note:** If a call is also controlled via Hard phone or RingCentral App (not only through the API by calling call control methods) then it cannot be fully muted/unmuted via API only, in this case the action should be duplicated via Hard phone/RC… */
	muted?: boolean | null;
	/** If `true` then the party is not connected to a session voice conference, `false` means the party is connected to other parties in a session */
	standAlone?: boolean | null;
	park?: RingCentralParkInfo | null;
	from?: RingCentralPartyInfo | null;
	to?: RingCentralPartyInfo | null;
	owner?: RingCentralOwnerInfo | null;
	/** Direction of a call */
	direction?: string | null;
};

/** Paging information */
export type RingCentralResponsePaging = {
	/** The current page number */
	page?: number | null;
	/** How many items are displayed on the page */
	perPage?: number | null;
	/** The total number of pages */
	totalPages?: number | null;
	/** The total number of items in the dataset */
	totalElements?: number | null;
};

/** RingOut status information */
export type RingCentralRingOutStatusInfo = {
	/** Status of a call */
	callStatus?: string | null;
	/** Status of a calling party */
	callerStatus?: string | null;
	/** Status of a called party */
	calleeStatus?: string | null;
};

export type RingCentralRoleIdResource = {
	uri?: string | null;
	id?: string | null;
};

export type RingCentralRoleResource = {
	/** Link to a role resource */
	uri?: string | null;
	/** Internal identifier of a role */
	id?: string | null;
	/** Dispayed name of a role */
	displayName?: string | null;
	/** Role description */
	description?: string | null;
	/** Site compatibility of a user role */
	siteCompatible?: boolean | null;
	/** Specifies if a user role is custom */
	custom?: boolean | null;
	/** Specifies resource for permission */
	scope?: string | null;
	hidden?: boolean | null;
	lastUpdated?: string | null;
	permissions?: Array<RingCentralPermissionIdResource> | null;
};

export type RingCentralRoles = {
	/** Link to a role */
	uri?: string | null;
	/** Internal identifier of a role */
	id?: string | null;
	autoAssigned?: boolean | null;
	displayName?: string | null;
	siteCompatible?: boolean | null;
	siteRestricted?: boolean | null;
};

export type RingCentralRolesBusinessSiteResource = {
	/** Link to a business site resource */
	uri?: string | null;
	id?: string | null;
	email?: string | null;
	code?: string | null;
	name?: string | null;
	extensionNumber?: string | null;
	callerIdName?: string | null;
	operator?: RingCentralBasicExtensionInfoResource | null;
	regionalSettings?: RingCentralRolesRegionalSettingsResource | null;
	businessAddress?: RingCentralContactAddressInfoResource | null;
};

export type RingCentralRolesCollectionResource = {
	uri?: string | null;
	records?: Array<RingCentralRoleResource> | null;
	paging?: RingCentralEnumeratedPagingModel | null;
	navigation?: RingCentralPageNavigationModel | null;
};

export type RingCentralRolesCountryResource = {
	uri?: string | null;
	id?: string | null;
	name?: string | null;
	isoCode?: string | null;
	callingCode?: string | null;
	emergencyCalling?: boolean | null;
	numberSelling?: boolean | null;
	loginAllowed?: boolean | null;
	freeSoftphoneLine?: boolean | null;
	signupAllowed?: boolean | null;
};

export type RingCentralRolesLanguageResource = {
	id?: string | null;
	name?: string | null;
	localeCode?: string | null;
};

export type RingCentralRolesRegionalSettingsResource = {
	timezone?: RingCentralRolesTimezoneResource | null;
	homeCountry?: RingCentralRolesCountryResource | null;
	language?: RingCentralRolesLanguageResource | null;
	greetingLanguage?: RingCentralRolesLanguageResource | null;
	formattingLocale?: RingCentralRolesLanguageResource | null;
	timeFormat?: string | null;
	currency?: RingCentralCurrencyResource | null;
};

export type RingCentralRolesTimezoneResource = {
	uri?: string | null;
	id?: string | null;
	name?: string | null;
	description?: string | null;
	bias?: string | null;
};

/** Schedule when an answering rule should be applied */
export type RingCentralScheduleInfo = {
	weeklyRanges?: RingCentralWeeklyScheduleInfo | null;
	/** Specific data ranges */
	ranges?: Array<RingCentralRangesInfo> | null;
	/** The user's schedule specified for business hours or after hours; it can also be set/retrieved calling the corresponding method */
	ref?: string | null;
};

/** Schedule when an answering rule is applied */
export type RingCentralScheduleInfoUserBusinessHours = {
	weeklyRanges?: RingCentralWeeklyScheduleInfo | null;
};

export type RingCentralScimAuthenticationScheme = {
	description?: string | null;
	documentationUri?: string | null;
	name?: string | null;
	specUri?: string | null;
	primary?: boolean | null;
};

export type RingCentralScimBulkSupported = {
	maxOperations?: number | null;
	maxPayloadSize?: number | null;
	supported?: boolean | null;
};

export type RingCentralScimEmail = {
	type?: string | null;
	value?: string | null;
};

export type RingCentralScimEnterpriseUser = {
	department?: string | null;
};

export type RingCentralScimFilterSupported = {
	maxResults?: number | null;
	supported?: boolean | null;
};

/** Resource metadata */
export type RingCentralScimMeta = {
	created?: string | null;
	lastModified?: string | null;
	/** Resource location URI */
	location?: string | null;
	resourceType?: string | null;
};

export type RingCentralScimName = {
	familyName?: string | null;
	givenName?: string | null;
};

export type RingCentralScimPhoneNumber = {
	type?: string | null;
	value?: string | null;
};

export type RingCentralScimPhoto = {
	type?: string | null;
	value?: string | null;
};

export type RingCentralScimProviderConfig = {
	authenticationSchemes?: Array<RingCentralScimAuthenticationScheme> | null;
	bulk?: RingCentralScimBulkSupported | null;
	changePassword?: RingCentralScimSupported | null;
	etag?: RingCentralScimSupported | null;
	filter?: RingCentralScimFilterSupported | null;
	patch?: RingCentralScimSupported | null;
	schemas?: Array<string> | null;
	sort?: RingCentralScimSupported | null;
	xmlDataFormat?: RingCentralScimSupported | null;
};

export type RingCentralScimResourceTypeResponse = {
	/** Unique resource type ID, same value as the "name" attribute */
	id?: string | null;
	/** Resource type name */
	name?: string | null;
	/** The resource type's HTTP-addressable endpoint */
	endpoint?: string | null;
	/** Description of the resource type */
	description?: string | null;
	schema?: string | null;
	schemaExtensions?: Array<RingCentralScimSchemaExtension> | null;
	meta?: RingCentralScimMeta | null;
};

export type RingCentralScimResourceTypeSearchResponse = {
	/** Resource type list */
	Resources?: Array<RingCentralScimResourceTypeResponse> | null;
	itemsPerPage?: number | null;
	schemas?: Array<string> | null;
	startIndex?: number | null;
	totalResults?: number | null;
};

export type RingCentralScimSchemaAttribute = {
	/** The name of the attribute */
	name?: string | null;
	type?: string | null;
	subAttributes?: Array<RingCentralScimSchemaAttribute> | null;
	/** A Boolean value indicating the attribute's plurality */
	multiValued?: boolean | null;
	/** The description of the attribute */
	description?: string | null;
	required?: boolean | null;
	/** A collection of suggested canonical values */
	canonicalValues?: Array<string> | null;
	caseExact?: boolean | null;
	/** Indicates the circumstances under which the value of the attribute can be (re)defined */
	mutability?: string | null;
	/** Indicates when an attribute and associated values are returned */
	returned?: string | null;
	/** Specifies how the service provider enforces uniqueness of attribute values */
	uniqueness?: string | null;
	/** Indicates the SCIM resource types that be referenced */
	referenceTypes?: Array<string> | null;
};

export type RingCentralScimSchemaExtension = {
	schema?: string | null;
	required?: boolean | null;
};

export type RingCentralScimSchemaResponse = {
	/** The unique URI of the schema */
	id?: string | null;
	/** The name of the schema */
	name?: string | null;
	/** The description of the schema */
	description?: string | null;
	attributes?: Array<RingCentralScimSchemaAttribute> | null;
	meta?: RingCentralScimMeta | null;
};

export type RingCentralScimSchemaSearchResponse = {
	/** Resource type list */
	Resources?: Array<RingCentralScimSchemaResponse> | null;
	itemsPerPage?: number | null;
	schemas?: Array<string> | null;
	startIndex?: number | null;
	totalResults?: number | null;
};

export type RingCentralScimSupported = {
	supported?: boolean | null;
};

export type RingCentralScimUserAddress = {
	country?: string | null;
	locality?: string | null;
	postalCode?: string | null;
	region?: string | null;
	streetAddress?: string | null;
	type?: string | null;
};

export type RingCentralScimUserResponse = {
	/** User status */
	active?: boolean | null;
	addresses?: Array<RingCentralScimUserAddress> | null;
	emails?: Array<RingCentralScimEmail> | null;
	/** External unique resource ID defined by provisioning client */
	externalId?: string | null;
	/** Unique resource ID defined by RingCentral */
	id?: string | null;
	name?: RingCentralScimName | null;
	phoneNumbers?: Array<RingCentralScimPhoneNumber> | null;
	photos?: Array<RingCentralScimPhoto> | null;
	schemas?: Array<string> | null;
	/** User title */
	title?: string | null;
	'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User'?: RingCentralScimEnterpriseUser | null;
	/** MUST be same as work type email address */
	userName?: string | null;
	meta?: RingCentralScimMeta | null;
};

export type RingCentralScimUserSearchResponse = {
	/** User list */
	Resources?: Array<RingCentralScimUserResponse> | null;
	itemsPerPage?: number | null;
	schemas?: Array<string> | null;
	startIndex?: number | null;
	totalResults?: number | null;
};

export type RingCentralServiceFeatureInfo = {
	/** Feature name */
	featureName?: string | null;
	/** Feature status, shows feature availability for the extension */
	enabled?: boolean | null;
};

/** Account service information, including brand, sub-brand, service plan and billing plan */
export type RingCentralServiceInfo = {
	/** Canonical URI of a service info resource */
	uri?: string | null;
	billingPlan?: RingCentralBillingPlanInfo | null;
	brand?: RingCentralBrandInfo | null;
	servicePlan?: RingCentralServicePlanInfo | null;
	targetServicePlan?: RingCentralTargetServicePlanInfo | null;
	contractedCountry?: RingCentralCountryInfoShortModel | null;
	uBrand?: RingCentralUBrandInfo | null;
};

/** Internal RC "brand" information */
export type RingCentralServiceInfoBrand = {
	/** RingCentral brand ID */
	id?: string | null;
	/** RingCentral brand name */
	name?: string | null;
};

export type RingCentralServiceInfoCountryShortModel =
	RingCentralCountryInfoBasicModel & {
		/** A ISO country code value complying with the [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. */
		isoCode?: string | null;
		/** Country calling code defined by [ITU-T](http://en.wikipedia.org/wiki/ITU-T) recommendations [E.123](http://en.wikipedia.org/wiki/E.123) and [E.164](http://en.wikipedia.org/wiki/E.164), see [Calling Codes](http://en.wikipedia.org/wiki/List_of_country_calling_codes) */
		callingCode?: string | null;
	};

/** Billing package information */
export type RingCentralServiceInfoPackage = {
	/** Billing package ID */
	id?: string | null;
	/** Billing package version */
	version?: string | null;
};

/** Information on account service plan */
export type RingCentralServiceInfoPlan = {
	/** Internal identifier of a service plan */
	id?: string | null;
	/** Name of a service plan */
	name?: string | null;
	/** Edition of a service plan */
	edition?: string | null;
	freemiumProductType?: string | null;
};

/** Account sub-brand information */
export type RingCentralServiceInfoUBrand = {
	/** Sub-brand unique ID */
	id?: string | null;
	/** Sub-brand name */
	name?: string | null;
};

/** Service Plan information (billing package, brand, etc.) */
export type RingCentralServiceInfoV2 = {
	package?: RingCentralServiceInfoPackage | null;
	brand?: RingCentralServiceInfoBrand | null;
	contractedCountry?: RingCentralServiceInfoCountryShortModel | null;
	uBrand?: RingCentralServiceInfoUBrand | null;
	servicePlan?: RingCentralServiceInfoPlan | null;
};

/** Information on account service plan */
export type RingCentralServicePlanInfo = {
	/** Internal identifier of a service plan */
	id?: string | null;
	/** Name of a service plan */
	name?: string | null;
	/** Edition of a service plan */
	edition?: string | null;
	freemiumProductType?: string | null;
};

export type RingCentralSessionBaseModel = RingCentralSessionMinimalModel & {
	/** Session scheduled start time. */
	scheduledStartTime?: string | null;
	/** The scheduled duration of the Session in seconds. */
	scheduledDuration?: number | null;
	/** IANA-compatible time zone name (see https://www.iana.org/time-zones). */
	timeZone?: string | null;
	/** Session locale code. Can't be blank or null. */
	localeCode?: string | null;
	/** The time offset (positive, in seconds) indicating how much in advance (comparing to "scheduledStartTime") panel members should join for the pre-webinar team sync */
	panelJoinTimeOffset?: number | null;
	/** The time when broadcasting started. */
	broadcastingStartTime?: string | null;
	/** The time when broadcasting ended. */
	broadcastingEndTime?: string | null;
	status?: RingCentralRcwSessionStatusModel | null;
	runtimeStatus?: RingCentralSessionRuntimeStatusModel | null;
	/** The number of participants (of all roles) who joined the webinar */
	participantCount?: number | null;
	/** The number of attendees who joined the webinar */
	attendeeCount?: number | null;
	/** Unique number of participants (of all roles) who joined the webinar */
	uniqueParticipantCount?: number | null;
	/** Unique number of attendees who joined the webinar */
	uniqueAttendeeCount?: number | null;
};

export type RingCentralSessionGeneratedModel = {
	/** The RCV bridge id */
	videoBridgeId?: string | null;
};

export type RingCentralSessionGlobalListEntry =
	RingCentralRcwResourceBaseModel & {
		webinar?: RingCentralWcsWebinarRefModel | null;
	} & RingCentralWcsSessionWithLocaleCodeModel;

export type RingCentralSessionGlobalListResource = {
	records?: Array<RingCentralSessionGlobalResource> | null;
	paging?: RingCentralRcwPagingModel | null;
};

export type RingCentralSessionGlobalResource =
	RingCentralRcwResourceBaseModel & {
		webinar?: RingCentralWebinarRefModel | null;
	} & RingCentralSessionBaseModel &
		RingCentralSessionGeneratedModel &
		RingCentralSessionRecordingModel &
		RingCentralSessionLivestreamListModel;

export type RingCentralSessionLivestreamListModel = {
	/** The list of livestreams configured for the session */
	livestreams?: Array<RingCentralSessionLivestreamMinimalModel> | null;
};

export type RingCentralSessionLivestreamMinimalModel = {
	/** Identifier of the livestream */
	livestreamId?: string | null;
	/** Name of the livestreaming service provider */
	serviceProvider?: string | null;
	livestreamStatus?: RingCentralSessionLivestreamStatusModel | null;
	previousLivestreamStatus?: RingCentralSessionLivestreamStatusModel | null;
	/** Time at which the session started to publish media to livestream service provider. */
	livestreamStartTime?: string | null;
	error?: RingCentralApiError | null;
};

/** Last known state of the livestream as notified by Webinar Livestreaming Controller Service (WLCS). Value may not be consistent with latest state, especially for livestream associated with OAuth2.0 based service providers. Thus, state must be obtained directly from WLCS */
export type RingCentralSessionLivestreamStatusModel = string;

export type RingCentralSessionMinimalModel = {
	/** Session start time. If a session hasn't been started this fields should be set to "scheduledStartTime" */
	startTime?: string | null;
	/** Session end time. If a session hasn't been finished this fields should be set to ("startTime"+"scheduledDuration") */
	endTime?: string | null;
	/** Session duration in seconds rounded up (returned if 'startTime' and 'endTime' are not empty) */
	duration?: number | null;
	/** Session title. If blank - derived from webinar title. */
	title?: string | null;
	/** User-friendly description of the Session. If blank - derived from webinar title. */
	description?: string | null;
};

export type RingCentralSessionRecordingExtendedModel = {
	recording?: RingCentralRecordingExtendedModel | null;
};

export type RingCentralSessionRecordingModel = {
	recording?: RingCentralRecordingModel | null;
};

export type RingCentralSessionRefAdminModel = RingCentralRcwResourceIdModel &
	RingCentralSessionMinimalModel & {
		webinar?: RingCentralWebinarRefModel | null;
	};

export type RingCentralSessionRefModel = RingCentralRcwResourceIdModel &
	RingCentralSessionMinimalModel & {
		webinar?: RingCentralWebinarRefModel | null;
	};

export type RingCentralSessionResource = RingCentralRcwResourceBaseModel &
	RingCentralSessionBaseModel &
	RingCentralSessionGeneratedModel &
	RingCentralSessionRecordingExtendedModel &
	RingCentralSessionLivestreamListModel;

/** Session runtime status (for 'Active' Sessions only). It is omitted (or null) if the status is not Active */
export type RingCentralSessionRuntimeStatusModel = string;

/** Initial configuration wizard state */
export type RingCentralSetupWizardStateEnum = string;

/** Initial configuration wizard state */
export type RingCentralSetupWizardStateForUpdateEnum = string;

/** SharedLines call handling action settings */
export type RingCentralSharedLinesInfo = {
	/** Number of seconds to wait before forwarding unanswered calls. The value range is 10 - 80 */
	timeout?: number | null;
};

/** Shipping address for the order. If it coincides with the Emergency Service Address, then can be omitted. By default, the same value as the emergencyServiceAddress. Multiple addresses can be specified; in case an order contains several devices, they can be delivered to different addresses */
export type RingCentralShippingAddressInfo = {
	/** Name of a primary contact person (receiver) */
	customerName?: string | null;
	/** Name of an additional contact person. Should be specified for countries except the US, Canada, the UK and Australia. */
	additionalCustomerName?: string | null;
	/** Email of a primary contact person (receiver). Should be specified for countries except the US, Canada, the UK and Australia. */
	customerEmail?: string | null;
	/** Email of an additional contact person. Should be specified for countries except the US, Canada, the UK and Australia. */
	additionalCustomerEmail?: string | null;
	/** Phone number of a primary contact person (receiver). Should be specified for countries except the US, Canada, the UK and Australia */
	customerPhone?: string | null;
	/** Phone number of an additional contact person. Should be specified for countries except the US, Canada, the UK & Australia. */
	additionalCustomerPhone?: string | null;
	/** Street address, line 1 - street address, P.O. box, company name, c/o */
	street?: string | null;
	/** Street address, line 2 - apartment, suite, unit, building, floor, etc. */
	street2?: string | null;
	/** City name */
	city?: string | null;
	/** State/province name */
	state?: string | null;
	/** Internal identifier of a state */
	stateId?: string | null;
	/** ISO code of a state */
	stateIsoCode?: string | null;
	/** Full name of a state */
	stateName?: string | null;
	/** Internal identifier of a country */
	countryId?: string | null;
	/** ISO code of a country */
	countryIsoCode?: string | null;
	/** Country name */
	country?: string | null;
	/** Full name of a country */
	countryName?: string | null;
	/** Zip code */
	zip?: string | null;
	/** National taxpayer identification number. Should be specified for Brazil (CNPJ/CPF number) and Argentina (CUIT number). */
	taxId?: string | null;
};

/** Shipping information, according to which devices (in case of HardPhone) or e911 stickers (in case of SoftPhone and OtherPhone) will be delivered to the customer */
export type RingCentralShippingInfo = {
	status?: RingCentralShippingStatus | null;
	/** Shipping carrier name. Appears only if the device status is 'Shipped' */
	carrier?: string | null;
	/** Carrier-specific tracking number. Appears only if the device status is 'Shipped' */
	trackingNumber?: string | null;
	method?: RingCentralShippingMethodInfo | null;
	address?: RingCentralShippingAddressInfo | null;
};

/** Devices shipping method. It is required if devices are ordered. Availability of different shipping methods depends on package definition. */
export type RingCentralShippingMethodIdModel = {
	/** Shipping method ID: - "1" - Ground Shipping (5-7 business days) - "2" - Expedited Shipping (2-days) - "3" - Overnight Shipping */
	id?: string | null;
};

export type RingCentralShippingMethodInfo = RingCentralShippingMethodIdModel & {
	/** Method name, corresponding to the identifier */
	name?: string | null;
};

/** Order item shipping status. It is set to `Initial` when the order is submitted. Then it is changed to `Accepted` when a distributor starts processing the order. Finally, it is changed to `Shipped` which means that the distributor has shipped the device. */
export type RingCentralShippingStatus = string;

export type RingCentralShortSiteInfo = {
	/** Internal identifier of a site extension */
	id?: string | null;
	/** Extension user first name */
	name?: string | null;
};

/** Account sign up data */
export type RingCentralSignupInfoResource = {
	tosAccepted?: boolean | null;
	signupState?: Array<string> | null;
	verificationReason?: string | null;
	/** Updates 'Send Marketing Information' flag on web interface */
	marketingAccepted?: boolean | null;
	/** The timestamp of account creation */
	creationTime?: string | null;
};

/** SIP flags information */
export type RingCentralSipFlagsResponse = {
	/** Indicates that VoIP calling feature is enabled */
	voipFeatureEnabled?: boolean | null;
	/** Indicates that the request is sent from IP address of a country where VoIP calling is disallowed */
	voipCountryBlocked?: boolean | null;
	/** Indicates that outbound calls are enabled */
	outboundCallsEnabled?: boolean | null;
	dscpEnabled?: boolean | null;
	dscpSignaling?: number | null;
	dscpVoice?: number | null;
	dscpVideo?: number | null;
};

export type RingCentralSipInfoResource = {
	/** SIP domain */
	domain?: string | null;
	/** List of outbound proxies */
	outboundProxies?: Array<RingCentralOutboundProxyInfo> | null;
	/** User credentials */
	userName?: string | null;
	/** User password */
	password?: string | null;
	/** Internal identifier for SIP authorization */
	authorizationId?: string | null;
};

export type RingCentralSipInfoResponse = {
	/** User credentials */
	username?: string | null;
	/** User password. Not returned if SipDigest is not enabled */
	password?: string | null;
	/** Supported authorization types and their priority for clients */
	authorizationTypes?: Array<RingCentralAuthorizationType> | null;
	/** Identifier for SIP authorization */
	authorizationId?: string | null;
	/** SIP domain */
	domain?: string | null;
	/** SIP outbound proxy server address (in the format <host:port>) */
	outboundProxy?: string | null;
	/** SIP outbound IPv6 proxy server address (in the format <host:port>) */
	outboundProxyIPv6?: string | null;
	/** SIP outbound proxy server backup address (in the format <host:port>) */
	outboundProxyBackup?: string | null;
	/** SIP outbound IPv6 proxy server backup address (in the format <host:port>) */
	outboundProxyIPv6Backup?: string | null;
	/** Preferred transport. SIP info will be returned for this transport if supported */
	transport?: string | null;
	/** For TLS transport only, Base64 encoded certificate */
	certificate?: string | null;
	/** The interval in seconds after which the app must try to switch back to primary proxy if it was previously switched to backup. If this parameter is not returned, the app must stay on backup proxy and try to switch to primary proxy after the next SIP-provision call. */
	switchBackInterval?: number | null;
	/** List of stun servers in the format <host:port> */
	stunServers?: Array<string> | null;
};

/** Emergency response location settings of a device */
export type RingCentralSipRegistrationDeviceEmergencyInfo = {
	address?:
		| (
				| RingCentralDeviceEmergencyServiceAddressResourceDefault
				| RingCentralDeviceEmergencyServiceAddressResourceAu
				| RingCentralDeviceEmergencyServiceAddressResourceFr
		  )
		| null;
	location?: RingCentralSipRegistrationDeviceLocationInfo | null;
	/** Specifies if emergency address is out of country */
	outOfCountry?: boolean | null;
	/** Emergency address status */
	addressStatus?: string | null;
	/** Specifies whether to return only private or only public (company) ERLs (Emergency Response Locations) */
	visibility?: string | null;
	/** Resulting status of emergency address synchronization. Returned if `syncEmergencyAddress` parameter is set to `true` */
	syncStatus?: string | null;
	/** Ability to register new emergency address for a phone line using devices sharing this line or only main device (line owner) */
	addressEditableStatus?: string | null;
	/** Indicates if emergency address is required for the country of a phone line */
	addressRequired?: boolean | null;
	/** Indicates if out of country emergency address is not allowed for the country of a phone line */
	addressLocationOnly?: boolean | null;
};

export type RingCentralSipRegistrationDeviceInfo = {
	/** Canonical URI of the resource */
	uri?: string | null;
	/** Internal identifier of a device */
	id?: string | null;
	/** Device type */
	type?: string | null;
	/** Device identification number (SKU, Stock Keeping Unit) in the format TP-ID [-AT-AC], where TP is device type (HP for RC desk phones, DV for all other devices including soft phones); ID - device model ID; AT - add-on type ID; AC - add-on count (if any). For example 'HP-56-2-2' */
	sku?: string | null;
	status?: string | null;
	/** Device name. Mandatory if ordering SoftPhone or OtherPhone. Optional for HardPhone. If not specified for HardPhone, then device model name is used as device name */
	name?: string | null;
	/** Serial number for HardPhone (is returned only when the phone is shipped and provisioned); endpoint_id for Softphone and mobile applications */
	serial?: string | null;
	/** Computer name (for devices of `SoftPhone` type only) */
	computerName?: string | null;
	model?: RingCentralDeviceModelInfo | null;
	extension?: RingCentralDeviceExtensionInfo | null;
	emergencyServiceAddress?: RingCentralDeviceEmergencyServiceAddressResourceDefault | null;
	emergency?: RingCentralSipRegistrationDeviceEmergencyInfo | null;
	shipping?: RingCentralShippingInfo | null;
	/** Phone lines information */
	phoneLines?: Array<RingCentralDevicePhoneLinesInfo> | null;
	/** Box billing identifier of a device. Applicable only for devices of `HardPhone` type. */
	boxBillingId?: number | null;
	/** Supported only for devices assigned to Limited extensions. If true, enables users to log in to this phone as a common phone. */
	useAsCommonPhone?: boolean | null;
	linePooling?: RingCentralLinePoolingEnum | null;
	/** Network location status. `true` if the device is located in the configured corporate network (On-Net); `false` for Off-Net location. Parameter is not returned if `EmergencyAddressAutoUpdate` feature is not enabled for the account/user, or if device network location is not determined */
	inCompanyNet?: boolean | null;
	site?: RingCentralDeviceSiteInfo | null;
	/** Timestamp of receiving last location report in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format including timezone, for example *2016-03-10T18:07:52.534Z */
	lastLocationReportTime?: string | null;
};

/** Company emergency response location details */
export type RingCentralSipRegistrationDeviceLocationInfo = {
	/** Internal identifier of an emergency response location */
	id?: string | null;
	/** Emergency response location name */
	name?: string | null;
	/** Address format ID */
	addressFormatId?: string | null;
};

/** Specifies a site that message template is associated with. Supported only if the Sites feature is enabled. The default is `main-site` value. */
export type RingCentralSite = {
	/** Internal identifier of a site */
	id?: string | null;
	/** Custom name of a site */
	name?: string | null;
};

export type RingCentralSiteBasicInfo = {
	/** Site extension identifier or "main-site" for the main site */
	id?: string | null;
	/** Site name */
	name?: string | null;
};

/** Extension information */
export type RingCentralSiteIVRActionsExtensionInfo = {
	/** Internal identifier of an extension */
	id?: string | null;
	/** Canonical URI of an extension */
	uri?: string | null;
	/** Name of an extension user */
	name?: string | null;
};

export type RingCentralSiteIVRSettings = {
	topMenu?: RingCentralSiteIVRTopMenu | null;
	actions?: Array<RingCentralSiteIvrActions> | null;
};

/** Top IVR Menu extension. Mandatory for MultiLevel mode */
export type RingCentralSiteIVRTopMenu = {
	/** Internal identifier of an IVR menu extension */
	id?: string | null;
	/** Link to an IVR menu extension resource */
	uri?: string | null;
	/** Full name of an IVR menu extension user */
	name?: string | null;
};

export type RingCentralSiteInfo = {
	/** Internal identifier of a site extension */
	id?: string | null;
	/** Link to a site resource */
	uri?: string | null;
	/** Extension user first name */
	name?: string | null;
	/** Extension number */
	extensionNumber?: string | null;
	/** Custom name of a caller. Max number of characters is 15 (only alphabetical symbols, numbers and commas are supported) */
	callerIdName?: string | null;
	/** Site extension contact email */
	email?: string | null;
	businessAddress?: RingCentralContactBusinessAddressInfo | null;
	regionalSettings?: RingCentralRegionalSettings | null;
	operator?: RingCentralOperatorInfo | null;
	/** Site code value. Returned only if specified */
	code?: string | null;
};

/** Keys handling settings */
export type RingCentralSiteIvrActions = {
	input?: string | null;
	/** Key handling action: - Repeat - repeat menu greeting, for Star and Hash only; - ReturnToRoot - return to root IVR menu, for Star and Hash only; - ReturnToPrevious - return to previous IVR menu, for Star and Hash only; - Connect - connect to specific extension, for NoInput only; - Disconnect -… */
	action?: string | null;
	extension?: RingCentralSiteIVRActionsExtensionInfo | null;
};

export type RingCentralSiteMemberInfo = {
	id?: number | null;
	uri?: string | null;
	extensionNumber?: string | null;
	type?: string | null;
	name?: string | null;
};

export type RingCentralSiteMembersList = {
	/** Link to a site members list resource */
	uri?: string | null;
	records?: Array<RingCentralSiteMemberInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

/** Site extension information */
export type RingCentralSiteResource = {
	/** Site extension identifier */
	id?: string | null;
	/** Site extension name */
	name?: string | null;
};

export type RingCentralSitesList = {
	/** Link to a sites resource */
	uri?: string | null;
	records?: Array<RingCentralSiteInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

/** Direction of the SMS message */
export type RingCentralSmsDirectionEnum = string;

/** Current status of a message */
export type RingCentralSmsStatusEnum = string;

/** Company. */
export type RingCentralSocMsgCompany = string;

/** Creation time of the resource. */
export type RingCentralSocMsgCreationTime = string;

/** Email address. */
export type RingCentralSocMsgEmailAddress = string;

/** FirstName. */
export type RingCentralSocMsgFirstName = string;

/** Gender. */
export type RingCentralSocMsgGender = string | null;

/** The time when the last modification was completed. */
export type RingCentralSocMsgLastModifiedTime = string;

/** LastName. */
export type RingCentralSocMsgLastName = string;

/** Phone number. */
export type RingCentralSocMsgPhoneNumber = string;

export type RingCentralSpeakerIdentificationObject = {
	utterances?: Array<RingCentralDiarizeSegment> | null;
};

export type RingCentralSpeakerIdentifyApiResponse = {
	status?: string | null;
	response?:
		| (RingCentralSpeakerIdentificationObject | RingCentralCaiErrorResponse)
		| null;
};

export type RingCentralSpeakerInsightsObject = {
	speakerCount?: number | null;
	insights?: Array<RingCentralSpeakerInsightsUnit> | null;
};

export type RingCentralSpeakerInsightsUnit = {
	name?: string | null;
	values?: Array<RingCentralSpeakerInsightsValuesItems> | null;
};

export type RingCentralSpeakerInsightsValuesItems = {
	speakerId?: string | null;
	/** The value corresponding to the insight for the speaker */
	value?: string | null;
};

/** Information specified in request */
export type RingCentralSpecificInfo = {
	/** Starting time for data collection */
	timeFrom?: string | null;
	/** Ending time for data collection */
	timeTo?: string | null;
	contacts?: Array<RingCentralDataExportTaskContactInfo> | null;
	/** List of chats from which the data (posts, files, tasks, events, notes, etc.) will be collected */
	chatIds?: Array<string> | null;
};

export type RingCentralSubscriptionInfo = {
	/** Canonical URI of a subscription resource */
	uri?: string | null;
	/** Internal identifier of a subscription */
	id?: string | null;
	/** The list of event filter names corresponding to events the user is subscribed to */
	eventFilters?: Array<string> | null;
	/** The list of event filter names corresponding to events the user is not subscribed to due to certain limitations */
	disabledFilters?: Array<RingCentralDisabledFilterInfo> | null;
	/** Subscription expiration time in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format including timezone, for example *2016-03-10T18:07:52.534Z* */
	expirationTime?: string | null;
	/** Subscription lifetime in seconds */
	expiresIn?: number | null;
	/** Subscription status */
	status?: string | null;
	/** Subscription creation time in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format including timezone, for example *2016-03-10T18:07:52.534* */
	creationTime?: string | null;
	deliveryMode?: RingCentralNotificationDeliveryMode | null;
	/** Returned if a WebHook subscription is blacklisted */
	blacklistedData?: {
		/** Time of adding subscription to a black list in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format including timezone, for example *2016-03-10T18:07:52.534Z* */
		blacklistedAt?: string | null;
		/** Reason of adding subscription to a black list */
		reason?: string | null;
	} | null;
};

export type RingCentralSubscriptionListResource = {
	/** Canonical URI of a resource */
	uri?: string | null;
	records?: Array<RingCentralSubscriptionInfo> | null;
};

export type RingCentralSummaryApiOutput = {
	status?: string | null;
	response?: RingCentralSummaryApiResponse | null;
};

export type RingCentralSummaryApiResponse =
	| RingCentralSummaryOutput
	| RingCentralCaiErrorResponse;

export type RingCentralSummaryOutput = {
	summaries?: Array<RingCentralSummaryOutputUnit> | null;
};

export type RingCentralSummaryOutputUnit = {
	name?: string | null;
	/** Summary output units sorted by their occurrence in the conversation */
	values?: Array<RingCentralSummaryTimingsUnit> | null;
};

export type RingCentralSummaryTimingsUnit = {
	confidence?: number | null;
	value?: string | null;
	start?: number | null;
	end?: number | null;
};

export type RingCentralSuperviseCallSessionResponse = {
	from?: RingCentralPartyInfo | null;
	to?: RingCentralPartyInfo | null;
	/** Direction of a call */
	direction?: string | null;
	/** Internal identifier of a party that monitors a call */
	id?: string | null;
	/** Internal identifier of an account that monitors a call */
	accountId?: string | null;
	/** Internal identifier of an extension that monitors a call */
	extensionId?: string | null;
	/** Specifies if a call participant is muted or not. **Note:** If a call is also controlled via Hard phone or RingCentral App (not only through the API by calling call control methods) then it cannot be fully muted/unmuted via API only, in this case the action should be duplicated via Hard phone/RC… */
	muted?: boolean | null;
	owner?: RingCentralOwnerInfo | null;
	/** If `true` then the party is not connected to a session voice conference, `false` means the party is connected to other parties in a session */
	standAlone?: boolean | null;
	status?: RingCentralCallStatusInfo | null;
};

export type RingCentralSwitchInfo = {
	/** Link to the network switch resource */
	uri?: string | null;
	/** Internal identifier of a network switch */
	id?: string | null;
	/** Unique identifier of a network switch */
	chassisId?: string | null;
	/** Switch entity extension for better diversity. Should be used together with chassisId. */
	port?: string | null;
	/** Name of a network switch */
	name?: string | null;
	site?: RingCentralSwitchSiteInfo | null;
	emergencyAddress?: RingCentralEmergencyAddressInfo | null;
	emergencyLocation?: RingCentralEmergencyLocationInfo | null;
};

export type RingCentralSwitchSiteInfo = {
	/** Internal identifier of a site. The company identifier value is 'main-site' */
	id?: string | null;
	/** Name of a site */
	name?: string | null;
};

export type RingCentralSwitchValidated = {
	/** Internal identifier of a switch */
	id?: string | null;
	/** Unique identifier of a network switch */
	chassisId?: string | null;
	/** Switch entity extension for better diversity. Should be used together with chassisId. */
	port?: string | null;
	/** Validation result status */
	status?: string | null;
	errors?: Array<RingCentralValidationError> | null;
};

export type RingCentralSwitchesList = {
	/** Switches map */
	records?: Array<RingCentralSwitchInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralSyncInfo = {
	syncType?: string | null;
	syncToken?: string | null;
	syncTime?: string | null;
	olderRecordsExist?: boolean | null;
};

/** Sync type, token and time */
export type RingCentralSyncInfoMessages = {
	syncType?: RingCentralSyncTypeEnum | null;
	/** Synchronization token */
	syncToken?: string | null;
	/** Last synchronization date/time in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z */
	syncTime?: string | null;
	olderRecordsExist?: boolean | null;
};

/** Resulting status of emergency address synchronization. Returned if `syncEmergencyAddress` parameter is set to `true` */
export type RingCentralSyncStatus = string;

/** Type of message synchronization request: - FSync -- full sync - ISync -- incremental sync */
export type RingCentralSyncTypeEnum = string;

/** Primary system user contact information */
export type RingCentralSystemUserContactInfo =
	RingCentralBasicContactInfoWithPhone & {
		/** Internal identifier of System user extension */
		id?: string | null;
		extensionNumber?: RingCentralExtensionNumber | null;
	};

export type RingCentralTMAddFileRequest = {
	/** Internal identifier of a file */
	id?: string | null;
	/** Link to binary content */
	contentUri?: string | null;
	/** Name of a file */
	name?: string | null;
};

export type RingCentralTMAttachmentAuthorInfo = {
	/** Name of a message author */
	name?: string | null;
	/** Link to an author's name */
	uri?: string | null;
	/** Link to an image displayed to the left of an author's name; sized 82x82px */
	iconUri?: string | null;
};

export type RingCentralTMAttachmentFieldsInfo = {
	/** Title of an individual field */
	title?: string | null;
	/** Value of an individual field (supports Markdown) */
	value?: string | null;
	/** Style of width span applied to a field */
	style?: string | null;
};

export type RingCentralTMAttachmentFootnoteInfo = {
	/** Text of a footer */
	text?: string | null;
	/** Link to an icon displayed to the left of a footer; sized 32x32px */
	iconUri?: string | null;
	/** Message creation datetime in ISO 8601 format including timezone */
	time?: string | null;
};

export type RingCentralTMChatInfo = {
	/** Internal identifier of a chat */
	id?: string | null;
	/** Type of chat */
	type?: string | null;
	/** For 'Team' chat type only. Team access level. */
	public?: boolean | null;
	/** For 'Team','Everyone' chats types only. Chat name. */
	name?: string | null;
	/** For 'Team','Everyone' chats types only. Chat description. */
	description?: string | null;
	/** For 'Team' chat type only. Team status. */
	status?: string | null;
	/** Chat creation datetime in ISO 8601 format */
	creationTime?: string | null;
	/** Chat last change datetime in ISO 8601 format */
	lastModifiedTime?: string | null;
	members?: Array<RingCentralTMChatMemberInfo> | null;
};

export type RingCentralTMChatList = {
	/** List of chats */
	records?: Array<RingCentralTMChatInfo> | null;
	navigation?: RingCentralTMNavigationInfo | null;
};

export type RingCentralTMChatListWithoutNavigation = {
	/** List of chats */
	records?: Array<RingCentralTMChatInfo> | null;
};

export type RingCentralTMChatMemberInfo = {
	/** Internal identifier of a user */
	id?: string | null;
};

export type RingCentralTMCompanyInfo = {
	/** Internal identifier of a company (RingCentral account ID) */
	id?: string | null;
	/** Name of a company */
	name?: string | null;
	/** Domain name of a company */
	domain?: string | null;
	/** Datetime of creation in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) */
	creationTime?: string | null;
	/** Datetime of last modification in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) */
	lastModifiedTime?: string | null;
};

export type RingCentralTMConversationInfo = {
	/** Internal identifier of a conversation */
	id?: string | null;
	/** Type of conversation */
	type?: string | null;
	/** Conversation creation datetime in ISO 8601 format */
	creationTime?: string | null;
	/** Conversation last change datetime in ISO 8601 format */
	lastModifiedTime?: string | null;
	members?: Array<RingCentralTMChatMemberInfo> | null;
};

export type RingCentralTMConversationList = {
	/** List of conversations */
	records?: Array<RingCentralTMConversationInfo> | null;
	navigation?: RingCentralTMNavigationInfo | null;
};

/** Note creator information */
export type RingCentralTMCreatorInfo = {
	/** Internal identifier of a user who created a note/task */
	id?: string | null;
};

export type RingCentralTMEventInfo = {
	/** Internal identifier of an event */
	id?: string | null;
	/** Internal identifier of a person created an event */
	creatorId?: string | null;
	/** Event title */
	title?: string | null;
	/** Datetime of starting an event */
	startTime?: string | null;
	/** Datetime of ending an event */
	endTime?: string | null;
	/** Indicates whether an event has some specific time slot or lasts for the whole day(s) */
	allDay?: boolean | null;
	recurrence?: RingCentralEventRecurrenceInfo | null;
	/** Color of Event title (including its presentation in Calendar) */
	color?: string | null;
	/** Event location */
	location?: string | null;
	/** Event details */
	description?: string | null;
};

export type RingCentralTMEventList = {
	/** List of events created by the current user */
	records?: Array<RingCentralTMEventInfo> | null;
	navigation?: RingCentralTMNavigationInfo | null;
};

export type RingCentralTMMentionsInfo = {
	/** Internal identifier of a user */
	id?: string | null;
	/** Type of mention */
	type?: string | null;
	/** Name of a user */
	name?: string | null;
};

export type RingCentralTMMessageAttachmentInfo = {
	/** Internal identifier of an attachment */
	id?: string | null;
	/** Type of an attachment */
	type?: string | null;
	/** A string of default text that will be rendered in the case that the client does not support Interactive Messages */
	fallback?: string | null;
	/** A pretext to the message */
	intro?: string | null;
	author?: RingCentralTMAttachmentAuthorInfo | null;
	/** Message title */
	title?: string | null;
	/** A large string field (up to 1000 chars) to be displayed as the body of a message (Supports GlipDown) */
	text?: string | null;
	/** Link to an image displayed at the bottom of a message */
	imageUri?: string | null;
	/** Link to an image preview displayed to the right of a message (82x82) */
	thumbnailUri?: string | null;
	/** Information on navigation */
	fields?: Array<RingCentralTMAttachmentFieldsInfo> | null;
	footnote?: RingCentralTMAttachmentFootnoteInfo | null;
	/** Internal identifier of a person created an event */
	creatorId?: string | null;
	/** Datetime of starting an event */
	startTime?: string | null;
	/** Datetime of ending an event */
	endTime?: string | null;
	/** Indicates whether an event has some specific time slot or lasts for the whole day(s) */
	allDay?: boolean | null;
	recurrence?: RingCentralEventRecurrenceInfo | null;
	/** Color of Event title, including its presentation in Calendar; or the color of the side border of an interactive message of a Card */
	color?: string | null;
	/** Event location */
	location?: string | null;
	/** Event details */
	description?: string | null;
};

export type RingCentralTMNavigationInfo = {
	/** Previous page token. To get previous page, user should pass one of returned token in next request and, in turn, required page will be returned with new tokens */
	prevPageToken?: string | null;
	/** Next page token. To get next page, user should pass one of returned token in next request and, in turn, required page will be returned with new tokens */
	nextPageToken?: string | null;
};

export type RingCentralTMNoteInfo = {
	/** Internal identifier of a note */
	id?: string | null;
	/** Title of a note */
	title?: string | null;
	/** Internal identifiers of the chat(s) where the note is posted or shared. */
	chatIds?: Array<string> | null;
	/** Preview of a note (first 150 characters of a body) */
	preview?: string | null;
	creator?: RingCentralTMCreatorInfo | null;
	lastModifiedBy?: RingCentralLastModifiedByInfo | null;
	lockedBy?: RingCentralLockedByInfo | null;
	/** Note publishing status. Any note is created in 'Draft' status. After it is posted it becomes 'Active' */
	status?: string | null;
	/** Creation time */
	creationTime?: string | null;
	/** Datetime of the note last update */
	lastModifiedTime?: string | null;
	type?: string | null;
};

export type RingCentralTMNoteList = {
	records?: Array<RingCentralTMNoteInfo> | null;
	navigation?: RingCentralTMNavigationInfo | null;
};

export type RingCentralTMNoteWithBodyInfo = RingCentralTMNoteInfo & {
	/** Text of a note */
	body?: string | null;
};

export type RingCentralTMPersonInfo = {
	/** Internal identifier of a user */
	id?: string | null;
	/** First name of a user */
	firstName?: string | null;
	/** Last name of a user */
	lastName?: string | null;
	/** Email of a user */
	email?: string | null;
	/** Photo of a user */
	avatar?: string | null;
	/** Internal identifier of a company */
	companyId?: string | null;
	/** Time of creation in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format */
	creationTime?: string | null;
	/** Time of the last modification in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format */
	lastModifiedTime?: string | null;
};

export type RingCentralTMPostInfo = {
	/** Internal identifier of a post */
	id?: string | null;
	/** Internal identifier of a group a post belongs to */
	groupId?: string | null;
	/** Type of post */
	type?: string | null;
	/** For 'TextMessage' post type only. Text of a message */
	text?: string | null;
	/** Internal identifier of a user - author of a post */
	creatorId?: string | null;
	/** For 'PersonsAdded' post type only. Identifiers of persons added to a group */
	addedPersonIds?: Array<string> | null;
	/** Post creation datetime in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format */
	creationTime?: string | null;
	/** Post last modification datetime in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format */
	lastModifiedTime?: string | null;
	/** List of posted attachments */
	attachments?: Array<RingCentralTMMessageAttachmentInfo> | null;
	mentions?: Array<RingCentralTMMentionsInfo> | null;
	/** Label of activity type */
	activity?: string | null;
	/** Title of a message. (Can be set for bot's messages only) */
	title?: string | null;
	/** Link to an image used as an icon for this message */
	iconUri?: string | null;
	/** Emoji used as an icon for this message */
	iconEmoji?: string | null;
};

export type RingCentralTMPostsList = {
	/** List of posts */
	records?: Array<RingCentralTMPostInfo> | null;
	navigation?: RingCentralTMNavigationInfo | null;
};

export type RingCentralTMTaskInfo = {
	/** Internal identifier of a task */
	id?: string | null;
	/** Task creation date/time in UTC time zone */
	creationTime?: string | null;
	/** Task the last modified time in UTC time zone */
	lastModifiedTime?: string | null;
	/** Task type */
	type?: string | null;
	creator?: {
		/** Internal identifier of a task creator */
		id?: string | null;
	} | null;
	/** Internal identifiers of the chats where the task is posted or shared */
	chatIds?: Array<string> | null;
	/** Task execution status */
	status?: string | null;
	/** Task name/subject */
	subject?: string | null;
	/** Task name/subject */
	assignees?: Array<{
		/** Internal identifier of an assignee */
		id?: string | null;
		/** Task execution status by assignee */
		status?: string | null;
	}> | null;
	/** How the task completeness should be determined */
	completenessCondition?: string | null;
	/** Current completeness percentage of the task with the specified percentage completeness condition */
	completenessPercentage?: number | null;
	/** Task start date */
	startDate?: string | null;
	/** Task due date/time */
	dueDate?: string | null;
	/** Font color of a post with the current task */
	color?: string | null;
	/** Task section to group / search by */
	section?: string | null;
	/** Task details */
	description?: string | null;
	recurrence?: RingCentralTaskRecurrenceInfo | null;
	attachments?: Array<RingCentralTaskAttachment> | null;
};

export type RingCentralTMTaskList = {
	records?: Array<RingCentralTMTaskInfo> | null;
	navigation?: RingCentralTMNavigationInfo | null;
};

export type RingCentralTMTeamInfo = {
	/** Internal identifier of a team */
	id?: string | null;
	/** Type of chat */
	type?: string | null;
	/** Team access level */
	public?: boolean | null;
	/** Team name */
	name?: string | null;
	/** Team description */
	description?: string | null;
	/** Team status */
	status?: string | null;
	/** Team creation datetime in ISO 8601 format */
	creationTime?: string | null;
	/** Team last change datetime in ISO 8601 format */
	lastModifiedTime?: string | null;
};

export type RingCentralTMTeamList = {
	/** List of teams */
	records?: Array<RingCentralTMTeamInfo> | null;
	navigation?: RingCentralTMNavigationInfo | null;
};

export type RingCentralTMWebhookInfo = {
	/** Internal identifier of a webhook */
	id?: string | null;
	/** Internal identifier of the user who created a webhook */
	creatorId?: string | null;
	/** Internal identifiers of groups where a webhook has been created */
	groupIds?: Array<string> | null;
	/** Webhook creation time in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format */
	creationTime?: string | null;
	/** Webhook last update time in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format */
	lastModifiedTime?: string | null;
	/** Public link to send a webhook payload */
	uri?: string | null;
	/** Current status of a webhook */
	status?: string | null;
};

/** A webhook without its public post link (`uri`) */
export type RingCentralTMWebhookInfoOutput = Omit<
	RingCentralTMWebhookInfo,
	'uri'
>;

export type RingCentralTMWebhookListOutput = {
	records?: Array<RingCentralTMWebhookInfoOutput> | null;
};

/** Information on account target service plan */
export type RingCentralTargetServicePlanInfo = {
	/** Internal identifier of a target service plan */
	id?: string | null;
	/** Name of a target service plan */
	name?: string | null;
	/** Edition of a service plan */
	edition?: string | null;
	freemiumProductType?: string | null;
};

export type RingCentralTaskAttachment = {
	/** File ID. */
	id?: string | null;
	/** Possible value - File. Attachment type (currently, only File is possible) */
	type?: string | null;
	/** Name of the attached file (incl. extension name) */
	name?: string | null;
	/** URI */
	contentUri?: string | null;
};

/** Task information */
export type RingCentralTaskRecurrenceInfo = {
	/** Recurrence settings of a task. None for non-periodic tasks */
	schedule?: string | null;
	/** Ending condition of a task */
	endingCondition?: string | null;
	/** Count of iterations of periodic tasks */
	endingAfter?: number | null;
	/** End date of a periodic task in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format, UTC time zone */
	endingOn?: string | null;
};

/** Task detailed result. Returned for failed and completed tasks */
export type RingCentralTaskResultInfo = {
	/** Detailed task results by elements from initial request */
	records?: Array<RingCentralTaskResultRecord> | null;
};

export type RingCentralTaskResultRecord = {
	/** Internal identifier of the created/updated element - wireless point or network switch */
	id?: string | null;
	/** Unique 48-bit identifier of the wireless access point complying with MAC address conventions. Returned only for 'Wireless Points Bulk Create' tasks */
	bssid?: string | null;
	/** Unique identifier of a network switch. Returned only for 'Switches Bulk Create' tasks */
	chassisId?: string | null;
	/** Switch entity extension for better diversity. Should be used together with chassisId. */
	port?: string | null;
	/** Operation status */
	status?: string | null;
	errors?: Array<RingCentralTaskResultRecordErrorsInfo> | null;
};

export type RingCentralTaskResultRecordErrorsInfo = {
	errorCode?: string | null;
	message?: string | null;
	parameterName?: string | null;
	description?: string | null;
};

/** Text message template information */
export type RingCentralTemplateInfo = {
	/** Text of the message template. Maximum length is 1000 symbols (2-byte UTF-16 encoded). If a character is encoded in 4 bytes in UTF-16 it is treated as 2 characters, thus limiting the maximum message length up to 500 symbols */
	text?: string | null;
};

/** Temporary phone number, if any. Returned for phone numbers in `Pending` porting status only */
export type RingCentralTemporaryNumberInfo = {
	/** Temporary phone number identifier */
	id?: string | null;
	/** Temporary phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) (with '+' sign) format */
	phoneNumber?: string | null;
};

export type RingCentralTimeInterval = {
	/** Time in format hh:mm */
	from?: string | null;
	/** Time in format hh:mm */
	to?: string | null;
};

export type RingCentralTimelineResponse = {
	paging?: RingCentralResponsePaging | null;
	data?: RingCentralTimelineResponseData | null;
};

/** A list of time-value points of call data as per the grouping and filtering options specified in the request */
export type RingCentralTimelineResponseData = {
	groupedBy?: RingCentralGroupingOptions | null;
	/** List of call data as per the grouping and filtering options specified in the request */
	records?: Array<RingCentralTimelineResponseRecord> | null;
};

export type RingCentralTimelineResponsePoint = {
	/** Time point in RFC 3339 format */
	time?: string | null;
	timers?: RingCentralCallsTimers | null;
	counters?: RingCentralCallsCounters | null;
};

export type RingCentralTimelineResponseRecord = {
	/** Grouping key */
	key?: string | null;
	info?: RingCentralKeyInfo | null;
	/** List of requested call data time-value points */
	points?: Array<RingCentralTimelineResponsePoint> | null;
};

/** Extension timezone information */
export type RingCentralTimezoneInfo = {
	/** Internal identifier of a timezone */
	id?: string | null;
	/** Canonical URI of a timezone */
	uri?: string | null;
	/** Short name of a timezone */
	name?: string | null;
	/** Meaningful description of the timezone */
	description?: string | null;
	bias?: string | null;
};

export type RingCentralTranscribedObject = {
	/** The number of speakers detected. Field is set only when enableSpeakerDiarization is true. */
	speakerCount?: number | null;
	/** Speaker wise utterances. Field is set only when enableSpeakerDiarization is true. */
	utterances?: Array<RingCentralUtteranceObject> | null;
	words?: Array<RingCentralWordSegment> | null;
	/** Overall transcription confidence. */
	confidence?: number | null;
	/** The entire transcript with/without punctuations according to the input. */
	transcript?: string | null;
};

export type RingCentralTransferExtensionInfo =
	RingCentralTransferredExtension & {
		/** Extension name */
		name?: string | null;
		/** Extension number */
		extensionNumber?: string | null;
	};

export type RingCentralTransferInfo = {
	extension?: RingCentralTransferExtensionInfo | null;
	/** Event that initiates transferring to the specified extension */
	action?: string | null;
};

/** Transfer extension settings, set/returned if `callHandlingAction` is specified as `TransferToExtension` */
export type RingCentralTransferredExtension = {
	/** Internal identifier of an extension */
	id?: string | null;
	/** Canonical URI of an extension resource */
	uri?: string | null;
};

export type RingCentralTransferredExtensionInfo = {
	extension?: RingCentralTransferredExtension | null;
};

/** Account sub-brand information */
export type RingCentralUBrandInfo = {
	/** Sub-brand unique ID */
	id?: string | null;
	/** Sub-brand name */
	name?: string | null;
};

/** Unconditional forwarding parameters. Returned if 'UnconditionalForwarding' value is specified for the `callHandlingAction` parameter */
export type RingCentralUnconditionalForwardingInfo = {
	/** Phone number to which the call is forwarded. In addition to common e.164 format, the following number patterns are supported: 11xxxxxxxxxxx, 444xxxxxxxxxxx, 616xxxxxxxxxxx, 1700yyyy; where xxxxxxxxxxx is a phone number in e.164 format (without '+' sign) and yyyy is an external short extension… */
	phoneNumber?: string | null;
	/** Event that initiates forwarding to the specified phone number */
	action?: string | null;
};

export type RingCentralUnifiedPresence = {
	/** Aggregated presence status of the user */
	status?: string | null;
	glip?: RingCentralUnifiedPresenceGlip | null;
	telephony?: RingCentralUnifiedPresenceTelephony | null;
	meeting?: RingCentralUnifiedPresenceMeeting | null;
};

/** Returned if *Glip* feature is switched on */
export type RingCentralUnifiedPresenceGlip = {
	/** Glip connection status calculated from all user's apps. Returned always for the requester's extension; returned for another users if their glip visibility is set to 'Visible' */
	status?: string | null;
	/** Visibility setting allowing other users to see the user's Glip presence status; returned only for requester's extension */
	visibility?: string | null;
	/** Shows whether user wants to receive Glip notifications or not. */
	availability?: string | null;
};

export type RingCentralUnifiedPresenceList =
	Array<RingCentralUnifiedPresenceListEntry>;

export type RingCentralUnifiedPresenceListEntry = {
	/** Internal identifier of the resource */
	resourceId?: string | null;
	/** Status code of resource retrieval */
	status?: number | null;
	body?: RingCentralUnifiedPresence | null;
};

/** Returned if *Meetings* feature is switched on */
export type RingCentralUnifiedPresenceMeeting = {
	/** Meeting status calculated from all user`s meetings */
	status?: string | null;
};

/** Returned if *BLF* feature is switched on */
export type RingCentralUnifiedPresenceTelephony = {
	/** Telephony status calculated from all user's phone numbers. Returned always for the requester's extension; returned for another users if their telephony visibility is set to 'Visible' */
	status?: string | null;
	/** Specifies if the user's phone presence status is visible to other users; returned only for requester's extension */
	visibility?: string | null;
	/** Telephony DND status. Returned if *DND* feature is switched on */
	availability?: string | null;
};

export type RingCentralUpdateMultipleSwitchesResponse = {
	task?: RingCentralBulkTaskInfo | null;
};

export type RingCentralUpdateMultipleWirelessPointsResponse = {
	task?: RingCentralBulkTaskInfo | null;
};

/** Status of emergency response location usage. */
export type RingCentralUsageStatus = string;

export type RingCentralUser = {
	/** User account identifier */
	accountId?: string | null;
	/** User extension identifier */
	extensionId?: string | null;
};

export type RingCentralUserAnsweringRuleList = {
	/** Canonical URI of an answering rule list resource */
	uri?: string | null;
	/** List of answering rules */
	records?: Array<RingCentralAnsweringRuleInfo> | null;
	paging?: RingCentralEnumeratedPagingModel | null;
	navigation?: RingCentralPageNavigationModel | null;
};

/** Schedule when an answering rule is applied */
export type RingCentralUserBusinessHoursScheduleInfo = {
	weeklyRanges?: RingCentralWeeklyScheduleInfo | null;
};

export type RingCentralUserBusinessHoursUpdateResponse = {
	/** Canonical URI of a business-hours resource */
	uri?: string | null;
	schedule?: RingCentralUserBusinessHoursScheduleInfo | null;
};

export type RingCentralUserCallQueues = {
	/** List of queues where an extension is an agent */
	records?: Array<RingCentralQueueShortInfoResource> | null;
};

/** Information on address book groups */
export type RingCentralUserContactsGroupsInfo = {
	/** Link to the list of address book groups */
	uri?: string | null;
};

/** Information on navigation */
export type RingCentralUserContactsNavigationInfo = {
	firstPage?: RingCentralUserContactsNavigationInfoUri | null;
	nextPage?: RingCentralUserContactsNavigationInfoUri | null;
	previousPage?: RingCentralUserContactsNavigationInfoUri | null;
	lastPage?: RingCentralUserContactsNavigationInfoUri | null;
};

/** Canonical URI for a corresponding page of a list */
export type RingCentralUserContactsNavigationInfoUri = {
	uri?: string | null;
};

/** Information on paging */
export type RingCentralUserContactsPagingInfo = {
	/** Current page number. 1-indexed, so the first page is 1 by default. May be omitted if the result is empty (because non-existent page was specified or perPage=0 was requested) */
	page?: number | null;
	/** Current page size, describes how many items each page contains. Default value is 100. Maximum value is 1000. If perPage value in the request is greater than 1000, the maximum value (1000) is applied */
	perPage?: number | null;
	/** Zero-based number of the first element on the current page. Omitted if a page is omitted or the result is empty */
	pageStart?: number | null;
	/** Zero-based index of the last element on the current page. Omitted if a page is omitted or the result is empty */
	pageEnd?: number | null;
	/** Total number of pages in a dataset. May be omitted for some resources due to performance reasons */
	totalPages?: number | null;
	/** Total number of elements in a dataset. May be omitted for some resource due to performance reasons */
	totalElements?: number | null;
};

/** Information on the extension, to which the phone number is assigned. Returned only for the request of Account phone number list */
export type RingCentralUserPhoneNumberExtensionInfo = {
	/** Internal identifier of an extension */
	id?: number | null;
	/** Canonical URI of an extension */
	uri?: string | null;
	/** Extension short number */
	extensionNumber?: string | null;
	/** For Partner Applications Internal identifier of an extension created by partner. The RingCentral supports the mapping of accounts and stores the corresponding account ID/extension ID for each partner ID of a client application. In request URIs partner IDs are accepted instead of regular… */
	partnerId?: string | null;
	/** Extension type. Please note that legacy 'Department' extension type corresponds to 'Call Queue' extensions in modern RingCentral product terminology */
	type?: string | null;
	contactCenterProvider?: RingCentralContactCenterProvider | null;
	/** Extension name. For user extension types the value is a combination of the specified first name and last name */
	name?: string | null;
};

export type RingCentralUserPhoneNumberInfo = {
	/** Link to the user phone number resource */
	uri?: string | null;
	/** Internal identifier of a phone number */
	id?: number | null;
	country?: RingCentralCountryInfoBasicModel | null;
	contactCenterProvider?: RingCentralContactCenterProvider | null;
	extension?: RingCentralUserPhoneNumberExtensionInfo | null;
	/** Custom user-defined name of a phone number, if any */
	label?: string | null;
	/** Location (City, State). Filled for local US numbers */
	location?: string | null;
	paymentType?: RingCentralPlatformPaymentType | null;
	/** Phone number */
	phoneNumber?: string | null;
	/** Indicates if a phone number is primary, i.e. displayed as 'main number' and called by default */
	primary?: boolean | null;
	/** Status of a phone number. If the value is 'Normal', the phone number is ready to be used. Otherwise, it is an external number not yet ported to RingCentral */
	status?: string | null;
	/** Phone number type */
	type?: string | null;
	/** Extension subtype, if applicable. For any unsupported subtypes the 'Unknown' value will be returned */
	subType?: string | null;
	/** Usage type of phone number. Numbers of 'NumberPool' type will not be returned for phone number list requests */
	usageType?: string | null;
	/** List of features of a phone number */
	features?: Array<string> | null;
};

export type RingCentralUserTemplates = {
	/** Link to user templates resource */
	uri?: string | null;
	/** List of user templates */
	records?: Array<RingCentralTemplateInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralUserVideoConfiguration = {
	/** Video provider of the user */
	provider?: string | null;
	/** Specifies if the user is 'paid' (has meeting license) or 'free' (w/o meeting license) */
	userLicenseType?: string | null;
};

export type RingCentralUtteranceInsightsObject = {
	start?: number | null;
	end?: number | null;
	text?: string | null;
	confidence?: number | null;
	speakerId?: string | null;
	wordTimings?: Array<RingCentralWordTimingsUnit> | null;
	insights?: Array<RingCentralUtteranceInsightsUnit> | null;
};

export type RingCentralUtteranceInsightsUnit = {
	name?: string | null;
	value?: string | null;
	confidence?: number | null;
};

export type RingCentralUtteranceObject = {
	start?: number | null;
	end?: number | null;
	text?: string | null;
	confidence?: number | null;
	speakerId?: string | null;
	wordTimings?: Array<RingCentralWordTimingsUnit> | null;
};

export type RingCentralValidateMultipleSwitchesResponse = {
	records?: Array<RingCentralSwitchValidated> | null;
};

export type RingCentralValidateMultipleWirelessPointsResponse = {
	records?: Array<RingCentralWirelessPointValidated> | null;
};

export type RingCentralValidationError = {
	/** Error code */
	errorCode?: string | null;
	/** Error message */
	message?: string | null;
	/** Name of invalid parameter */
	parameterName?: string | null;
};

/** Unit of the result value */
export type RingCentralValueType = string;

export type RingCentralVariableAnswerModel = RingCentralRegQuestionBaseModel & {
	/** Answer text */
	answerText?: string | null;
};

/** Describes how the image should be aligned if it must be cropped or if using repeat fill mode */
export type RingCentralVerticalAlignment = string;

/** Defines how the content should be aligned vertically within the container. Only relevant for fixed-height cards, or cards with a `minHeight` specified */
export type RingCentralVerticalContentAlignment = string;

/** Visibility of an emergency response location. If `Private` is set, then location is visible only for the restricted number of users, specified in `owners` array */
export type RingCentralVisibility = string;

/** Specifies if a template is available on a user (Personal) or a company (Company) level */
export type RingCentralVisibilityType = string;

/** Specifies whether to take a voicemail and who should do it */
export type RingCentralVoicemailInfo = {
	/** If `true` then voicemails are allowed to be received */
	enabled?: boolean | null;
	recipient?: RingCentralRecipientInfo | null;
};

export type RingCentralVoicemailsInfo = {
	/** Email notification flag */
	notifyByEmail?: boolean | null;
	/** SMS notification flag */
	notifyBySms?: boolean | null;
	/** List of recipient email addresses for voicemail notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedEmailAddresses?: Array<string> | null;
	/** List of recipient phone numbers for voicemail notifications. Returned if specified, in both modes (advanced/basic). Applied in advanced mode only */
	advancedSmsEmailAddresses?: Array<string> | null;
	/** Indicates whether voicemail should be attached to email */
	includeAttachment?: boolean | null;
	/** Specifies whether to add voicemail transcription or not */
	includeTranscription?: boolean | null;
	/** Indicates whether a voicemail should be automatically marked as read */
	markAsRead?: boolean | null;
};

export type RingCentralWcsHostModel = RingCentralRcwUserModel &
	RingCentralRcwLinkedUserModel & {
		/** Describes host's license, 'true' - license is active */
		entitled?: boolean | null;
	};

export type RingCentralWcsInviteeListResource = {
	records?: Array<RingCentralInviteeResource> | null;
	paging?: RingCentralRcwPagingModel | null;
};

export type RingCentralWcsSessionBaseModel = {
	/** Session scheduled start time. */
	scheduledStartTime?: string | null;
	/** The duration of the Session in seconds. */
	scheduledDuration?: number | null;
	/** IANA-compatible time zone name (see https://www.iana.org/time-zones). */
	timeZone?: string | null;
	/** Localized time zone description. */
	localizedTimeZoneDescription?: string | null;
	/** The time offset (positive, in seconds) indicating how much in advance (comparing to "scheduledStartTime") panel members should join for the pre-webinar team sync */
	panelJoinTimeOffset?: number | null;
	/** Session title. Can be left blank - then Webinar title should be used for presentation. */
	title?: string | null;
	/** User-friendly description of the Session. Can be left blank - then Webinar title should be used for presentation. */
	description?: string | null;
	status?: RingCentralWcsSessionStatusModel | null;
};

export type RingCentralWcsSessionGeneratedModel = {
	/** The RCV bridge id */
	videoBridgeId?: string | null;
	/** The URI for attendees to join the Webinar (if it is a public webinar) */
	attendeeJoinUri?: string | null;
	/** Calculated attribute indicating if there are any unsent/deferred invites to session participants */
	hasUnsentInvites?: boolean | null;
};

export type RingCentralWcsSessionGlobalListResource = {
	records?: Array<RingCentralSessionGlobalListEntry> | null;
	paging?: RingCentralRcwPagingModel | null;
};

export type RingCentralWcsSessionResource = RingCentralRcwResourceBaseModel &
	RingCentralWcsSessionWithLocaleCodeModel &
	RingCentralWcsSessionGeneratedModel;

/** Session status (for the purposes of Configuration service) */
export type RingCentralWcsSessionStatusModel = string;

export type RingCentralWcsSessionWithLocaleCodeModel =
	RingCentralWcsSessionBaseModel & {
		/** Session locale code. Can't be blank or null */
		localeCode?: string | null;
	};

export type RingCentralWcsWebinarRefModel = RingCentralRcwResourceIdModel &
	RingCentralWebinarInfoModel &
	RingCentralJsonValue & {
		host?: RingCentralRcwLinkedUserModel | null;
	};

export type RingCentralWcsWebinarResource = RingCentralRcwResourceBaseModel &
	RingCentralWebinarBaseModelOutput &
	RingCentralWebinarGeneratedModel;

/** Various settings which define behavior of this Webinar's Sessions */
export type RingCentralWcsWebinarSettingsModelOutput = {
	/** Indicates if recording is enabled (if false all other recording settings cannot be enabled) */
	recordingEnabled?: boolean | null;
	/** Indicates if recording should start automatically when a Webinar goes live */
	autoRecord?: boolean | null;
	/** Indicates if recording can be shared (this setting is read-only at webinar level) */
	recordingSharingEnabled?: boolean | null;
	/** Indicates if recording can be downloaded (this setting is read-only at webinar level) */
	recordingDownloadEnabled?: boolean | null;
	/** DEPRECATED AND REPLACED BY 'pastSessionDeletionEnabled' setting. Indicates if recording can be deleted (this setting is read-only at webinar level) */
	recordingDeletionEnabled?: boolean | null;
	/** Indicates if deletion of past session along with its artifacts is enabled for Host. This setting is read-only at webinar level */
	pastSessionDeletionEnabled?: boolean | null;
	/** Indicates if Panelists should be places to waiting room after joining */
	panelistWaitingRoom?: boolean | null;
	/** Indicates if Panelists' video should be 'on' by default */
	panelistVideoEnabled?: boolean | null;
	/** Indicates if Panelists' screen sharing should be 'on' by default */
	panelistScreenSharingEnabled?: boolean | null;
	/** Indicates if Panelists can mute/unmute themselves by default */
	panelistMuteControlEnabled?: boolean | null;
	/** Indicates if Panelists have to be authenticated users */
	panelistAuthentication?: string | null;
	/** Indicates if attendees have to be authenticated users */
	attendeeAuthentication?: string | null;
	/** Indicates who can access webinar artifacts. Applies to recordings at present. Applicable to other artifacts such as Q&A, Polls in the future. */
	artifactsAccessAuthentication?: string | null;
	/** Indicates if dial-in PSTN audio option is enabled for Panelists */
	pstnEnabled?: boolean | null;
	/** Indicates if Q&A is enabled for the webinar (if false all other Q&A settings cannot be enabled) */
	qnaEnabled?: boolean | null;
	/** Indicates if anonymous Q&A is enabled for the webinar */
	qnaAnonymousEnabled?: boolean | null;
	/** Indicates if polls are enabled for the webinar (if false all other polls settings cannot be enabled) */
	pollsEnabled?: boolean | null;
	/** Indicates if anonymous poll answers are enabled for the webinar */
	pollsAnonymousEnabled?: boolean | null;
	/** Indicates if a registration is enabled for the webinar (if false all other registration settings are ignored) */
	registrationEnabled?: boolean | null;
	/** URI to redirect users after the webinar */
	postWebinarRedirectUri?: string | null;
	/** Indicates if livestreaming to external streaming provider is enabled */
	externalLivestreamEnabled?: boolean | null;
	/** Indicate if the moderated Q&A enabled for webinar */
	moderatedQnaEnabled?: boolean | null;
};

/** Bridge short identifier (Web PIN). The digital unique code which is used to join to a meeting. If it is not specified while creation, then a code will be generated. If it is a default bridge, then this code is Personal Meeting Identifier (PMI). NOTE: Changing this PIN via update method is… */
export type RingCentralWebPin = string;

export type RingCentralWebSocketDeliveryMode = {
	/** The transport type for this subscription, or the channel by which an app should be notified of an event */
	transportType?: string | null;
};

export type RingCentralWebhookDeliveryMode = {
	/** The transport type for this subscription, or the channel by which an app should be notified of an event */
	transportType?: string | null;
	/** The URL to which notifications should be delivered. This is only applicable for the `WebHook` transport type, for which it is a required field. */
	address?: string | null;
	/** Specifies if notification messages will be encrypted or not. */
	encryption?: boolean | null;
};

export type RingCentralWebinarBaseModelOutput = RingCentralWebinarInfoModel & {
	settings?: RingCentralWcsWebinarSettingsModelOutput | null;
};

export type RingCentralWebinarGeneratedModel = {
	host?: RingCentralWcsHostModel | null;
};

export type RingCentralWebinarHostModel = {
	host?: RingCentralHostModel | null;
};

export type RingCentralWebinarInfoModel = {
	/** Webinar title */
	title?: string | null;
	/** User-friendly description of the Webinar */
	description?: string | null;
};

export type RingCentralWebinarListResource = {
	records?: Array<RingCentralWcsWebinarResource> | null;
	paging?: RingCentralRcwPagingModel | null;
};

export type RingCentralWebinarRefModel = RingCentralRcwResourceIdModel &
	RingCentralWebinarTitleModel &
	RingCentralWebinarHostModel;

export type RingCentralWebinarResource = RingCentralRcwResourceBaseModel &
	RingCentralWebinarTitleModel & {
		settings?: RingCentralWebinarSettingsModel | null;
	} & RingCentralWebinarHostModel;

/** Various settings which define behavior of this Webinar's Sessions */
export type RingCentralWebinarSettingsModel = {
	/** Indicates if recording is enabled (if false all other recording settings cannot be enabled) */
	recordingEnabled?: boolean | null;
	/** Indicates if recording should start automatically when a Webinar goes live */
	autoRecord?: boolean | null;
	/** Indicates if recording can be shared */
	recordingSharingEnabled?: boolean | null;
	/** Indicates if recording can be downloaded */
	recordingDownloadEnabled?: boolean | null;
	/** DEPRECATED AND REPLACED BY 'pastSessionDeletionEnabled' setting. Indicates if recording can be deleted (this setting is read-only at webinar/session level) */
	recordingDeletionEnabled?: boolean | null;
	/** Indicates if deletion of past session along with its artifacts is enabled for host. This setting is read-only at webinar level */
	pastSessionDeletionEnabled?: boolean | null;
	/** Indicates if Panelists should be places to waiting room after joining */
	panelistWaitingRoom?: boolean | null;
	/** Indicates if Panelists' video should be 'on' by default */
	panelistVideoEnabled?: boolean | null;
	/** Indicates if Panelists' screen sharing should be 'on' by default */
	panelistScreenSharingEnabled?: boolean | null;
	/** Indicates if Panelists can mute/unmute themselves by default */
	panelistMuteControlEnabled?: boolean | null;
	/** Indicates if Panelists have to be authenticated users */
	panelistAuthentication?: string | null;
	/** Indicates if attendees have to be authenticated users */
	attendeeAuthentication?: string | null;
	/** Indicates who can access webinar artifacts. Applies to recordings at present. Applicable to other artifacts such as Q&A, Polls in the future. */
	artifactsAccessAuthentication?: string | null;
	/** Indicates if dial-in PSTN audio option is enabled by default */
	pstnEnabled?: boolean | null;
	/** Indicates if Q&A is enabled for the webinar (if false all other Q&A settings cannot be enabled) */
	qnaEnabled?: boolean | null;
	/** Indicates if anonymous Q&A is enabled for the webinar */
	qnaAnonymousEnabled?: boolean | null;
	/** Indicate if the moderated Q&A enabled for webinar */
	moderatedQnaEnabled?: boolean | null;
	/** Indicates if polls are enabled for the webinar (if false all other polls settings cannot be enabled) */
	pollsEnabled?: boolean | null;
	/** Indicates if anonymous poll answers are enabled for the webinar */
	pollsAnonymousEnabled?: boolean | null;
	/** Indicates if a registration is enabled for the webinar (if false all other registration settings are ignored) */
	registrationEnabled?: boolean | null;
	/** URI to redirect users after the webinar */
	postWebinarRedirectUri?: string | null;
	/** Indicates if livestreaming to external streaming provider is enabled */
	externalLivestreamEnabled?: boolean | null;
};

export type RingCentralWebinarTitleModel = {
	/** Webinar title */
	title?: string | null;
	/** User-friendly description of the Webinar */
	description?: string | null;
};

/** Weekly schedule */
export type RingCentralWeeklyScheduleInfo = {
	/** Time intervals for a particular day */
	monday?: Array<RingCentralTimeInterval> | null;
	/** Time intervals for a particular day */
	tuesday?: Array<RingCentralTimeInterval> | null;
	/** Time intervals for a particular day */
	wednesday?: Array<RingCentralTimeInterval> | null;
	/** Time intervals for a particular day */
	thursday?: Array<RingCentralTimeInterval> | null;
	/** Time intervals for a particular day */
	friday?: Array<RingCentralTimeInterval> | null;
	/** Time intervals for a particular day */
	saturday?: Array<RingCentralTimeInterval> | null;
	/** Time intervals for a particular day */
	sunday?: Array<RingCentralTimeInterval> | null;
};

export type RingCentralWirelessPointInfo = {
	/** Link to the wireless point resource */
	uri?: string | null;
	/** Internal identifier of a wireless point */
	id?: string | null;
	/** Unique 48-bit identifier of the wireless access point that follows MAC address conventions */
	bssid?: string | null;
	/** Wireless access point name */
	name?: string | null;
	site?: RingCentralEmergencyAddressAutoUpdateSiteInfo | null;
	emergencyAddress?: RingCentralEmergencyAddressInfo | null;
	emergencyLocation?: RingCentralERLLocationInfo | null;
	/** Deprecated. Emergency response location (address) internal identifier. Only one of a pair `emergencyAddress` or `emergencyLocationId` should be specified, otherwise the error is returned */
	emergencyLocationId?: string | null;
};

export type RingCentralWirelessPointValidated = {
	/** Internal identifier of a wireless point */
	id?: string | null;
	/** Unique 48-bit identifier of the wireless access point that follows MAC address conventions */
	bssid?: string | null;
	/** Validation result status */
	status?: string | null;
	errors?: Array<RingCentralValidationError> | null;
};

export type RingCentralWirelessPointsList = {
	/** Link to a wireless points resource */
	uri?: string | null;
	/** List of wireless points with assigned emergency addresses */
	records?: Array<RingCentralWirelessPointInfo> | null;
	navigation?: RingCentralPageNavigationModel | null;
	paging?: RingCentralEnumeratedPagingModel | null;
};

export type RingCentralWordSegment = {
	speakerId?: string | null;
	start?: number | null;
	end?: number | null;
	confidence?: number | null;
	word?: string | null;
};

export type RingCentralWordTimingsUnit = {
	start?: number | null;
	end?: number | null;
	word?: string | null;
};

export type RingCentralOperationInputs = {
	'account.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
	};
	'account.getBusinessAddress': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
	};
	'account.getBusinessHours': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
	};
	'account.getForwardAllCalls': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
	};
	'account.getPhoneNumber': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a phone number */
		phoneNumberId: number;
	};
	'account.getProvisioningInfo': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
	};
	'account.getServiceInfo': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
	};
	'account.listPhoneNumbers': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Indicates a page number to retrieve. Only positive number values are accepted */
		page?: number;
		/** Indicates a page size (number of items) */
		perPage?: number;
		/** Usage type of phone number */
		usageType?: Array<
			| 'MainCompanyNumber'
			| 'AdditionalCompanyNumber'
			| 'CompanyNumber'
			| 'DirectNumber'
			| 'CompanyFaxNumber'
			| 'ForwardedNumber'
			| 'ForwardedCompanyNumber'
			| 'ContactCenterNumber'
			| 'ConferencingNumber'
			| 'MeetingsNumber'
			| 'BusinessMobileNumber'
			| 'PartnerBusinessMobileNumber'
			| 'IntegrationNumber'
		>;
		/** Payment Type of the number */
		paymentType?: RingCentralPlatformPaymentTypeInput;
		/** Status of a phone number */
		status?: 'Normal' | 'Pending' | 'PortedIn' | 'Temporary';
	};
	'account.sendActivationEmail': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
	};
	'account.sendWelcomeEmail': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		email?: string;
	};
	'account.updateBusinessAddress': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Company business name */
		company?: string;
		/** Company business email address */
		email?: string;
		businessAddress?: RingCentralBusinessAddressInfoInput;
		/** Custom site name */
		mainSiteName?: string;
	};
	'account.updateBusinessHours': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		schedule?: RingCentralCompanyBusinessHoursScheduleInfoInput;
	};
	'account.updateForwardAllCalls': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Indicates whether the *Forward All Company Calls* feature is enabled or disabled for an account */
		enabled: boolean;
	};
	'adaptiveCards.create': {
		/** Internal identifier of a chat */
		chatId: string;
		/** Type of attachment. This field is mandatory and filled on server side - will be ignored if set in request body */
		type: 'AdaptiveCard';
		/** Version. This field is mandatory and filled on server side - will be ignored if set in request body */
		version: string;
		/** List of adaptive cards with the detailed information */
		body?: Array<RingCentralAdaptiveCardInfoRequestInput>;
		actions?: Array<RingCentralAdaptiveCardActionInput>;
		selectAction?: RingCentralAdaptiveCardSelectActionInput;
		fallbackText?: string;
		/** Specifies the background image of a card */
		backgroundImage?: string | RingCentralBackgroundImageInput;
		/** Specifies the minimum height of the card in pixels */
		minHeight?: string;
		/** Specifies what should be spoken for this entire card. This is simple text or SSML fragment */
		speak?: string;
		/** The 2-letter ISO-639-1 language used in the card. Used to localize any date/time functions */
		lang?: 'en' | 'fr' | 'es';
		verticalContentAlignment?: RingCentralVerticalContentAlignmentInput;
	};
	'adaptiveCards.delete': {
		/** Adaptive Card ID to be deleted. */
		cardId: string;
	};
	'adaptiveCards.get': {
		/** Internal identifier of an adaptive card. */
		cardId: string;
	};
	'adaptiveCards.update': {
		/** Internal identifier of an adaptive card */
		cardId: string;
		/** Type of attachment. This field is mandatory and filled on server side - will be ignored if set in request body */
		type: 'AdaptiveCard';
		/** Version. This field is mandatory and filled on server side - will be ignored if set in request body */
		version: string;
		/** List of adaptive cards with the detailed information */
		body?: Array<RingCentralAdaptiveCardInfoRequestInput>;
		actions?: Array<RingCentralAdaptiveCardActionInput>;
		selectAction?: RingCentralAdaptiveCardSelectActionInput;
		fallbackText?: string;
		/** Specifies the background image of a card */
		backgroundImage?: string | RingCentralBackgroundImageInput;
		/** Specifies the minimum height of the card in pixels */
		minHeight?: string;
		/** Specifies what should be spoken for this entire card. This is simple text or SSML fragment */
		speak?: string;
		/** The 2-letter ISO-639-1 language used in the card. Used to localize any date/time functions */
		lang?: 'en' | 'fr' | 'es';
		verticalContentAlignment?: RingCentralVerticalContentAlignmentInput;
	};
	'ai.analyzeInteraction': {
		/** The webhook URI to which the job response will be returned */
		webhook: string;
		/** Publicly facing uri */
		contentUri?: string;
		/** The encoding of the original audio */
		encoding?: 'Mpeg' | 'Mp4' | 'Wav' | 'Webm' | 'Webp' | 'Aac' | 'Avi' | 'Ogg';
		/** Language spoken in the audio file. */
		languageCode?: string;
		/** Source of the audio file eg: Phone, RingCentral, GoogleMeet, Zoom etc */
		source?: string;
		/** Type of the audio */
		audioType?:
			| 'CallCenter'
			| 'Meeting'
			| 'EarningsCalls'
			| 'Interview'
			| 'PressConference'
			| 'Voicemail';
		/** Set to True if the input audio is multi-channel and each channel has a separate speaker. */
		separateSpeakerPerChannel?: boolean;
		/** Number of speakers in the file, omit parameter if unknown */
		speakerCount?: number;
		/** Optional set of speakers to be identified from the call. */
		speakerIds?: Array<string>;
		/** Apply voice activity detection. */
		enableVoiceActivityDetection?: boolean;
		insights?: Array<RingCentralInsightsEnumInput>;
		/** Indicates the words/phrases that will be used for boosting the transcript. This can help to boost accuracy for cases like Person Names, Company names etc. */
		speechContexts?: Array<RingCentralSpeechContextPhrasesInputInput>;
	};
	'ai.diarize': {
		/** The webhook URI to which the job response will be returned */
		webhook: string;
		/** Publicly facing uri */
		contentUri?: string;
		/** The encoding of the original audio */
		encoding?: 'Mpeg' | 'Mp4' | 'Wav' | 'Webm' | 'Webp' | 'Aac' | 'Avi' | 'Ogg';
		/** Language spoken in the audio file. */
		languageCode?: string;
		/** Source of the audio file eg: Phone, RingCentral, GoogleMeet, Zoom etc */
		source?: string;
		/** Type of the audio */
		audioType?:
			| 'CallCenter'
			| 'Meeting'
			| 'EarningsCalls'
			| 'Interview'
			| 'PressConference'
			| 'Voicemail';
		/** Set to True if the input audio is multi-channel and each channel has a separate speaker. */
		separateSpeakerPerChannel?: boolean;
		/** Number of speakers in the file, omit parameter if unknown */
		speakerCount?: number;
		/** Optional set of speakers to be identified from the call. */
		speakerIds?: Array<string>;
		/** Apply voice activity detection. */
		enableVoiceActivityDetection?: boolean;
	};
	'ai.getJob': {
		/** The job id to which status will be fetched */
		jobId: string;
	};
	'ai.identifySpeakers': {
		/** The webhook URI to which the job response will be returned */
		webhook: string;
		/** Publicly facing uri */
		contentUri?: string;
		/** The encoding of the original audio */
		encoding?: 'Mpeg' | 'Mp4' | 'Wav' | 'Webm' | 'Webp' | 'Aac' | 'Avi' | 'Ogg';
		/** Language spoken in the audio file. */
		languageCode?: string;
		/** Source of the audio file eg: Phone, RingCentral, GoogleMeet, Zoom etc */
		source?: string;
		/** Type of the audio */
		audioType?:
			| 'CallCenter'
			| 'Meeting'
			| 'EarningsCalls'
			| 'Interview'
			| 'PressConference'
			| 'Voicemail';
		/** Set of enrolled speakers to be identified from the media. */
		speakerIds?: Array<string>;
		/** Apply voice activity detection. */
		enableVoiceActivityDetection?: boolean;
	};
	'ai.punctuate': {
		/** The webhook URI to which the job response will be returned */
		webhook: string;
		texts: Array<string>;
	};
	'ai.summarize': {
		/** The webhook URI to which the job response will be returned */
		webhook: string;
		/** Type of summary to be computed */
		summaryType:
			| 'Extractive'
			| 'AbstractiveShort'
			| 'AbstractiveLong'
			| 'AbstractiveAll'
			| 'All';
		utterances: Array<RingCentralSummaryUnitInput>;
	};
	'ai.transcribe': {
		/** The webhook URI to which the job response will be returned */
		webhook: string;
		/** Publicly facing uri */
		contentUri?: string;
		/** The encoding of the original audio */
		encoding?: 'Mpeg' | 'Mp4' | 'Wav' | 'Webm' | 'Webp' | 'Aac' | 'Avi' | 'Ogg';
		/** Language spoken in the audio file. */
		languageCode?: string;
		/** Source of the audio file eg: Phone, RingCentral, GoogleMeet, Zoom etc */
		source?: string;
		/** Type of the audio */
		audioType?:
			| 'CallCenter'
			| 'Meeting'
			| 'EarningsCalls'
			| 'Interview'
			| 'PressConference'
			| 'Voicemail';
		/** Indicates that the input audio is multi-channel and each channel has a separate speaker. */
		separateSpeakerPerChannel?: boolean;
		/** Number of speakers in the file, omit parameter if unknown */
		speakerCount?: number;
		/** Optional set of speakers to be identified from the call. */
		speakerIds?: Array<string>;
		/** Apply voice activity detection. */
		enableVoiceActivityDetection?: boolean;
		/** Enables Smart Punctuation API. */
		enablePunctuation?: boolean;
		/** Tags each word corresponding to the speaker. */
		enableSpeakerDiarization?: boolean;
		/** Indicates the words/phrases that will be used for boosting the transcript. This can help to boost accuracy for cases like Person Names, Company names etc. */
		speechContexts?: Array<RingCentralSpeechContextPhrasesInputInput>;
	};
	'analytics.aggregateCalls': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** The current page number (positive numbers only) */
		page?: number;
		/** Number of records displayed on a page (positive numbers only, max value of 200) */
		perPage?: number;
		grouping: RingCentralGroupingInput;
		timeSettings: RingCentralTimeSettingsInput;
		callFilters?: RingCentralCallFiltersInput;
		responseOptions: RingCentralAggregationResponseOptionsInput;
	};
	'analytics.callsTimeline': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Aggregation interval */
		interval: RingCentralIntervalInput;
		/** The current page number (positive numbers only) */
		page?: number;
		/** Number of records displayed on a page (positive numbers only, max value of 20) */
		perPage?: number;
		grouping: RingCentralGroupingInput;
		timeSettings: RingCentralTimeSettingsInput;
		callFilters?: RingCentralCallFiltersInput;
		responseOptions: RingCentralTimelineResponseOptionsInput;
	};
	'answeringRules.create': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Specifies if the rule is active or inactive. The default value is `true` */
		enabled?: boolean;
		/** Type of an answering rule. The 'Custom' value should be specified */
		type: string;
		/** Name of an answering rule specified by user */
		name: string;
		/** Answering rule will be applied when calls are received from the specified caller(s) */
		callers?: Array<RingCentralCallersInfoRequestInput>;
		/** Answering rules are applied when calling to selected number(s) */
		calledNumbers?: Array<RingCentralCalledNumberInfoInput>;
		schedule?: RingCentralScheduleInfoInput;
		/** Specifies how incoming calls are forwarded */
		callHandlingAction?:
			| 'ForwardCalls'
			| 'UnconditionalForwarding'
			| 'AgentQueue'
			| 'TransferToExtension'
			| 'TakeMessagesOnly'
			| 'PlayAnnouncementOnly'
			| 'SharedLines';
		forwarding?: RingCentralForwardingInfoInput;
		unconditionalForwarding?: RingCentralUnconditionalForwardingInfoInput;
		queue?: RingCentralQueueInfoInput;
		transfer?: RingCentralTransferredExtensionInfoInput;
		voicemail?: RingCentralVoicemailInfoInput;
		missedCall?: RingCentralMissedCallInfoInput;
		/** Greetings applied for an answering rule; only predefined greetings can be applied, see Dictionary Greeting List */
		greetings?: Array<RingCentralGreetingInfoInput>;
		/** Call screening status. 'Off' - no call screening; 'NoCallerId' - if caller ID is missing, then callers are asked to say their name before connecting; 'UnknownCallerId' - if caller ID is not in contact list, then callers are asked to say their name before connecting; 'Always' - the callers are… */
		screening?: 'Off' | 'NoCallerId' | 'UnknownCallerId' | 'Always';
	};
	'answeringRules.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a call handling rule */
		ruleId: string;
	};
	'answeringRules.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a call handling rule */
		ruleId: string;
		/** Indicates whether inactive numbers should be returned or not */
		showInactiveNumbers?: boolean;
	};
	'answeringRules.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Filters custom call handling rules of the extension */
		type?: 'Custom';
		view?: 'Detailed' | 'Simple';
		/** If true, then only active call handling rules are returned */
		enabledOnly?: boolean;
		/** The result set page number (1-indexed) to return */
		page?: number;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
	};
	'answeringRules.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a call handling rule */
		ruleId: string;
		/** Identifier of an answering rule */
		id?: string;
		forwarding?: RingCentralForwardingInfoCreateRuleRequestInput;
		/** Specifies if the rule is active or inactive. The default value is `true` */
		enabled?: boolean;
		/** Name of an answering rule specified by user */
		name?: string;
		/** Answering rule will be applied when calls are received from the specified caller(s) */
		callers?: Array<RingCentralCallersInfoRequestInput>;
		/** Answering rules are applied when calling to selected number(s) */
		calledNumbers?: Array<RingCentralCalledNumberInfoInput>;
		schedule?: RingCentralScheduleInfoInput;
		/** Specifies how incoming calls are forwarded */
		callHandlingAction?:
			| 'ForwardCalls'
			| 'UnconditionalForwarding'
			| 'AgentQueue'
			| 'TransferToExtension'
			| 'TakeMessagesOnly'
			| 'PlayAnnouncementOnly'
			| 'SharedLines';
		/** Type of an answering rule */
		type?: 'BusinessHours' | 'AfterHours' | 'Custom';
		unconditionalForwarding?: RingCentralUnconditionalForwardingInfoInput;
		queue?: RingCentralQueueInfoInput;
		voicemail?: RingCentralVoicemailInfoInput;
		missedCall?: RingCentralMissedCallInfoInput;
		/** Greetings applied for an answering rule; only predefined greetings can be applied, see Dictionary Greeting List */
		greetings?: Array<RingCentralGreetingInfoInput>;
		/** Call screening status. 'Off' - no call screening; 'NoCallerId' - if caller ID is missing, then callers are asked to say their name before connecting; 'UnknownCallerId' - if caller ID is not in contact list, then callers are asked to say their name before connecting; 'Always' - the callers are… */
		screening?: 'Off' | 'NoCallerId' | 'UnknownCallerId' | 'Always';
		/** Indicates whether inactive numbers should be returned or not */
		showInactiveNumbers?: boolean;
		transfer?: RingCentralTransferredExtensionInfoInput;
	};
	'apiInfo.getVersion': {
		/** API version to be requested, for example 'v1.0' */
		apiVersion: string;
	};
	'apiInfo.listVersions': Record<string, never>;
	'auditTrail.search': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** The beginning of the time range to return records in ISO 8601 format in UTC timezone, default is "eventTimeFrom"-24 hours */
		eventTimeFrom?: string;
		/** The end of the time range to return records in ISO 8601 format in UTC timezone, default is the current time */
		eventTimeTo?: string;
		/** List of extension IDs of change initiators. */
		initiatorIds?: Array<string>;
		/** Page number in the result set */
		page?: number;
		/** Number of records to be returned per page. */
		perPage?: number;
		/** List of extension (user) IDs affected by this action. */
		targetIds?: Array<string>;
		/** Site ID to apply as a filter */
		siteId?: string;
		/** List of action IDs (exact keys) to search for (alternatively "excludeActionIds" option can be used). */
		actionIds?: Array<'CHANGE_SECRET_INFO' | 'CHANGE_USER_INFO'>;
		/** The (sub)string to search, applied to the following fields: - initiator.name - initiator.role - initiator.extensionNumber - target.name - target.extensionNumber - details.parameters.value */
		searchString?: string;
		/** List of action IDs (exact keys) to exclude from your search (alternatively "actionIds" option can be used). */
		excludeActionIds?: Array<'CHANGE_SECRET_INFO' | 'CHANGE_USER_INFO'>;
	};
	'callLog.deleteMany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** The time boundary to delete all older records in ISO 8601 format including timezone, for example *2016-03-10T18:07:52.534Z*. The default value is current time */
		dateTo?: string;
	};
	'callLog.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a call log record. Multiple values are supported */
		callRecordId: string;
		/** Defines the level of details for returned call records */
		view?: 'Simple' | 'Detailed';
	};
	'callLog.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Short extension number of a user. If specified, returns call log for this particular extension only. Cannot be combined with `phoneNumber` filter */
		extensionNumber?: string;
		/** Phone number of a caller/callee in e.164 format without a '+' sign. If specified, all incoming/outgoing calls from/to this phone number are returned. */
		phoneNumber?: string;
		/** Indicates then calls from/to blocked numbers are returned */
		showBlocked?: boolean;
		/** The direction of call records to be included in the result. If omitted, both inbound and outbound calls are returned. Multiple values are supported */
		direction?: Array<RingCentralCallDirectionEnumInput>;
		/** Internal identifier of a call session */
		sessionId?: string;
		/** The type of call records to be included in the result. If omitted, all call types are returned. Multiple values are supported */
		type?: Array<RingCentralCallTypeEnumInput>;
		/** The type of call transport. Multiple values are supported. By default, this filter is disabled */
		transport?: Array<RingCentralCallTransportEnumInput>;
		/** Defines the level of details for returned call records */
		view?: 'Simple' | 'Detailed';
		/** Deprecated, replaced with `recordingType` filter, still supported for compatibility reasons. Indicates if only recorded calls should be returned. If both `withRecording` and `recordingType` parameters are specified, then `withRecording` is ignored */
		withRecording?: boolean;
		/** Indicates that call records with recordings of particular type should be returned. If omitted, then calls with and without recordings are returned */
		recordingType?: 'Automatic' | 'OnDemand' | 'All';
		/** The end of the time range to return call records in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z. The default value is current time */
		dateTo?: string;
		/** The beginning of the time range to return call records in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z. The default value is `dateTo` minus 24 hours */
		dateFrom?: string;
		/** Internal identifier of a telephony session */
		telephonySessionId?: string;
		/** Indicates the page number to retrieve. Only positive number values are allowed */
		page?: number;
		/** Indicates the page size (number of items). The default value is 100. The maximum value for `Simple` view is 1000, for `Detailed` view - 250 */
		perPage?: number;
		/** Indicates that deleted calls records should be returned */
		showDeleted?: boolean;
	};
	'callLog.listActive': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** The direction of call records to be included in the result. If omitted, both inbound and outbound calls are returned. Multiple values are supported */
		direction?: Array<RingCentralCallDirectionEnumInput>;
		/** Defines the level of details for returned call records */
		view?: 'Simple' | 'Detailed';
		/** The type of call records to be included in the result. If omitted, all call types are returned. Multiple values are supported */
		type?: Array<RingCentralCallTypeEnumInput>;
		/** The type of call transport. Multiple values are supported. By default, this filter is disabled */
		transport?: Array<RingCentralCallTransportEnumInput>;
		/** Conference call type: RCC or RC Meetings. If not specified, no conference call filter applied */
		conferenceType?: Array<'AudioConferencing' | 'Meetings'>;
		/** Indicates the page number to retrieve. Only positive number values are allowed */
		page?: number;
		/** Indicates the page size (number of items) */
		perPage?: number;
	};
	'callLog.sync': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Type of call log synchronization request */
		syncType?: RingCentralCallLogSyncTypeEnumInput & RingCentralJsonValue;
		/** A `syncToken` value from the previous sync response (for `ISync` mode only, mandatory) */
		syncToken?: string;
		/** The start datetime for resulting records in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z. The default value is the current moment */
		dateFrom?: string;
		/** For `FSync` mode this parameter is mandatory, it limits the number of records to be returned in response. For `ISync` mode this parameter specifies the number of records to extend the sync frame with to the past (the maximum number of records is 250) */
		recordCount?: number;
		/** Type of calls to be returned */
		statusGroup?: Array<'Missed' | 'All'>;
		/** Defines the level of details for returned call records */
		view?: 'Simple' | 'Detailed';
		/** Supported for `ISync` mode. Indicates that deleted call records should be returned */
		showDeleted?: boolean;
		/** Deprecated, replaced with `recordingType` filter, still supported for compatibility reasons. Indicates if only recorded calls should be returned. If both `withRecording` and `recordingType` parameters are specified, then `withRecording` is ignored */
		withRecording?: boolean;
		/** Indicates that call records with recordings of particular type should be returned. If omitted, then calls with and without recordings are returned */
		recordingType?: 'Automatic' | 'OnDemand' | 'All';
	};
	'callMonitoringGroups.assignMembers': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call monitoring group */
		groupId: string;
		addedExtensions?: Array<RingCentralCallMonitoringExtensionInfoInput>;
		updatedExtensions?: Array<RingCentralCallMonitoringExtensionInfoInput>;
		removedExtensions?: Array<RingCentralCallMonitoringExtensionInfoInput>;
	};
	'callMonitoringGroups.create': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Name of a group */
		name: string;
	};
	'callMonitoringGroups.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call monitoring group */
		groupId: string;
	};
	'callMonitoringGroups.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Indicates a page number to retrieve. Only positive number values are allowed */
		page?: number;
		/** Indicates a page size (number of items) */
		perPage?: number;
		/** Internal identifier of an extension that is a member of every group within the result */
		memberExtensionId?: string;
	};
	'callMonitoringGroups.listMembers': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call monitoring group */
		groupId: string;
		/** Indicates a page number to retrieve. Only positive number values are allowed */
		page?: number;
		/** Indicates a page size (number of items) */
		perPage?: number;
	};
	'callMonitoringGroups.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call monitoring group */
		groupId: string;
		/** Name of a group */
		name: string;
	};
	'callParties.answer': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call party */
		partyId: string;
		/** Device ID that is used to answer to incoming call. */
		deviceId?: string;
	};
	'callParties.bridge': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call party */
		partyId: string;
		/** Internal identifier of the call session to connect to (bridged): the second call. Sent in the body as `telephonySessionId` */
		targetTelephonySessionId: string;
		/** Internal identifier of the call party to connect to (bridged), in the second call. Sent in the body as `partyId` */
		targetPartyId: string;
	};
	'callParties.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call party */
		partyId: string;
	};
	'callParties.flip': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call party */
		partyId: string;
		/** Call flip id */
		callFlipId?: string;
	};
	'callParties.forward': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call party */
		partyId: string;
		/** Phone number */
		phoneNumber?: string;
		/** Voicemail owner extension identifier */
		voicemail?: string;
		/** Extension short number */
		extensionNumber?: string;
	};
	'callParties.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call party */
		partyId: string;
	};
	'callParties.hold': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call party */
		partyId: string;
		/** Protocol for hold mode initiation */
		proto?: 'Auto' | 'RC' | 'BroadWorks' | 'DisconnectHolder';
	};
	'callParties.ignore': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call party */
		partyId: string;
		/** Internal device identifier */
		deviceId: string;
	};
	'callParties.park': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call party */
		partyId: string;
	};
	'callParties.pickup': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call party */
		partyId: string;
		/** Device identifier that is used to pick up the parked call. */
		deviceId: string;
	};
	'callParties.reject': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call party */
		partyId: string;
	};
	'callParties.reply': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call party */
		partyId: string;
		/** Text to reply */
		replyWithText?: string;
		replyWithPattern?: RingCentralReplyWithPatternInput;
	};
	'callParties.startRecording': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call party */
		partyId: string;
	};
	'callParties.supervise': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call party */
		partyId: string;
		/** Supervising mode */
		mode: 'Listen';
		/** Internal identifier of a supervisor's device */
		supervisorDeviceId: string;
		/** Mailbox ID of a user that will be monitored */
		agentExtensionId: string;
		/** Specifies if auto-answer SIP header should be sent. If auto-answer is set to `true`, the call is automatically answered by the supervising party, if set to `false` - then the supervising party has to accept or decline the monitored call */
		autoAnswer?: boolean;
		/** Specifies session description protocol (SDP) setting. The possible values are 'sendOnly' (only sending) meaning one-way audio streaming; and 'sendRecv' (sending/receiving) meaning two-way audio streaming */
		mediaSDP?: 'sendOnly' | 'sendRecv';
	};
	'callParties.transfer': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call party */
		partyId: string;
		/** Phone number */
		phoneNumber?: string;
		/** Voicemail owner extension identifier */
		voicemail?: string;
		/** Park orbit identifier */
		parkOrbit?: string;
		/** Extension short number */
		extensionNumber?: string;
	};
	'callParties.unhold': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call party */
		partyId: string;
	};
	'callParties.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call party */
		partyId: string;
		party?: RingCentralPartyUpdateInfoInput;
	};
	'callParties.updateRecording': {
		/** Identifies a brand of a logged-in user or a brand of a sign-up session */
		brandId: string;
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call party */
		partyId: string;
		/** Internal identifier of a recording */
		recordingId: string;
		/** Recording status */
		active?: boolean;
	};
	'callQueues.assignMembers': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call queue group */
		groupId: string;
		addedExtensionIds?: Array<string>;
		removedExtensionIds?: Array<string>;
	};
	'callQueues.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		groupId: string;
	};
	'callQueues.getOverflowSettings': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call queue */
		callQueueId: string;
	};
	'callQueues.getPresence': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call queue extension */
		groupId: string;
	};
	'callQueues.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Indicates a page number to retrieve. Only positive number values are accepted */
		page?: number;
		/** Indicates a page size (number of items) */
		perPage?: number;
		/** Internal identifier of an extension that is a member of every group within the result */
		memberExtensionId?: string;
	};
	'callQueues.listMembers': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call queue group */
		groupId: string;
		/** Indicates a page number to retrieve. Only positive number values are allowed */
		page?: number;
		/** Indicates a page size (number of items) */
		perPage?: number;
	};
	'callQueues.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call queue group */
		groupId: string;
		/** Link to a call queue */
		uri?: string;
		/** Internal identifier of a call queue */
		id?: string;
		/** Extension number of a call queue */
		extensionNumber?: string;
		/** Name of a call queue */
		name?: string;
		/** Call queue status */
		status?: 'Enabled' | 'Disabled' | 'NotActivated';
		/** Indicates whether it is an emergency call queue extension or not */
		subType?: 'Emergency';
		serviceLevelSettings?: RingCentralCallQueueServiceLevelSettingsInput;
		/** Allows members to change their queue status */
		editableMemberStatus?: boolean;
		/** Alert timer or pickup setting. Delay time in seconds before call queue group members are notified when calls are queued */
		alertTimer?:
			| 5
			| 10
			| 15
			| 20
			| 30
			| 45
			| 60
			| 120
			| 180
			| 240
			| 300
			| 360
			| 420
			| 480
			| 540
			| 600;
	};
	'callQueues.updateForUser': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** List of queues where an extension is an agent */
		records?: Array<RingCentralQueueShortInfoResourceInput>;
	};
	'callQueues.updateOverflowSettings': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call queue */
		callQueueId: string;
		/** Call queue overflow status */
		enabled?: boolean;
		items?: Array<RingCentralCallQueueIdResourceInput>;
	};
	'callQueues.updatePresence': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call queue extension */
		groupId: string;
		records?: Array<RingCentralCallQueueUpdateMemberPresenceInput>;
	};
	'callRecordingSettings.deleteAllCustomGreetings': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
	};
	'callRecordingSettings.deleteCustomGreeting': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a greeting */
		greetingId: string;
	};
	'callRecordingSettings.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
	};
	'callRecordingSettings.listCustomGreetings': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		type?: 'StartRecording' | 'StopRecording' | 'AutomaticRecording';
	};
	'callRecordingSettings.listExtensions': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
	};
	'callRecordingSettings.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		onDemand?: RingCentralOnDemandResourceInput;
		automatic?: RingCentralAutomaticRecordingResourceInput;
		/** Collection of Greeting Info */
		greetings?: Array<RingCentralGreetingResourceInput>;
	};
	'callRecordingSettings.updateExtensions': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		addedExtensions?: Array<RingCentralCallRecordingExtensionResourceInput>;
		updatedExtensions?: Array<RingCentralCallRecordingExtensionResourceInput>;
		removedExtensions?: Array<RingCentralCallRecordingExtensionResourceInput>;
	};
	'callRecordings.deleteMany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Call recordings ID(s) to delete */
		records: Array<string>;
	};
	'callRecordings.download': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call recording (returned in Call Log) */
		recordingId: string;
		/** Whether the content is expected to be displayed in the browser, or downloaded and saved locally */
		contentDisposition?: 'Inline' | 'Attachment';
		/** The default filename of the file to be downloaded */
		contentDispositionFilename?: string;
	};
	'callRecordings.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call recording (returned in Call Log) */
		recordingId: string;
	};
	'callerBlocking.addNumber': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** A blocked/allowed phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format */
		phoneNumber?: string;
		/** Custom name of a blocked/allowed phone number */
		label?: string;
		status?: RingCentralBlockedNumberStatusEnumInput;
	};
	'callerBlocking.deleteNumber': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a blocked number entry */
		blockedNumberId: string;
	};
	'callerBlocking.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
	};
	'callerBlocking.getNumber': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a blocked number entry */
		blockedNumberId: string;
	};
	'callerBlocking.listNumbers': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** The result set page number (1-indexed) to return */
		page?: number;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		status?: RingCentralBlockedNumberStatusEnumInput;
	};
	'callerBlocking.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Call blocking options: either specific or all calls and faxes */
		mode?: 'Specific' | 'All';
		/** Determines how to handle calls with no caller ID in 'Specific' mode */
		noCallerId?: 'BlockCallsAndFaxes' | 'BlockFaxes' | 'Allow';
		/** Blocking settings for pay phones */
		payPhones?: 'Block' | 'Allow';
		/** List of greetings played for blocked callers */
		greetings?: Array<RingCentralBlockedCallerGreetingInfoInput>;
	};
	'callerBlocking.updateNumber': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a blocked number entry */
		blockedNumberId: string;
		/** A blocked/allowed phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format */
		phoneNumber?: string;
		/** Custom name of a blocked/allowed phone number */
		label?: string;
		status?: RingCentralBlockedNumberStatusEnumInput;
	};
	'calls.bringIn': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Internal identifier of a call session */
		sessionId: string;
		/** Internal identifier of a party that should be added to the call session */
		partyId: string;
	};
	'calls.callOut': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		from: RingCentralMakeCallOutCallerInfoRequestFromInput;
		to: RingCentralMakeCallOutCallerInfoRequestToInput;
		countryId?: RingCentralCountryIdInput;
	};
	'calls.drop': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
	};
	'calls.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** The date and time of a call session latest change */
		timestamp?: string;
		/** The time frame of awaiting for a status change before sending the resulting one in response */
		timeout?: string;
	};
	'calls.startConference': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
	};
	'calls.supervise': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call session */
		telephonySessionId: string;
		/** Supervising mode */
		mode: 'Listen';
		/** Internal identifier of a supervisor's device which will be used for call session monitoring */
		supervisorDeviceId: string;
		/** Extension identifier of the user that will be monitored */
		agentExtensionId?: string;
		/** Specifies if auto-answer SIP header should be sent. If auto-answer is set to `true`, the call is automatically answered by the supervising party, if set to `false` - then the supervising party has to accept or decline the monitored call */
		autoAnswer?: boolean;
		/** Specifies session description protocol setting */
		mediaSDP?: 'sendOnly' | 'sendRecv';
	};
	'chats.favorite': {
		/** Internal identifier of a chat to add to favorite list. */
		chatId: string;
	};
	'chats.get': {
		/** Internal identifier of a chat. If tilde (~) is specified, then `/me` (Personal) chat will be returned */
		chatId: string;
	};
	'chats.list': {
		/** Type of chats to be fetched. By default, all type of chats will be fetched */
		type?: Array<'Personal' | 'Direct' | 'Group' | 'Team' | 'Everyone'>;
		/** Number of chats to be fetched by one request. The maximum value is 250, by default - 30. */
		recordCount?: number;
		/** Pagination token. */
		pageToken?: string;
	};
	'chats.listFavorites': {
		/** Max number of chats to be fetched by one request (Not more than 250). */
		recordCount?: number;
	};
	'chats.listRecent': {
		/** Type of chats to be fetched. By default, all chat types are returned */
		type?: Array<'Everyone' | 'Group' | 'Personal' | 'Direct' | 'Team'>;
		/** Max number of chats to be fetched by one request (Not more than 250). */
		recordCount?: number;
	};
	'chats.unfavorite': {
		/** Internal identifier of a chat to remove from favorite list. */
		chatId: string;
	};
	'companyAnsweringRules.create': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Name of an answering rule specified by user. Max number of symbols is 30. The default value is 'My Rule N' where 'N' is the first free number */
		name?: string;
		/** Specifies if the rule is active or inactive. The default value is `true` */
		enabled?: boolean;
		/** Type of an answering rule, the default value is 'Custom' = ['BusinessHours', 'AfterHours', 'Custom'] */
		type?: 'BusinessHours' | 'AfterHours' | 'Custom';
		/** Answering rule will be applied when calls are received from the specified caller(s) */
		callers?: Array<RingCentralCompanyAnsweringRuleCallersInfoRequestInput>;
		/** Answering rule will be applied when calling the specified number(s) */
		calledNumbers?: Array<RingCentralCompanyAnsweringRuleCalledNumberInfoInput>;
		schedule?: RingCentralCompanyAnsweringRuleScheduleInfoRequestInput;
		/** Specifies how incoming calls are forwarded. The default value is 'Operator' 'Operator' - play company greeting and forward to operator extension 'Disconnect' - play company greeting and disconnect 'Bypass' - bypass greeting to go to selected extension = ['Operator', 'Disconnect', 'Bypass'] */
		callHandlingAction?: 'Operator' | 'Disconnect' | 'Bypass';
		extension?: RingCentralCompanyAnsweringRuleExtensionInfoRequestInput;
		/** Greetings applied for an answering rule; only predefined greetings can be applied, see Dictionary Greeting List */
		greetings?: Array<RingCentralGreetingInfoInput>;
	};
	'companyAnsweringRules.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call handling rule */
		ruleId: string;
	};
	'companyAnsweringRules.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call handling rule */
		ruleId: string;
	};
	'companyAnsweringRules.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** The result set page number (1-indexed) to return */
		page?: number;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
	};
	'companyAnsweringRules.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call handling rule */
		ruleId: string;
		/** Specifies if a rule is active or inactive. The default value is `true` */
		enabled?: boolean;
		/** Name of an answering rule specified by user. Max number of symbols is 30. The default value is 'My Rule N' where 'N' is the first free number */
		name?: string;
		/** Answering rule will be applied when calls are received from the specified caller(s) */
		callers?: Array<RingCentralCompanyAnsweringRuleCallersInfoRequestInput>;
		/** Answering rule will be applied when calling the specified number(s) */
		calledNumbers?: Array<RingCentralCompanyAnsweringRuleCalledNumberInfoInput>;
		schedule?: RingCentralCompanyAnsweringRuleScheduleInfoRequestInput;
		/** Specifies how incoming calls are forwarded. The default value is 'Operator' 'Operator' - play company greeting and forward to operator extension 'Disconnect' - play company greeting and disconnect 'Bypass' - bypass greeting to go to selected extension = ['Operator', 'Disconnect','Bypass'] */
		callHandlingAction?: 'Operator' | 'Disconnect' | 'Bypass';
		/** Type of an answering rule */
		type?: 'BusinessHours' | 'AfterHours' | 'Custom';
		extension?: RingCentralCompanyAnsweringRuleCallersInfoRequestInput;
		/** Greetings applied for an answering rule; only predefined greetings can be applied, see Dictionary Greeting List */
		greetings?: Array<RingCentralGreetingInfoInput>;
	};
	'companyCallLog.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a call log record. Multiple values are supported */
		callRecordId: string;
		/** Defines the level of details for returned call records */
		view?: 'Simple' | 'Detailed';
	};
	'companyCallLog.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Short extension number of a user. If specified, returns call log for this particular extension only. Cannot be combined with `phoneNumber` filter */
		extensionNumber?: string;
		/** Phone number of a caller/callee in e.164 format without a '+' sign. If specified, all incoming/outgoing calls from/to this phone number are returned. */
		phoneNumber?: string;
		/** The direction of call records to be included in the result. If omitted, both inbound and outbound calls are returned. Multiple values are supported */
		direction?: Array<RingCentralCallDirectionEnumInput>;
		/** The type of call records to be included in the result. If omitted, all call types are returned. Multiple values are supported */
		type?: Array<RingCentralCallTypeEnumInput>;
		/** Defines the level of details for returned call records */
		view?: 'Simple' | 'Detailed';
		/** Deprecated, replaced with `recordingType` filter, still supported for compatibility reasons. Indicates if only recorded calls should be returned. If both `withRecording` and `recordingType` parameters are specified, then `withRecording` is ignored */
		withRecording?: boolean;
		/** Indicates that call records with recordings of particular type should be returned. If omitted, then calls with and without recordings are returned */
		recordingType?: 'Automatic' | 'OnDemand' | 'All';
		/** The beginning of the time range to return call records in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z. The default value is `dateTo` minus 24 hours */
		dateFrom?: string;
		/** The end of the time range to return call records in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z. The default value is current time */
		dateTo?: string;
		/** Internal identifier of a call session */
		sessionId?: string;
		/** Internal identifier of a telephony session */
		telephonySessionId?: string;
		/** Indicates the page number to retrieve. Only positive number values are accepted */
		page?: number;
		/** Indicates the page size (number of items) */
		perPage?: number;
	};
	'companyCallLog.listActive': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** The direction of call records to be included in the result. If omitted, both inbound and outbound calls are returned. Multiple values are supported */
		direction?: Array<RingCentralCallDirectionEnumInput>;
		/** Defines the level of details for returned call records */
		view?: 'Simple' | 'Detailed';
		/** The type of call records to be included in the result. If omitted, all call types are returned. Multiple values are supported */
		type?: Array<RingCentralCallTypeEnumInput>;
		/** The type of call transport. Multiple values are supported. By default, this filter is disabled */
		transport?: Array<RingCentralCallTransportEnumInput>;
		/** Conference call type: RCC or RC Meetings. If not specified, no conference call filter applied */
		conferenceType?: Array<'AudioConferencing' | 'Meetings'>;
		/** Indicates the page number to retrieve. Only positive number values are accepted */
		page?: number;
		/** Indicates the page size (number of items) */
		perPage?: number;
	};
	'companyCallLog.sync': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Type of call log synchronization request */
		syncType?: RingCentralCallLogSyncTypeEnumInput & RingCentralJsonValue;
		/** Value of syncToken property of last sync request response. Mandatory parameter for 'ISync' sync type */
		syncToken?: string;
		/** The start datetime for resulting records in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z. The default value is the current moment */
		dateFrom?: string;
		/** For `FSync` mode this parameter is mandatory, it limits the number of records to be returned in response. For `ISync` mode this parameter specifies the number of records to extend the sync frame with to the past (the maximum number of records is 250) */
		recordCount?: number;
		/** Type of calls to be returned */
		statusGroup?: Array<'Missed' | 'All'>;
		/** Defines the level of details for returned call records */
		view?: 'Simple' | 'Detailed';
		/** Supported for `ISync` mode. Indicates that deleted call records should be returned */
		showDeleted?: boolean;
		/** Deprecated, replaced with `recordingType` filter, still supported for compatibility reasons. Indicates if only recorded calls should be returned. If both `withRecording` and `recordingType` parameters are specified, then `withRecording` is ignored */
		withRecording?: boolean;
		/** Indicates that call records with recordings of particular type should be returned. If omitted, then calls with and without recordings are returned */
		recordingType?: 'Automatic' | 'OnDemand' | 'All';
	};
	'companyGreetings.download': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a greeting */
		greetingId: string;
		/** Whether the content is expected to be displayed in the browser, or downloaded and saved locally */
		contentDisposition?: 'Inline' | 'Attachment';
		/** The default filename of the file to be downloaded */
		contentDispositionFilename?: string;
	};
	'companyGreetings.upload': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Type of greeting, specifying the case when the greeting is played. */
		type:
			| 'Company'
			| 'StartRecording'
			| 'StopRecording'
			| 'AutomaticRecording'
			| 'TemplateGreeting';
		/** Internal identifier of an answering rule */
		answeringRuleId?: string;
		/** Internal identifier of a language. See Get Language List */
		languageId?: string;
		/** Media file to upload */
		binary: FileInput;
	};
	'companySmsTemplates.create': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Name of a template */
		displayName: string;
		body?: RingCentralTemplateInfoInput;
		site?: RingCentralSiteInput;
	};
	'companySmsTemplates.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a text message template */
		templateId: string;
	};
	'companySmsTemplates.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a text message template */
		templateId: string;
	};
	'companySmsTemplates.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Site ID(s) to filter company message templates, associated with particular sites By default the value is all - templates with all sites will be returned */
		siteIds?: Array<string>;
	};
	'companySmsTemplates.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a text message template */
		templateId: string;
		/** Name of a template */
		displayName: string;
		body?: RingCentralTemplateInfoInput;
		site?: RingCentralSiteInput;
	};
	'complianceExports.create': {
		/** Starting time for data collection. The default value is `timeTo` minus 24 hours. Max allowed time frame between `timeFrom` and `timeTo` is 6 months */
		timeFrom?: string;
		/** Ending time for data collection. The default value is current time. Max allowed time frame between `timeFrom` and `timeTo` is 6 months */
		timeTo?: string;
		/** List of contacts which data is collected. The following data will be exported: posts, tasks, events, etc. posted by the user(s); posts addressing the user(s) via direct and @Mentions; tasks assigned to the listed user(s). The list of 30 users per request is supported. */
		contacts?: Array<RingCentralDataExportTaskContactInfoInput>;
		/** List of chats from which the data (posts, files, tasks, events, notes, etc.) will be collected. Maximum number of chats supported is 10 */
		chatIds?: Array<string>;
	};
	'complianceExports.get': {
		/** Internal identifier of a task to be retrieved */
		taskId: string;
	};
	'complianceExports.list': {
		/** Status of the task(s) to be returned. Multiple values are supported */
		status?: 'Accepted' | 'InProgress' | 'Completed' | 'Failed' | 'Expired';
		/** Page number to be retrieved; value range is > 0 */
		page?: number;
		/** Number of records to be returned per page; value range is 1 - 250 */
		perPage?: number;
	};
	'contacts.create': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Country code value complying with the [ISO 3166-1 alpha-2](https://ru.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. The default value is home country of the current extension */
		dialingPlan?: string;
		/** First name of a contact */
		firstName?: string;
		/** Last name of a contact */
		lastName?: string;
		/** Middle name of a contact */
		middleName?: string;
		/** Nick name of a contact */
		nickName?: string;
		/** Company name of a contact */
		company?: string;
		/** Job title of a contact */
		jobTitle?: string;
		/** Email of a contact */
		email?: string;
		/** Second email of a contact */
		email2?: string;
		/** Third email of a contact */
		email3?: string;
		/** Date of birth of a contact */
		birthday?: string;
		/** Contact home page URL */
		webPage?: string;
		/** Notes for a contact */
		notes?: string;
		/** Home phone number of a contact in e.164 (with "+") format */
		homePhone?: string;
		/** Second home phone number of a contact in e.164 (with "+") format */
		homePhone2?: string;
		/** Business phone of a contact in e.164 (with "+") format */
		businessPhone?: string;
		/** Second business phone of a contact in e.164 (with "+") format */
		businessPhone2?: string;
		/** Mobile phone of a contact in e.164 (with "+") format */
		mobilePhone?: string;
		/** Business fax number of a contact in e.164 (with "+") format */
		businessFax?: string;
		/** Company number of a contact in e.164 (with "+") format */
		companyPhone?: string;
		/** Phone number of a contact assistant in e.164 (with "+") format */
		assistantPhone?: string;
		/** Car phone number of a contact in e.164 (with "+") format */
		carPhone?: string;
		/** Other phone number of a contact in e.164 (with "+") format */
		otherPhone?: string;
		/** Other fax number of a contact in e.164 (with "+") format */
		otherFax?: string;
		/** Callback phone number of a contact in e.164 (with "+") format */
		callbackPhone?: string;
		homeAddress?: RingCentralContactAddressInfoInput;
		businessAddress?: RingCentralContactAddressInfoInput;
		otherAddress?: RingCentralContactAddressInfoInput;
		/** Contact ringtone. Max number of symbols is 64 */
		ringtoneIndex?: string;
	};
	'contacts.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** The list of contact identifiers (comma-separated) */
		contactId: number;
	};
	'contacts.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** The list of contact identifiers (comma-separated) */
		contactId: number;
	};
	'contacts.getUploadTask': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a task */
		taskId: string;
	};
	'contacts.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** If specified, only contacts which 'First name' or 'Last name' start with the mentioned substring will be returned. Case-insensitive */
		startsWith?: string;
		/** Sorts results by the specified property */
		sortBy?: Array<'FirstName' | 'LastName' | 'Company'>;
		/** The result set page number (1-indexed) to return */
		page?: number;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		/** Phone number in e.164 format */
		phoneNumber?: Array<string>;
	};
	'contacts.patch': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a contact record in the RingCentral database */
		contactId: number;
		/** Country code value complying with the [ISO 3166-1 alpha-2](https://ru.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. The default value is home country of the current extension */
		dialingPlan?: string;
		/** First name of a contact */
		firstName?: string | null;
		/** Last name of a contact */
		lastName?: string | null;
		/** Middle name of a contact */
		middleName?: string | null;
		/** Nick name of a contact */
		nickName?: string | null;
		/** Company name of a contact */
		company?: string | null;
		/** Job title of a contact */
		jobTitle?: string | null;
		/** Email of a contact */
		email?: string | null;
		/** Second email of a contact */
		email2?: string | null;
		/** Third email of a contact */
		email3?: string | null;
		/** Date of birth of a contact */
		birthday?: string | null;
		/** Contact home page URL */
		webPage?: string | null;
		/** Notes for a contact */
		notes?: string | null;
		/** Home phone number of a contact in e.164 (with "+") format */
		homePhone?: string | null;
		/** Second home phone number of a contact in e.164 (with "+") format */
		homePhone2?: string | null;
		/** Business phone of a contact in e.164 (with "+") format */
		businessPhone?: string | null;
		/** Second business phone of a contact in e.164 (with "+") format */
		businessPhone2?: string | null;
		/** Mobile phone of a contact in e.164 (with "+") format */
		mobilePhone?: string | null;
		/** Business fax number of a contact in e.164 (with "+") format */
		businessFax?: string | null;
		/** Company number of a contact in e.164 (with "+") format */
		companyPhone?: string | null;
		/** Phone number of a contact assistant in e.164 (with "+") format */
		assistantPhone?: string | null;
		/** Car phone number of a contact in e.164 (with "+") format */
		carPhone?: string | null;
		/** Other phone number of a contact in e.164 (with "+") format */
		otherPhone?: string | null;
		/** Other fax number of a contact in e.164 (with "+") format */
		otherFax?: string | null;
		/** Callback phone number of a contact in e.164 (with "+") format */
		callbackPhone?: string | null;
		homeAddress?: RingCentralContactAddressInfoInput | null;
		businessAddress?: RingCentralContactAddressInfoInput | null;
		otherAddress?: RingCentralContactAddressInfoInput | null;
		/** Contact ringtone. Max number of symbols is 64 */
		ringtoneIndex?: string | null;
	};
	'contacts.sync': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Type of synchronization */
		syncType?: 'FSync' | 'ISync';
		/** Value of syncToken property of the last sync request response */
		syncToken?: string;
		/** Number of records per page to be returned. Max number of records is 250, which is also the default. For 'FSync' - if the number of records exceeds the parameter value (either specified or default), all of the pages can be retrieved in several requests. For 'ISync' - if the number of records… */
		perPage?: number;
		/** Internal identifier of a page. It can be obtained from the 'nextPageId' parameter passed in response body */
		pageId?: number;
	};
	'contacts.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** The list of contact identifiers (comma-separated) */
		contactId: number;
		/** Country code value complying with the [ISO 3166-1 alpha-2](https://ru.wikipedia.org/wiki/ISO_3166-1_alpha-2) format. The default value is home country of the current extension */
		dialingPlan?: string;
		/** First name of a contact */
		firstName?: string;
		/** Last name of a contact */
		lastName?: string;
		/** Middle name of a contact */
		middleName?: string;
		/** Nick name of a contact */
		nickName?: string;
		/** Company name of a contact */
		company?: string;
		/** Job title of a contact */
		jobTitle?: string;
		/** Email of a contact */
		email?: string;
		/** Second email of a contact */
		email2?: string;
		/** Third email of a contact */
		email3?: string;
		/** Date of birth of a contact */
		birthday?: string;
		/** Contact home page URL */
		webPage?: string;
		/** Notes for a contact */
		notes?: string;
		/** Home phone number of a contact in e.164 (with "+") format */
		homePhone?: string;
		/** Second home phone number of a contact in e.164 (with "+") format */
		homePhone2?: string;
		/** Business phone of a contact in e.164 (with "+") format */
		businessPhone?: string;
		/** Second business phone of a contact in e.164 (with "+") format */
		businessPhone2?: string;
		/** Mobile phone of a contact in e.164 (with "+") format */
		mobilePhone?: string;
		/** Business fax number of a contact in e.164 (with "+") format */
		businessFax?: string;
		/** Company number of a contact in e.164 (with "+") format */
		companyPhone?: string;
		/** Phone number of a contact assistant in e.164 (with "+") format */
		assistantPhone?: string;
		/** Car phone number of a contact in e.164 (with "+") format */
		carPhone?: string;
		/** Other phone number of a contact in e.164 (with "+") format */
		otherPhone?: string;
		/** Other fax number of a contact in e.164 (with "+") format */
		otherFax?: string;
		/** Callback phone number of a contact in e.164 (with "+") format */
		callbackPhone?: string;
		homeAddress?: RingCentralContactAddressInfoInput;
		businessAddress?: RingCentralContactAddressInfoInput;
		otherAddress?: RingCentralContactAddressInfoInput;
		/** Contact ringtone. Max number of symbols is 64 */
		ringtoneIndex?: string;
	};
	'contacts.uploadMany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		records: Array<RingCentralAddressBookBulkUploadResourceInput>;
	};
	'conversations.create': {
		/** Identifier(s) of chat member(s). The maximum supported number of IDs is 15. User's own ID is optional. If `members` section is omitted then "Personal" chat will be returned */
		members: Array<{
			/** Internal identifier of a person */
			id?: string;
			/** Email of a person */
			email?: string;
		}>;
	};
	'conversations.get': {
		/** Internal identifier of a conversation to be returned. */
		chatId: string;
	};
	'conversations.list': {
		/** Number of conversations to be fetched by one request. The maximum value is 250, by default - 30 */
		recordCount?: number;
		/** Pagination token. */
		pageToken?: string;
	};
	'customFields.create': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Object category to attach custom fields */
		category?: 'User';
		/** Custom field display name */
		displayName?: string;
	};
	'customFields.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Custom field identifier */
		fieldId: string;
	};
	'customFields.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
	};
	'customFields.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Custom field identifier */
		fieldId: string;
		/** Custom field display name */
		displayName?: string;
	};
	'deviceInventory.add': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Device type. Use `OtherPhone` to indicate BYOD (customer provided) device */
		type: 'OtherPhone';
		/** Quantity of devices (total quantity should not exceed 50) */
		quantity: number;
		site?: {
			/** Site extension identifier or "main-site" for the main site */
			id?: string;
		};
	};
	'deviceInventory.deleteMany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** List of internal identifiers of the devices that should be deleted */
		records: Array<{
			/** Internal identifier of a device that should be deleted */
			deviceId?: string;
		}>;
	};
	'devices.addMany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		records: Array<RingCentralBulkAddDevicesItemInput>;
	};
	'devices.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a source device */
		deviceId: string;
		/** The flag that controls what to do with the number and device: - if the value of `keepAssetsInInventory` is `true`, the given device is moved to unassigned devices and the number is moved to the number inventory; - if the value of `keepAssetsInInventory` is `false`, the given device and number is… */
		keepAssetsInInventory: boolean;
	};
	'devices.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a device */
		deviceId: string;
		/** Specifies if an emergency address should be synchronized or not */
		syncEmergencyAddress?: boolean;
	};
	'devices.getSipInfo': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a device */
		deviceId: string;
	};
	'devices.listForExtension': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** The result set page number (1-indexed) to return */
		page?: number;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		/** Pooling type of device - Host - a device with standalone paid phone line which can be linked to a soft client instance - Guest - a device with a linked phone line - None - a device without a phone line or with specific line (free, BLA, etc.) */
		linePooling?: 'Host' | 'Guest' | 'None';
		/** Device feature or multiple features supported */
		feature?: RingCentralDeviceFeatureEnumInput;
		/** Device type */
		type?:
			| 'HardPhone'
			| 'SoftPhone'
			| 'OtherPhone'
			| 'MobileDevice'
			| 'BLA'
			| 'Paging'
			| 'WebPhone'
			| 'WebRTC'
			| 'Room';
		/** Phone line type */
		lineType?: RingCentralPhoneLineTypeEnumInput;
	};
	'devices.registerSip': {
		device?: RingCentralDeviceInfoRequestInput;
		/** SIP settings for device */
		sipInfo?: Array<RingCentralSIPInfoRequestInput>;
		/** Supported for Softphone clients only. If 'SoftphoneLineReassignment' feature is enabled the reassignment process can be initialized, however if there is no DL for the given user's device then SPR-131 error code will be returned. */
		softPhoneLineReassignment?: 'None' | 'Initialize' | 'Reassign';
	};
	'devices.replace': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a source device that is currently assigned to the given extension */
		deviceId: string;
		/** Internal identifier of a target device, to which the current one will be swapped */
		targetDeviceId?: string;
	};
	'devices.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a device */
		deviceId: string;
		prestatement?: boolean;
		emergencyServiceAddress?: RingCentralEmergencyServiceAddressResourceRequestInput;
		emergency?: RingCentralDeviceEmergencyInfoInput;
		extension?: RingCentralDeviceUpdateExtensionInfoInput;
		phoneLines?: RingCentralDeviceUpdatePhoneLinesInfoInput;
		/** Supported only for devices assigned to Limited extensions. If true, enables users to log in to this phone as a common phone */
		useAsCommonPhone?: boolean;
		/** Device label, maximum number of symbols is 64 */
		name?: string;
	};
	'devices.updateEmergency': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a device */
		deviceId: string;
		emergencyServiceAddress?: RingCentralEmergencyServiceAddressResourceRequestInput;
		emergency?: RingCentralDeviceEmergencyInfoInput;
		extension?: RingCentralDeviceUpdateExtensionInfoInput;
		phoneLines?: RingCentralDeviceUpdatePhoneLinesInfoInput;
		/** Supported only for devices assigned to Limited extensions. If true, enables users to log in to this phone as a common phone */
		useAsCommonPhone?: boolean;
		/** Device label, maximum number of symbols is 64 */
		name?: string;
	};
	'dictionary.getCountry': {
		/** Internal identifier of a country */
		countryId: number;
	};
	'dictionary.getLanguage': {
		/** Internal identifier of a language */
		languageId: number;
	};
	'dictionary.getState': {
		/** Internal identifier of a state */
		stateId: number;
	};
	'dictionary.getTimezone': {
		/** Internal identifier of a timezone */
		timezoneId: number;
	};
	'dictionary.listContractedCountries': {
		brandId: string;
	};
	'dictionary.listCountries': {
		/** Specifies whether the logging-in with the phone numbers of this country is enabled or not */
		loginAllowed?: boolean;
		/** Indicates whether a signup/billing is allowed for a country. If not specified all countries are returned (according to other specified filters if any) */
		signupAllowed?: boolean;
		/** Specifies if RingCentral sells phone numbers of this country */
		numberSelling?: boolean;
		/** Indicates a page number to retrieve. Only positive number values are accepted */
		page?: number;
		/** Indicates a page size (number of items) */
		perPage?: number;
		/** Specifies if free phone line for softphone is available for a country or not */
		freeSoftphoneLine?: boolean;
	};
	'dictionary.listDomesticCountries': {
		/** Internal identifier of a brand */
		brandId: string;
		/** Internal identifier of a country */
		contractedCountryId: string;
		/** Indicates a page number to retrieve. Only positive number values are accepted */
		page?: number;
		/** Indicates a page size (number of items) */
		perPage?: number;
	};
	'dictionary.listLanguages': Record<string, never>;
	'dictionary.listLocations': {
		/** Sorts results by the property specified */
		orderBy?: 'Npa' | 'City';
		/** Indicates a page number to retrieve. Only positive number values are accepted */
		page?: number;
		/** Indicates a page size (number of items) */
		perPage?: number;
		/** Internal identifier of a state */
		stateId?: string;
		/** Specifies if `nxx` codes are returned */
		withNxx?: boolean;
	};
	'dictionary.listStates': {
		/** If set to `true` then states of all countries are returned and `countryId` is ignored, even if specified. If the value is empty then the parameter is ignored */
		allCountries?: boolean;
		/** Internal identifier of a country */
		countryId?: number;
		/** Indicates a page number to retrieve. Only positive number values are accepted */
		page?: number;
		/** Indicates a page size (number of items) */
		perPage?: number;
		/** If `true` the list of states with phone numbers available for buying is returned */
		withPhoneNumbers?: boolean;
	};
	'dictionary.listTimezones': {
		/** Indicates a page number to retrieve. Only positive number values are allowed. Default value is '1' */
		page?: number;
		/** Indicates a page size (number of items). If not specified, the value is '100' by default */
		perPage?: number;
	};
	'directory.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of extension to read information for */
		entryId: string;
	};
	'directory.getFederation': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Filter by federation types. Default is Regular */
		types?: RingCentralFederationTypesInput;
		/** RingCentral extension id */
		RCExtensionId?: string;
	};
	'directory.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** If `true` then contacts of all accounts in federation are returned. If `false` then only contacts of the current account are returned, and account section is eliminated in this case */
		showFederated?: boolean;
		/** Type of an extension. Please note that legacy 'Department' extension type corresponds to 'Call Queue' extensions in modern RingCentral product terminology */
		type?:
			| 'User'
			| 'Department'
			| 'Announcement'
			| 'Voicemail'
			| 'SharedLinesGroup'
			| 'PagingOnly'
			| 'IvrMenu'
			| 'ParkLocation'
			| 'Limited'
			| 'External';
		/** Type of extension group */
		typeGroup?: 'User' | 'NonUser';
		/** Page number */
		page?: number;
		/** Records count to be returned per one page. It can be either integer or string with the specific keyword values: - `all` - all records are returned in one page - `max` - maximum count of records that can be returned in one page */
		perPage?: number | 'max' | 'all';
		/** Internal identifier of the business site to which extensions belong */
		siteId?: string;
	};
	'directory.search': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** String value to filter the contacts. The value specified is searched through the following fields: `firstName`, `lastName`, `extensionNumber`, `phoneNumber`, `email`, `jobTitle`, `department`, `customFieldValue` */
		searchString?: string;
		/** The list of field to be searched for */
		searchFields?: Array<
			| 'firstName'
			| 'lastName'
			| 'extensionNumber'
			| 'phoneNumber'
			| 'email'
			| 'jobTitle'
			| 'department'
			| 'customFieldValue'
		>;
		/** If `true` then contacts of all accounts in federation are returned, if it is in federation, account section will be returned. If `false` then only contacts of the current account are returned, and account section is eliminated in this case */
		showFederated?: boolean;
		/** Should show AdminOnly Contacts */
		showAdminOnlyContacts?: boolean;
		extensionType?: RingCentralSearchDirectoryContactTypeInput;
		/** Internal identifier of the business site to which extensions belong */
		siteId?: string;
		/** Allows to control whether External (Hybrid) contacts should be returned in the response or not */
		showExternalContacts?: boolean;
		/** The list of Internal identifiers of an accounts */
		accountIds?: Array<string>;
		/** Department */
		department?: string;
		/** The list of Internal identifiers of the business sites to which extensions belong */
		siteIds?: Array<string>;
		/** Extension current state. */
		extensionStatuses?: Array<'Enabled' | 'Disabled' | 'NotActivated'>;
		extensionTypes?: RingCentralSearchDirectoryExtensionTypesInput;
		/** Sorting settings */
		orderBy?: Array<RingCentralOrderByInput>;
		page?: number;
		perPage?: number;
	};
	'emergencyLocations.create': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of an emergency response location */
		id?: string;
		address?: RingCentralCommonEmergencyLocationAddressInfoInput;
		/** Emergency response location name */
		name?: string;
		site?: RingCentralShortSiteInfoInput;
		/** Emergency address status */
		addressStatus?: 'Valid' | 'Invalid';
		/** Status of an emergency response location usage. */
		usageStatus?: 'Active' | 'Inactive';
		/** Address format ID */
		addressFormatId?: string;
		/** Visibility of an emergency response location. If `Private` is set, then a location is visible only for restricted number of users, specified in `owners` array */
		visibility?: 'Public';
		/** If 'true' address validation for non-us addresses is skipped */
		trusted?: boolean;
	};
	'emergencyLocations.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of an emergency response location */
		locationId: string;
		/** Flag indicating that validation of emergency location(s) is required before deletion */
		validateOnly?: boolean;
		/** Internal identifier of an emergency response location that should be used instead of a deleted one. */
		newLocationId?: string;
	};
	'emergencyLocations.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of an emergency response location */
		locationId: string;
		syncEmergencyAddress?: boolean;
	};
	'emergencyLocations.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a site for filtering. To indicate company main site `main-site` value should be specified. Supported only if multi-site feature is enabled for the account. Multiple values are supported. */
		siteId?: Array<string>;
		/** Filters entries containing the specified substring in 'address' and 'name' fields. The character range is 0-64; not case-sensitive. If empty then the filter is ignored */
		searchString?: string;
		addressStatus?: RingCentralEmergencyAddressStatusInput;
		usageStatus?: RingCentralEmergencyLocationUsageStatusInput;
		domesticCountryId?: string;
		/** Comma-separated list of fields to order results, prefixed by plus sign '+' (ascending order) or minus sign '-' (descending order) */
		orderBy?:
			| '+name'
			| '+siteName'
			| '+address'
			| '+addressStatus'
			| '+usageStatus'
			| '-name'
			| '-siteName'
			| '-address'
			| '-addressStatus'
			| '-usageStatus';
		/** Indicates a page size (number of items). The values supported: `Max` or numeric value. If not specified, 100 records are returned per one page */
		perPage?: number;
		/** Indicates the page number to retrieve. Only positive number values are supported */
		page?: number;
	};
	'emergencyLocations.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of an emergency response location */
		locationId: string;
		/** Internal identifier of an emergency response location */
		id?: string;
		address?: RingCentralCommonEmergencyLocationAddressInfoInput;
		/** Emergency response location name */
		name?: string;
		site?: RingCentralShortSiteInfoInput;
		/** Emergency address status */
		addressStatus?: 'Valid' | 'Invalid';
		/** Status of an emergency response location usage. */
		usageStatus?: 'Active' | 'Inactive';
		/** Address format ID */
		addressFormatId?: string;
		/** Visibility of an emergency response location. If `Private` is set, then a location is visible only for restricted number of users, specified in `owners` array */
		visibility?: 'Public';
		/** If 'true' address validation for non-us addresses is skipped */
		trusted?: boolean;
	};
	'events.create': {
		/** Internal identifier of an event */
		id?: string;
		/** Internal identifier of a person created an event */
		creatorId?: string;
		/** Event title */
		title: string;
		/** Datetime of starting an event */
		startTime: string;
		/** Datetime of ending an event */
		endTime: string;
		/** Indicates whether event has some specific time slot or lasts for whole day(s) */
		allDay?: boolean;
		recurrence?: RingCentralEventRecurrenceInfoInput;
		/** Color of Event title (including its presentation in Calendar) */
		color?:
			| 'Black'
			| 'Red'
			| 'Orange'
			| 'Yellow'
			| 'Green'
			| 'Blue'
			| 'Purple'
			| 'Magenta';
		/** Event location */
		location?: string;
		/** Event details */
		description?: string;
	};
	'events.createForGroup': {
		/** Internal identifier of a group */
		groupId: string;
		/** Internal identifier of an event */
		id?: string;
		/** Internal identifier of a person created an event */
		creatorId?: string;
		/** Event title */
		title: string;
		/** Datetime of starting an event */
		startTime: string;
		/** Datetime of ending an event */
		endTime: string;
		/** Indicates whether event has some specific time slot or lasts for whole day(s) */
		allDay?: boolean;
		recurrence?: RingCentralEventRecurrenceInfoInput;
		/** Color of Event title (including its presentation in Calendar) */
		color?:
			| 'Black'
			| 'Red'
			| 'Orange'
			| 'Yellow'
			| 'Green'
			| 'Blue'
			| 'Purple'
			| 'Magenta';
		/** Event location */
		location?: string;
		/** Event details */
		description?: string;
	};
	'events.delete': {
		/** Internal identifier of an event to be deleted */
		eventId: string;
	};
	'events.get': {
		/** Event id. */
		eventId: string;
	};
	'events.list': {
		/** Number of groups to be fetched by one request. The maximum value is 250, by default - 30. */
		recordCount?: number;
		/** Token of a page to be returned */
		pageToken?: string;
	};
	'events.listForGroup': {
		/** Internal identifier of a group */
		groupId: string;
	};
	'events.update': {
		/** Internal identifier of an event */
		eventId: string;
		/** Internal identifier of an event */
		id?: string;
		/** Internal identifier of a person created an event */
		creatorId?: string;
		/** Event title */
		title: string;
		/** Datetime of starting an event */
		startTime: string;
		/** Datetime of ending an event */
		endTime: string;
		/** Indicates whether event has some specific time slot or lasts for whole day(s) */
		allDay?: boolean;
		recurrence?: RingCentralEventRecurrenceInfoInput;
		/** Color of Event title (including its presentation in Calendar) */
		color?:
			| 'Black'
			| 'Red'
			| 'Orange'
			| 'Yellow'
			| 'Green'
			| 'Blue'
			| 'Purple'
			| 'Magenta';
		/** Event location */
		location?: string;
		/** Event details */
		description?: string;
	};
	'extensions.create': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		contact?: RingCentralContactInfoCreationRequestInput;
		/** Extension short number */
		extensionNumber?: string;
		costCenter?: RingCentralCostCenterInfoInput;
		customFields?: Array<RingCentralCustomFieldInfoInput>;
		/** Password for extension. If not specified, the password is auto-generated */
		password?: string;
		/** List of non-RC internal identifiers assigned to an extension */
		references?: Array<RingCentralReferenceInfoInput>;
		regionalSettings?: RingCentralRegionalSettingsInput;
		/** Additional extension identifier, created by partner application and applied on client side */
		partnerId?: string;
		/** IVR PIN */
		ivrPin?: string;
		setupWizardState?: RingCentralSetupWizardStateForUpdateEnumInput;
		site?: RingCentralSiteInfoInput;
		/** Extension current state */
		status?: 'Enabled' | 'Disabled' | 'NotActivated' | 'Unassigned' | 'Frozen';
		statusInfo?: RingCentralExtensionStatusInfoInput;
		/** Extension type. Please note that legacy 'Department' extension type corresponds to 'Call Queue' extensions in modern RingCentral product terminology */
		type?:
			| 'User'
			| 'VirtualUser'
			| 'DigitalUser'
			| 'FlexibleUser'
			| 'Department'
			| 'Announcement'
			| 'Voicemail'
			| 'SharedLinesGroup'
			| 'PagingOnly'
			| 'ParkLocation'
			| 'Limited';
		/** Hides extension from showing in company directory. Supported for extensions of 'User' type only. For unassigned extensions the value is set to `true` by default. For assigned extensions the value is set to `false` by default */
		hidden?: boolean;
	};
	'extensions.deleteMany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Indicates that the freed users' assets (phone numbers and devices) should be moved to account inventory rather than deleted. If set to `true`, the phone numbers and devices assigned to deleted extensions will be kept in the account's inventory. If set to `false`, these assets will be deleted… */
		keepAssetsInInventory?: boolean;
		records: Array<RingCentralBulkOperationExtensionReferenceInput>;
	};
	'extensions.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
	};
	'extensions.getBusinessHours': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
	};
	'extensions.getCallerId': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
	};
	'extensions.getConferencing': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a country. If not specified, the response is returned for the brand country */
		countryId?: string;
	};
	'extensions.getNotificationSettings': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
	};
	'extensions.getUpdateTask': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a task */
		taskId: string;
	};
	'extensions.getVideoConfiguration': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
	};
	'extensions.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Extension short number to filter records */
		extensionNumber?: string;
		/** Extension email address. Multiple values are accepted */
		email?: string;
		/** Indicates a page number to retrieve. Only positive number values are allowed */
		page?: number;
		/** Indicates a page size (number of items) */
		perPage?: number;
		/** Extension current state. Multiple values are supported. If 'Unassigned' is specified, then extensions without `extensionNumber` attribute are returned. If not specified, then all extensions are returned */
		status?: Array<'Enabled' | 'Disabled' | 'NotActivated' | 'Unassigned'>;
		/** Extension type. Multiple values are supported. Please note that legacy 'Department' extension type corresponds to 'Call Queue' extensions in modern RingCentral product terminology */
		type?: Array<
			| 'User'
			| 'FaxUser'
			| 'FlexibleUser'
			| 'VirtualUser'
			| 'DigitalUser'
			| 'Department'
			| 'Announcement'
			| 'Voicemail'
			| 'SharedLinesGroup'
			| 'PagingOnly'
			| 'IvrMenu'
			| 'ApplicationExtension'
			| 'ParkLocation'
			| 'Limited'
			| 'Bot'
			| 'ProxyAdmin'
			| 'DelegatedLinesGroup'
			| 'Site'
		>;
	};
	'extensions.listFeatures': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Allows to filter features by availability for an extension */
		availableOnly?: boolean;
		/** Internal identifier(s) of the feature(s) */
		featureId?: Array<string>;
	};
	'extensions.listGrants': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Type of extension to be returned. Multiple values are supported. Please note that legacy 'Department' extension type corresponds to 'Call Queue' extensions in modern RingCentral product terminology */
		extensionType?:
			| 'User'
			| 'FaxUser'
			| 'VirtualUser'
			| 'DigitalUser'
			| 'Department'
			| 'Announcement'
			| 'Voicemail'
			| 'SharedLinesGroup'
			| 'PagingOnly'
			| 'IvrMenu'
			| 'ApplicationExtension'
			| 'ParkLocation'
			| 'Limited'
			| 'Bot'
			| 'Room'
			| 'DelegatedLinesGroup';
		/** Indicates a page number to retrieve. Only positive number values are allowed */
		page?: number;
		/** Indicates a page size (number of items) */
		perPage?: number;
	};
	'extensions.listPhoneNumbers': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Status of a phone number */
		status?: 'Normal' | 'Pending' | 'PortedIn' | 'Temporary';
		/** Usage type of phone number */
		usageType?: Array<
			| 'MainCompanyNumber'
			| 'AdditionalCompanyNumber'
			| 'CompanyNumber'
			| 'DirectNumber'
			| 'CompanyFaxNumber'
			| 'ForwardedNumber'
			| 'ForwardedCompanyNumber'
			| 'BusinessMobileNumber'
			| 'PartnerBusinessMobileNumber'
			| 'IntegrationNumber'
		>;
		/** Indicates a page number to retrieve. Only positive number values are allowed. Default value is '1' */
		page?: number;
		/** Indicates a page size (number of items). If not specified, the value is '100' by default */
		perPage?: number;
	};
	'extensions.provisionUsers': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		records: Array<RingCentralBatchProvisionUsersRequestItemInput>;
	};
	'extensions.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		status?: 'Disabled' | 'Enabled' | 'NotActivated' | 'Frozen';
		statusInfo?: RingCentralExtensionStatusInfoInput;
		/** Extension number available */
		extensionNumber?: string;
		contact?: RingCentralContactInfoUpdateRequestInput;
		regionalSettings?: RingCentralExtensionRegionalSettingRequestInput;
		setupWizardState?: RingCentralSetupWizardStateForUpdateEnumInput;
		/** Additional extension identifier, created by partner application and applied on client side */
		partnerId?: string;
		/** IVR PIN */
		ivrPin?: string;
		/** Password for extension */
		password?: string;
		callQueueInfo?: RingCentralCallQueueInfoRequestInput;
		transition?: RingCentralUserTransitionInfoInput;
		customFields?: Array<RingCentralCustomFieldInfoInput>;
		site?: RingCentralSiteReferenceInput;
		/** Extension type. Please note that legacy 'Department' extension type corresponds to 'Call Queue' extensions in modern RingCentral product terminology */
		type?:
			| 'User'
			| 'FaxUser'
			| 'FlexibleUser'
			| 'VirtualUser'
			| 'DigitalUser'
			| 'Department'
			| 'Announcement'
			| 'Voicemail'
			| 'SharedLinesGroup'
			| 'PagingOnly'
			| 'IvrMenu'
			| 'ApplicationExtension'
			| 'ParkLocation'
			| 'DelegatedLinesGroup'
			| 'GroupCallPickup';
		/** Extension subtype, if applicable. For any unsupported subtypes the 'Unknown' value will be returned */
		subType?:
			| 'VideoPro'
			| 'VideoProPlus'
			| 'DigitalSignageOnlyRooms'
			| 'Unknown'
			| 'Emergency';
		/** List of non-RC internal identifiers assigned to an extension */
		references?: Array<RingCentralReferenceInfoInput>;
	};
	'extensions.updateBusinessHours': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		schedule: RingCentralUserBusinessHoursScheduleInfoInput;
	};
	'extensions.updateCallerId': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Canonical URL of a caller ID resource */
		uri?: string;
		byDevice?: Array<RingCentralCallerIdByDeviceRequestInput>;
		byFeature?: Array<RingCentralCallerIdByFeatureRequestInput>;
		/** If `true`, then the user first name and last name will be used as caller ID when making outbound calls from extension */
		extensionNameForOutboundCalls?: boolean;
		/** If `true`, then extension number will be used as caller ID when making internal calls */
		extensionNumberForInternalCalls?: boolean;
	};
	'extensions.updateConferencing': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Multiple dial-in phone numbers to connect to audio conference service, relevant for user's brand. Each number is given with the country and location information, in order to let the user choose the less expensive way to connect to a conference. The first number in the list is the primary… */
		phoneNumbers?: Array<RingCentralConferencePhoneNumberInfoInput>;
		/** Determines if host user allows conference participants to join before the host */
		allowJoinBeforeHost?: boolean;
	};
	'extensions.updateMany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		records: Array<RingCentralExtensionBulkUpdateInfoInput>;
	};
	'extensions.updateNotificationSettings': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** List of notification recipient email addresses. Should not be empty if 'includeManagers' parameter is set to false */
		emailAddresses?: Array<string>;
		/** List of notification recipient email addresses */
		smsEmailAddresses?: Array<string>;
		/** Specifies notifications settings mode. If `true` then advanced mode is on, it allows using different emails and/or phone numbers for each notification type. If `false` then basic mode is on. Advanced mode settings are returned in both modes, if specified once, but if basic mode is switched on,… */
		advancedMode?: boolean;
		voicemails?: RingCentralVoicemailsInfoInput;
		inboundFaxes?: RingCentralInboundFaxesInfoInput;
		outboundFaxes?: RingCentralOutboundFaxesInfoInput;
		inboundTexts?: RingCentralInboundTextsInfoInput;
		missedCalls?: RingCentralMissedCallsInfoInput;
		/** Specifies if managers' emails are included in the list of emails to which notifications are sent. If not specified, then the value is `true` */
		includeManagers?: boolean;
	};
	'favoriteContacts.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
	};
	'favoriteContacts.replace': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		records?: Array<RingCentralFavoriteContactResourceInput>;
	};
	'fax.listCoverPages': {
		/** Indicates a page number to retrieve. Only positive number values are accepted */
		page?: number;
		/** Indicates a page size (number of items) */
		perPage?: number;
	};
	'fax.send': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** File to upload */
		attachment: FileInput;
		faxResolution?: RingCentralFaxResolutionEnumInput;
		/** Recipient's phone number(s) */
		to: Array<RingCentralFaxRequestToInput>;
		/** Timestamp to send a fax at. If not specified, current or the past a fax message is sent immediately */
		sendTime?: string;
		/** Alpha-2 ISO Code of a country */
		isoCode?: string;
		/** Cover page identifier. If `coverIndex` is set to '0' (zero) a cover page is not attached. For a list of available cover page identifiers (1-13) please call the Fax Cover Pages method. If not specified, the default cover page is attached (which is configured in 'Outbound Fax Settings') */
		coverIndex?: number;
		/** Cover page text, entered by a fax sender and printed on a cover page. Maximum length is limited to 1024 symbols */
		coverPageText?: string;
	};
	'files.upload': {
		/** Internal identifier of a group to which the post with attachment will be added to */
		groupId?: number;
		/** Name of a file attached */
		name?: string;
		/** The file (binary or multipart/form-data) to upload */
		body: FileInput;
	};
	'forwardingNumbers.create': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Number assigned to the call flip phone number, corresponds to the shortcut dial number */
		flipNumber?: number;
		/** Forwarding/Call flip phone number */
		phoneNumber?: string;
		/** Forwarding/Call flip number title */
		label?: string;
		/** Forwarding/Call flip phone type. If specified, 'label' attribute value is ignored. The default value is 'Other' */
		type?: 'PhoneLine' | 'Home' | 'Mobile' | 'Work' | 'Other';
		device?: RingCentralCreateForwardingNumberDeviceInfoInput;
	};
	'forwardingNumbers.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a forwarding number (returned in response in the 'id' field) */
		forwardingNumberId: string;
	};
	'forwardingNumbers.deleteMany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** List of forwarding number IDs */
		records?: Array<RingCentralForwardingNumberIdInput>;
	};
	'forwardingNumbers.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a forwarding number (returned in response in the 'id' field) */
		forwardingNumberId: string;
	};
	'forwardingNumbers.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** The result set page number (1-indexed) to return */
		page?: number;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
	};
	'forwardingNumbers.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a forwarding number (returned in response in the 'id' field) */
		forwardingNumberId: string;
		/** Forwarding/Call flip phone number */
		phoneNumber?: string;
		/** Forwarding/Call flip number title */
		label?: string;
		/** Number assigned to the call flip phone number, corresponds to the shortcut dial number */
		flipNumber?: string;
		/** Forwarding phone number type */
		type?:
			| 'Home'
			| 'Mobile'
			| 'Work'
			| 'PhoneLine'
			| 'Outage'
			| 'Other'
			| 'BusinessMobilePhone'
			| 'ExternalCarrier';
	};
	'highVolumeSms.getBatch': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a message batch to be retrieved */
		batchId: string;
	};
	'highVolumeSms.getMessage': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a message to be retrieved */
		messageId: string;
	};
	'highVolumeSms.getStatuses': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a message batch to filter the response */
		batchId?: string;
		/** Direction of a message to filter the message list result. By default, there is no filter applied - both Inbound and Outbound messages are returned */
		direction?: RingCentralSmsDirectionEnumInput;
		/** The end of the time range to filter the results in ISO 8601 format including timezone. Default is the 'dateTo' minus 24 hours */
		dateFrom?: string;
		/** The end of the time range to filter the results in ISO 8601 format including timezone. Default is the current time */
		dateTo?: string;
		/** List of phone numbers (specified in 'to' or 'from' fields of a message) to filter the results. Maximum number of phone numbers allowed to be specified as filters is 15 */
		phoneNumber?: Array<string>;
	};
	'highVolumeSms.listBatches': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** The end of the time range to filter the results in ISO 8601 format including timezone. Default is the 'dateTo' minus 24 hours */
		dateFrom?: string;
		/** The end of the time range to filter the results in ISO 8601 format including timezone. Default is the current time */
		dateTo?: string;
		/** Phone number in E.164 format from which the messages are going to be sent */
		from?: string;
		/** A list of batch statuses to filter the results */
		status?: Array<'Queued' | 'Processing' | 'Sent' | 'Completed'>;
		/** The page token of the page to be retrieved */
		pageToken?: string;
		/** The number of records to be returned per page */
		perPage?: number;
	};
	'highVolumeSms.listMessages': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a message batch to filter the response */
		batchId?: string;
		/** Direction of a message to filter the message list result. By default, there is no filter applied - both Inbound and Outbound messages are returned */
		direction?: RingCentralSmsDirectionEnumInput;
		/** The end of the time range to filter the results in ISO 8601 format including timezone. Default is the 'dateTo' minus 24 hours */
		dateFrom?: string;
		/** The end of the time range to filter the results in ISO 8601 format including timezone. Default is the current time */
		dateTo?: string;
		/** Indicates if the response has to be detailed, includes text in the response if detailed */
		view?: 'Simple' | 'Detailed';
		/** List of phone numbers (specified in 'to' or 'from' fields of a message) to filter the results. Maximum number of phone numbers allowed to be specified as filters is 15 */
		phoneNumber?: Array<string>;
		/** The page token of the page to be retrieved. */
		pageToken?: string;
		/** The number of messages to be returned per request */
		perPage?: number;
	};
	'highVolumeSms.listOptOuts': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** The sender's phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format for filtering messages. The asterisk value "*" means any number in `from` field */
		from?: string;
		/** The receiver's phone number (`to` field) in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format for filtering messages */
		to?: string;
		/** The status (opted out, opted in, or both) to be used as the filter */
		status?: 'optout' | 'optin' | 'all';
		/** The page token of the page to be retrieved */
		pageToken?: string;
		/** The number of records to be returned for the page */
		perPage?: number;
	};
	'highVolumeSms.sendBatch': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Sender's phone number in [E.164](https://www.itu.int/rec/T-REC-E.164-201011-I) format. */
		from: string;
		/** Text to send to `messages.to` phone numbers. Can be overridden on a per-message basis */
		text?: string;
		/** Individual messages */
		messages: Array<RingCentralMessageCreateRequestInput>;
	};
	'highVolumeSms.updateOptOuts': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** The phone number of a sender which the recipients should be opted out from or opted in to */
		from: string;
		/** The list of phone numbers to be opted out */
		optOuts?: Array<string>;
		/** The list of phone numbers to be opted in */
		optIns?: Array<string>;
	};
	'incomingWebhooks.activate': {
		/** Internal identifier of a webhook */
		webhookId: string;
	};
	'incomingWebhooks.create': {
		/** Internal identifier of a group */
		groupId: string;
	};
	'incomingWebhooks.delete': {
		/** Internal identifier of a webhook */
		webhookId: string;
	};
	'incomingWebhooks.get': {
		/** Internal identifier of a webhook */
		webhookId: string;
	};
	'incomingWebhooks.list': Record<string, never>;
	'incomingWebhooks.listForGroup': {
		/** Internal identifier of a group */
		groupId: string;
	};
	'incomingWebhooks.suspend': {
		/** Internal identifier of a webhook */
		webhookId: string;
	};
	'ivrMenus.create': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of an IVR Menu extension */
		id?: string;
		/** Link to an IVR Menu extension resource */
		uri?: string;
		/** First name of an IVR Menu user */
		name?: string;
		/** Number of an IVR Menu extension */
		extensionNumber?: string;
		site?: RingCentralIvrMenuSiteInfoInput;
		prompt?: RingCentralIvrMenuPromptInfoInput;
		/** Keys handling settings */
		actions?: Array<RingCentralIVRMenuActionsInfoInput>;
	};
	'ivrMenus.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of an IVR menu */
		ivrMenuId: string;
	};
	'ivrMenus.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
	};
	'ivrMenus.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of an IVR menu */
		ivrMenuId: string;
		/** Internal identifier of an IVR Menu extension */
		id?: string;
		/** Link to an IVR Menu extension resource */
		uri?: string;
		/** First name of an IVR Menu user */
		name?: string;
		/** Number of an IVR Menu extension */
		extensionNumber?: string;
		site?: RingCentralIvrMenuSiteInfoInput;
		prompt?: RingCentralIvrMenuPromptInfoInput;
		/** Keys handling settings */
		actions?: Array<RingCentralIVRMenuActionsInfoInput>;
	};
	'ivrPrompts.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of an IVR prompt */
		promptId: string;
	};
	'ivrPrompts.download': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of an IVR prompt */
		promptId: string;
		/** Whether the content is expected to be displayed in the browser, or downloaded and saved locally */
		contentDisposition?: 'Inline' | 'Attachment';
		/** The default filename of the file to be downloaded */
		contentDispositionFilename?: string;
	};
	'ivrPrompts.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of an IVR prompt */
		promptId: string;
	};
	'ivrPrompts.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
	};
	'ivrPrompts.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of an IVR prompt */
		promptId: string;
		/** Name of a file to be uploaded as a prompt */
		filename?: string;
	};
	'ivrPrompts.upload': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Audio file that will be used as a prompt. Attachment cannot be empty, only audio files are supported */
		attachment: FileInput;
		/** Description of file contents. */
		name?: string;
	};
	'locationUpdates.assignDevices': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		enabledDeviceIds?: Array<string>;
		disabledDeviceIds?: Array<string>;
	};
	'locationUpdates.assignUsers': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		enabledUserIds?: Array<string>;
		disabledUserIds?: Array<string>;
	};
	'locationUpdates.getTask': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		taskId: string;
	};
	'locationUpdates.listDevices': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a site for filtering. To indicate company main site `main-site` value should be specified. Supported only if multi-site feature is enabled for the account. Multiple values are supported. */
		siteId?: Array<string>;
		/** Filters entries by their status of Automatic Location Updates feature */
		featureEnabled?: boolean;
		/** Internal identifier of a device model for filtering. Multiple values are supported */
		modelId?: string;
		/** Filters devices which support HELD protocol */
		compatibleOnly?: boolean;
		/** Filters entries which have device name or model name containing the mentioned substring. The value should be split by spaces; the range is 0 - 64 characters, not case-sensitive. If empty the filter is ignored */
		searchString?: string;
		/** Comma-separated list of fields to order results prefixed by plus sign '+' (ascending order) or minus sign '-' (descending order). Supported values: 'name', 'modelName', 'siteName', 'featureEnabled'. The default sorting is by `name` */
		orderBy?: string;
		/** Indicates a page size (number of items). The values supported: `Max` or numeric value. If not specified, 100 records are returned per one page */
		perPage?: number;
		/** Indicates a page number to retrieve. Only positive number values are supported */
		page?: number;
	};
	'locationUpdates.listUsers': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Extension type. Multiple values are supported */
		type?: Array<'User' | 'Limited'>;
		/** Filters entries containing the specified substring in user name, extension or department. The characters range is 0-64; not case-sensitive. If empty then the filter is ignored */
		searchString?: string;
		/** Department name to filter the users. The value range is 0-64; not case-sensitive. If not specified then the parameter is ignored. Multiple values are supported */
		department?: Array<string>;
		/** Internal identifier of a site for filtering. To indicate company main site `main-site` value should be specified. Supported only if multi-site feature is enabled for the account. Multiple values are supported. */
		siteId?: Array<string>;
		/** Filters entries by their status of Automatic Location Updates feature */
		featureEnabled?: boolean;
		/** Comma-separated list of fields to order results prefixed by plus sign '+' (ascending order) or minus sign '-' (descending order). Supported values: 'name', 'modelName', 'siteName', 'featureEnabled'. The default sorting is by `name` */
		orderBy?: string;
		/** Indicates a page size (number of items). The values supported: `Max` or numeric value. If not specified, 100 records are returned per one page */
		perPage?: number;
		/** Indicates a page number to retrieve. Only positive number values are supported */
		page?: number;
	};
	'messageExports.create': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** The end of the time range to collect message records in ISO 8601 format including timezone. Default is the current time */
		dateTo?: string;
		/** The beginning of the time range to collect call log records in ISO 8601 format including timezone. Default is the current time minus 24 hours */
		dateFrom?: string;
		/** Types of messages to be collected. If not specified, all messages without message type filtering will be returned. Multiple values are accepted */
		messageTypes?: Array<RingCentralPicMessageTypeEnumInput>;
	};
	'messageExports.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a task */
		taskId: string;
	};
	'messageExports.getArchive': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a task */
		taskId: string;
	};
	'messageStoreSettings.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
	};
	'messageStoreSettings.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Retention policy setting, specifying how long to keep messages; the supported value range is 7-90 days. Currently, the retention period is supported for `Fax` and `Voicemail` messages only. SMS messages are stored with no time limits */
		retentionPeriod?: number;
	};
	'media.download': {
		/** A link on RingCentral's media host (`https://media.ringcentral.com/...`), as a read returns it: a video meeting's `recordings[].url` or `chatUrl` (`videoMeetings.list`, `videoMeetings.get`), a message export archive's `uri` (`messageExports.getArchive`), a compliance export dataset's `uri` (`complianceExports.get`), a call recording's `contentUri` or a message attachment's `uri`. Links on any other host are refused, since the account's access token is only sent to the media host. */
		url: string;
	};
	'messages.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a message (or multiple messages in case of bulk operation) */
		messageId: string;
		/** If the value is `true`, then the message is purged immediately with all the attachments */
		purge?: boolean;
	};
	'messages.deleteMany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		conversationId?: Array<string>;
		/** Messages received earlier then the date specified will be deleted. The default value is current date/time */
		dateTo?: string;
		/** Type of messages to be deleted */
		type?: 'Fax' | 'SMS' | 'VoiceMail' | 'Pager' | 'Text' | 'All';
	};
	'messages.downloadAttachment': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		messageId: string;
		attachmentId: string;
		/** Whether the content is expected to be displayed in the browser, or downloaded and saved locally */
		contentDisposition?: 'Inline' | 'Attachment';
		/** The default filename of the file to be downloaded */
		contentDispositionFilename?: string;
	};
	'messages.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a message (or multiple messages in case of bulk operation) */
		messageId: string;
	};
	'messages.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Specifies the availability status for resulting messages. Multiple values are accepted */
		availability?: Array<RingCentralMessageAvailabilityEnumInput>;
		/** Specifies a conversation identifier for the resulting messages */
		conversationId?: string;
		/** Start date/time for resulting messages in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z. The default value is dateTo minus 24 hours */
		dateFrom?: string;
		/** End date/time for resulting messages in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z. The default value is current time */
		dateTo?: string;
		/** Direction for resulting messages. If not specified, both inbound and outbound messages are returned. Multiple values are accepted */
		direction?: Array<RingCentralMessageDirectionEnumInput>;
		/** If `true`, then the latest messages per every conversation ID are returned */
		distinctConversations?: boolean;
		/** Type of resulting messages. If not specified, all messages without message type filtering are returned. Multiple values are accepted */
		messageType?: Array<RingCentralMessageTypeEnumInput>;
		/** Read status for resulting messages. Multiple values are accepted */
		readStatus?: Array<RingCentralMessageReadStatusEnumInput>;
		/** Indicates a page number to retrieve. Only positive number values are accepted */
		page?: number;
		/** Indicates a page size (number of items) */
		perPage?: number;
		/** Phone number. If specified, messages are returned for this particular phone number only */
		phoneNumber?: string;
	};
	'messages.patch': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a message (or multiple messages in case of bulk operation) */
		messageId: string;
		readStatus?: RingCentralMessageReadStatusEnumInput;
		availability?: RingCentralMessageAvailabilityEnumInput;
	};
	'messages.sync': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Conversation identifier for the resulting messages. Meaningful for SMS and Pager messages only. */
		conversationId?: number;
		/** The start date/time for resulting messages in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z. The default value is dateTo minus 24 hours */
		dateFrom?: string;
		/** The end date/time for resulting messages in ISO 8601 format including timezone, for example 2016-03-10T18:07:52.534Z. The default value is current time */
		dateTo?: string;
		/** Direction for the resulting messages. If not specified, both inbound and outbound messages are returned. Multiple values are accepted */
		direction?: Array<RingCentralMessageDirectionEnumInput>;
		/** If `true`, then the latest messages per every conversation ID are returned */
		distinctConversations?: boolean;
		/** Type for the resulting messages. If not specified, all types of messages are returned. Multiple values are accepted */
		messageType?: Array<RingCentralMessageTypeEnumInput>;
		/** Limits the number of records to be returned (works in combination with dateFrom and dateTo if specified) */
		recordCount?: number;
		/** A `syncToken` value from the previous sync response (for `ISync` mode only, mandatory) */
		syncToken?: string;
		/** Type of message synchronization */
		syncType?: RingCentralSyncTypeEnumInput;
		/** This query parameter will filter voicemail messages based on its owner. This parameter should be controlled by the 'SharedVoicemail' feature. If the feature is disabled this filter shouldn't be applied. */
		voicemailOwner?: Array<string>;
	};
	'messages.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a message (or multiple messages in case of bulk operation) */
		messageId: string;
		readStatus: RingCentralMessageReadStatusEnumInput;
	};
	'networks.create': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		name: string;
		site?: RingCentralAutomaticLocationUpdatesSiteInfoInput;
		publicIpRanges: Array<RingCentralPublicIpRangeInfoInput>;
		privateIpRanges: Array<RingCentralPrivateIpRangeInfoRequestInput>;
	};
	'networks.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a network */
		networkId: string;
	};
	'networks.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a network */
		networkId: string;
	};
	'networks.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a site for filtering. To indicate company main site `main-site` value should be specified. Supported only if multi-site feature is enabled for the account. Multiple values are supported. */
		siteId?: Array<string>;
		/** Filters entries by the specified substring (search by chassis ID, switch name or address) The characters range is 0-64 (if empty the filter is ignored) */
		searchString?: string;
		/** Comma-separated list of fields to order results prefixed by '+' sign (ascending order) or '-' sign (descending order). The default sorting is by `name` */
		orderBy?: string;
		/** Indicates a page size (number of items). The values supported: `Max` or numeric value. If not specified, 100 records are returned per one page' */
		perPage?: number;
		/** Indicates a page number to retrieve. Only positive number values are supported */
		page?: number;
	};
	'networks.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a network */
		networkId: string;
		/** Internal identifier of a network */
		id?: string;
		name: string;
		site?: RingCentralAutomaticLocationUpdatesSiteInfoInput;
		publicIpRanges: Array<RingCentralPublicIpRangeInfoInput>;
		privateIpRanges: Array<RingCentralPrivateIpRangeInfoRequestInput>;
	};
	'notes.create': {
		/** Internal identifier of a chat to create a note in */
		chatId: string;
		/** Title of a note. Max allowed length is 250 characters */
		title: string;
		/** Contents of a note; HTML markup text. Max allowed length is 1048576 characters (1 Mb). */
		body?: string;
	};
	'notes.delete': {
		/** Internal identifier of a note to be deleted */
		noteId: string;
	};
	'notes.get': {
		/** Internal identifier of a note to be fetched */
		noteId: string;
	};
	'notes.list': {
		/** Internal identifier of a chat to fetch notes from. */
		chatId: string;
		/** The end datetime for resulting records in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format including timezone, e.g. 2019-03-10T18:23:45. The default value is Now. */
		creationTimeTo?: string;
		/** The start datetime for resulting records in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format including timezone */
		creationTimeFrom?: string;
		/** Internal identifier of the user that created the note. Multiple values are supported */
		creatorId?: string;
		/** Status of notes to be fetched; if not specified all notes are fetched by default. */
		status?: 'Active' | 'Draft';
		/** Pagination token */
		pageToken?: string;
		/** Max number of notes to be fetched by one request; the value range is 1-250. */
		recordCount?: number;
	};
	'notes.lock': {
		/** Internal identifier of a note to be locked */
		noteId: string;
	};
	'notes.publish': {
		/** Internal identifier of a note to be published */
		noteId: string;
	};
	'notes.unlock': {
		/** Internal identifier of a note to be unlocked */
		noteId: string;
	};
	'notes.update': {
		/** Internal identifier of a note to be updated */
		noteId: string;
		/** If true then note lock (if any) will be released upon request */
		releaseLock?: boolean;
		/** Title of a note. Max allowed length is 250 characters */
		title: string;
		/** Contents of a note; HTML markup text. Max allowed length is 1048576 characters (1 Mb). */
		body?: string;
	};
	'pagerMessages.send': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		from?: RingCentralPagerCallerInfoRequestInput;
		/** Internal identifier of a message this message replies to */
		replyOn?: number;
		/** Text of a pager message. Max length is 1024 symbols (2-byte UTF-16 encoded). If a character is encoded in 4 bytes in UTF-16 it is treated as 2 characters, thus restricting the maximum message length to 512 symbols */
		text: string;
		/** Optional if `replyOn` parameter is specified. Receiver of a pager message. */
		to?: Array<RingCentralPagerCallerInfoRequestInput>;
	};
	'pagingGroups.assignMembers': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a paging group */
		pagingOnlyGroupId: string;
		/** List of users that will be allowed to page a group specified */
		addedUserIds?: Array<string>;
		/** List of users that will be disallowed to page a group specified */
		removedUserIds?: Array<string>;
		/** List of account devices that will be assigned to a paging group specified */
		addedDeviceIds?: Array<string>;
		/** List of account devices that will be unassigned from a paging group specified */
		removedDeviceIds?: Array<string>;
	};
	'pagingGroups.listDevices': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a paging group */
		pagingOnlyGroupId: string;
		/** Indicates a page number to retrieve. Only positive number values are accepted */
		page?: number;
		/** Indicates a page size (number of items) */
		perPage?: number;
	};
	'pagingGroups.listUsers': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a paging group */
		pagingOnlyGroupId: string;
		/** Indicates a page number to retrieve. Only positive number values are accepted */
		page?: number;
		/** Indicates a page size (number of items) */
		perPage?: number;
	};
	'permissions.check': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		permissionId?: string;
		targetExtensionId?: string;
	};
	'permissions.get': {
		/** Internal identifier of a user permission */
		permissionId: string;
	};
	'permissions.getCategory': {
		/** Internal identifier of a category */
		permissionCategoryId: string;
	};
	'permissions.getProfile': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		targetExtensionId?: string;
	};
	'permissions.list': {
		/** The result set page number (1-indexed) to return */
		page?: number;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		/** Specifies whether to return only assignable permissions */
		assignable?: boolean;
		/** Internal identifier of a service plan */
		servicePlanId?: string;
	};
	'permissions.listCategories': {
		/** The result set page number (1-indexed) to return */
		page?: number;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		/** Internal identifier of a service plan */
		servicePlanId?: string;
	};
	'phoneNumbers.addMany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** List of account phone numbers */
		records: Array<RingCentralAddPhoneNumberRequestItemInput>;
	};
	'phoneNumbers.assign': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a phone number */
		phoneNumberId: RingCentralPhoneNumberIdInput;
		type?: RingCentralPhoneNumberTypeInput;
		/** Target usage type of phone number (only listed values are supported) */
		usageType:
			| 'MainCompanyNumber'
			| 'CompanyNumber'
			| 'DirectNumber'
			| 'PhoneLine';
		extension?: {
			/** Internal identifier of an extension */
			id: string;
		};
		costCenterId?: string;
	};
	'phoneNumbers.deleteMany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** List of phone numbers or phone IDs to be deleted */
		records: Array<RingCentralDeletePhoneNumbersRequestItemInput>;
	};
	'phoneNumbers.getAddTask': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Identifier of a task returned by asynchronous bulk add operation */
		taskId: string;
	};
	'phoneNumbers.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** The result set page number (1-indexed) to return */
		page?: number;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		/** Types of phone numbers to be returned */
		type?: Array<RingCentralPhoneNumberTypeInput>;
		/** Usage type(s) of phone numbers to be returned */
		usageType?: Array<RingCentralPhoneNumberUsageTypeInput>;
		/** Status of the phone number(s) to be returned */
		status?: RingCentralPhoneNumberStatusInput;
		/** Toll type of phone numbers to return */
		tollType?: RingCentralPhoneNumberTollTypeInput;
		/** Statuses of extensions to return phone numbers for */
		extensionStatus?: RingCentralExtensionStatusInput;
		/** The parameter reflects whether this number is BYOC or not */
		byocNumber?: boolean;
		/** Phone number in e.164 format to be searched for. Parameter value can include wildcards (e.g. "+165012345**") or be an exact number "+16501234500" - single number is searched in that case. Make sure you escape the "+" in the URL as "%2B" */
		phoneNumber?: string;
	};
	'phoneNumbers.parse': {
		/** ISO 3166 alpha2 code of the home country to be used if it is impossible to determine country from the number itself. By default, this parameter is preset to the current user's home country or brand country if the user is undefined */
		homeCountry?: string;
		/** The default value is `false`. If `true`, the numbers that are closer to the home country are given higher priority */
		nationalAsPriority?: boolean;
		/** The list of phone numbers passed as an array of strings (not more than 64 items). The maximum size of each string is 64 characters */
		originalStrings?: Array<string>;
	};
	'phoneNumbers.replace': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a phone number */
		phoneNumberId: RingCentralPhoneNumberIdInput;
		targetPhoneNumberId?: RingCentralPhoneNumberIdInput;
	};
	'posts.create': {
		/** Internal identifier of a chat. */
		chatId: string;
		/** Text of a post. Maximum length is 10000 symbols. Mentions can be added in .md format `![:Type](id)` */
		text?: string;
		/** Identifier(s) of attachments. Maximum number of attachments is 25 */
		attachments?: Array<RingCentralTMAttachmentInfoInput>;
	};
	'posts.delete': {
		/** Internal identifier of a chat */
		chatId: string;
		/** Internal identifier of a post to be deleted */
		postId: string;
	};
	'posts.get': {
		/** Internal identifier of a chat */
		chatId: string;
		/** Internal identifier of a post */
		postId: string;
	};
	'posts.list': {
		/** Internal identifier of a chat */
		chatId: string;
		/** Max number of posts to be fetched by one request (not more than 250) */
		recordCount?: number;
		/** Pagination token. */
		pageToken?: string;
	};
	'posts.update': {
		/** Internal identifier of a chat */
		chatId: string;
		/** Internal identifier of a post to be updated */
		postId: string;
		/** Post text. */
		text?: string;
	};
	'presence.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Specifies whether to return a detailed telephony state or not */
		detailedTelephonyState?: boolean;
		/** Specifies whether to return SIP data or not */
		sipData?: boolean;
	};
	'presence.getUnified': {
		/** Internal identifier of a RingCentral account or tilde (~) to indicate the account logged-in within the current session */
		accountId: string;
		/** Internal identifier of an extension or tilde (~) to indicate the extension assigned to the account logged-in within the current session */
		extensionId: string;
	};
	'presence.listCallQueues': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Filtering by the flag 'Allow members to change their Queue Status'. If 'true' only queues where user can change his availability status are returned */
		editableMemberStatus?: boolean;
	};
	'presence.listCompany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Whether to return detailed telephony state */
		detailedTelephonyState?: boolean;
		/** Whether to return SIP data */
		sipData?: boolean;
		/** Page number for account presence information */
		page?: number;
		/** Number for account presence information items per page */
		perPage?: number;
	};
	'presence.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		userStatus?: 'Offline' | 'Busy' | 'Available';
		dndStatus?:
			| 'TakeAllCalls'
			| 'DoNotAcceptDepartmentCalls'
			| 'TakeDepartmentCallsOnly'
			| 'DoNotAcceptAnyCalls'
			| 'Unknown';
		message?: string;
		allowSeeMyPresence?: boolean;
		ringOnMonitoredCall?: boolean;
		pickUpCallsOnHold?: boolean;
		/** Configures the user presence visibility. When the `allowSeeMyPresence` parameter is set to `true`, the following visibility options are supported via this parameter - All, None, PermittedUsers */
		callerIdVisibility?: 'All' | 'None' | 'PermittedUsers';
	};
	'presence.updateCallQueues': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		records?: Array<RingCentralExtensionCallQueueUpdatePresenceInput>;
	};
	'presence.updateUnified': {
		/** Internal identifier of a RingCentral account or tilde (~) to indicate the account logged-in within the current session */
		accountId: string;
		/** Internal identifier of an extension or tilde (~) to indicate the extension assigned to the account logged-in within the current session */
		extensionId: string;
		glip?: RingCentralUpdateUnifiedPresenceGlipInput;
		telephony?: RingCentralUpdateUnifiedPresenceTelephonyInput;
	};
	'profileImage.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
	};
	'profileImage.download': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
	};
	'profileImage.downloadScaled': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Dimensions of a profile image which will be returned in response. */
		scaleSize: 'original' | '90x90' | '195x195' | '584x584';
		/** Whether the content is expected to be displayed in the browser, or downloaded and saved locally */
		contentDisposition?: 'Inline' | 'Attachment';
		/** The default filename of the file to be downloaded */
		contentDispositionFilename?: string;
	};
	'profileImage.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		image: FileInput;
	};
	'profileImage.upload': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		image: FileInput;
	};
	'ringOut.call': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		from: RingCentralMakeRingOutCallerInfoRequestFromInput;
		to: RingCentralMakeRingOutCallerInfoRequestToInput;
		callerId?: RingCentralMakeRingOutCallerIdInfoInput;
		/** Audio prompt that a calling party hears when a call is connected */
		playPrompt?: boolean;
		country?: RingCentralMakeRingOutCountryInfoInput;
	};
	'ringOut.cancel': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a RingOut call */
		ringoutId: string;
	};
	'ringOut.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a RingOut call */
		ringoutId: string;
	};
	'roles.assignDefaultToUser': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
	};
	'roles.assignMany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a role */
		roleId: string;
		siteRestricted?: boolean;
		siteCompatible?: boolean;
		uri?: string;
		addedExtensionIds?: Array<string>;
		removedExtensionIds?: Array<string>;
	};
	'roles.create': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a role */
		id?: string;
		/** Dispayed name of a role */
		displayName?: string;
		/** Role description */
		description?: string;
		/** Site compatibility of a user role */
		siteCompatible?: boolean;
		/** Specifies if a user role is custom */
		custom?: boolean;
		/** Specifies resource for permission */
		scope?:
			| 'Account'
			| 'AllExtensions'
			| 'Federation'
			| 'Group'
			| 'NonUserExtensions'
			| 'RoleBased'
			| 'Self'
			| 'UserExtensions';
		hidden?: boolean;
		lastUpdated?: string;
		permissions?: Array<RingCentralPermissionIdResourceInput>;
	};
	'roles.delete': {
		/** Internal identifier of a role */
		roleId: string;
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Specifies that role should be validated prior to deletion, whether it can be deleted or not */
		validateOnly?: boolean;
	};
	'roles.get': {
		/** Internal identifier of a role */
		roleId: string;
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Specifies whether to return advanced permissions capabilities within `permissionsCapabilities` resource. The default value is false. */
		advancedPermissions?: boolean;
	};
	'roles.getDefault': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
	};
	'roles.getStandard': {
		/** Internal identifier of a role */
		roleId: string;
	};
	'roles.list': {
		/** Specifies whether to return custom roles or predefined roles only. If not specified, all roles are returned */
		custom?: boolean;
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** The result set page number (1-indexed) to return */
		page?: number;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
	};
	'roles.listAssignable': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** The result set page number (1-indexed) to return */
		page?: number;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
	};
	'roles.listAssigned': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Specifies if hidden roles are shown or not */
		showHidden?: boolean;
	};
	'roles.listForUser': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Specifies if hidden roles are shown or not */
		showHidden?: boolean;
	};
	'roles.listStandard': {
		/** Internal identifier of a service plan. */
		servicePlanId?: string;
		/** The result set page number (1-indexed) to return */
		page?: number;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		/** Specifies whether to return advanced permissions capabilities within `permissionsCapabilities` resource. The default value is false. */
		advancedPermissions?: boolean;
	};
	'roles.setDefault': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a user role to be set as default */
		id?: string;
	};
	'roles.update': {
		/** Internal identifier of a role */
		roleId: string;
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a role */
		id?: string;
		/** Dispayed name of a role */
		displayName?: string;
		/** Role description */
		description?: string;
		/** Site compatibility of a user role */
		siteCompatible?: boolean;
		/** Specifies if a user role is custom */
		custom?: boolean;
		/** Specifies resource for permission */
		scope?:
			| 'Account'
			| 'AllExtensions'
			| 'Federation'
			| 'Group'
			| 'NonUserExtensions'
			| 'RoleBased'
			| 'Self'
			| 'UserExtensions';
		hidden?: boolean;
		lastUpdated?: string;
		permissions?: Array<RingCentralPermissionIdResourceInput>;
	};
	'roles.updateForUser': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		uri?: string;
		records?: Array<RingCentralAssignedRoleResourceInput>;
	};
	'scim.getProviderConfig': Record<string, never>;
	'scim.getResourceType': {
		/** Resource type */
		type: string;
	};
	'scim.getSchema': {
		/** Schema URI */
		uri: string;
	};
	'scim.listResourceTypes': Record<string, never>;
	'scim.listSchemas': Record<string, never>;
	'scimUsers.create': {
		/** User status */
		active?: boolean;
		addresses?: Array<RingCentralScimUserAddressInput>;
		emails: Array<RingCentralScimEmailInput>;
		/** External unique resource ID defined by provisioning client */
		externalId?: string;
		/** Unique resource ID defined by RingCentral */
		id?: string;
		name: RingCentralScimNameInput;
		phoneNumbers?: Array<RingCentralScimPhoneNumberInput>;
		photos?: Array<RingCentralScimPhotoInput>;
		schemas: Array<'urn:ietf:params:scim:schemas:core:2.0:User'>;
		/** User title */
		title?: string;
		'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User'?: RingCentralScimEnterpriseUserInput;
		/** MUST be same as work type email address */
		userName: string;
	};
	'scimUsers.delete': {
		/** User ID */
		scimUserId: string;
	};
	'scimUsers.get': {
		/** User ID */
		scimUserId: string;
	};
	'scimUsers.list': {
		/** Only support 'userName' or 'email' filter expressions for now */
		filter?: string;
		/** Start index (1-based) */
		startIndex?: number;
		/** Page size */
		count?: number;
	};
	'scimUsers.patch': {
		/** User ID */
		scimUserId: string;
		/** Patch operations list */
		Operations: Array<RingCentralScimPatchOperationInput>;
		schemas: Array<'urn:ietf:params:scim:api:messages:2.0:PatchOp'>;
	};
	'scimUsers.replace': {
		/** User ID */
		scimUserId: string;
		/** User status */
		active?: boolean;
		addresses?: Array<RingCentralScimUserAddressInput>;
		emails: Array<RingCentralScimEmailInput>;
		/** External unique resource ID defined by provisioning client */
		externalId?: string;
		/** Unique resource ID defined by RingCentral */
		id?: string;
		name: RingCentralScimNameInput;
		phoneNumbers?: Array<RingCentralScimPhoneNumberInput>;
		photos?: Array<RingCentralScimPhotoInput>;
		schemas: Array<'urn:ietf:params:scim:schemas:core:2.0:User'>;
		/** User title */
		title?: string;
		'urn:ietf:params:scim:schemas:extension:enterprise:2.0:User'?: RingCentralScimEnterpriseUserInput;
		/** MUST be same as work type email address */
		userName: string;
	};
	'scimUsers.search': {
		/** Page size */
		count?: number;
		/** Only support 'userName' or 'email' filter expressions for now */
		filter?: string;
		schemas?: Array<'urn:ietf:params:scim:api:messages:2.0:SearchRequest'>;
		/** Start index (1-based) */
		startIndex?: number;
	};
	'sites.assignMembers': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a site. *Please note* that `siteId` cannot take the 'main-site' value */
		siteId: string;
		/** List of removed extensions */
		removedExtensionIds?: Array<string>;
		/** List of added extensions */
		addedExtensionIds?: Array<string>;
	};
	'sites.create': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Extension user first name */
		name?: string;
		/** Extension number */
		extensionNumber?: string;
		/** Custom name of a caller. Max number of characters is 15 (only alphabetical symbols, numbers and commas are supported) */
		callerIdName?: string;
		/** Extension user email */
		email?: string;
		businessAddress?: RingCentralContactBusinessAddressInfoInput;
		regionalSettings?: RingCentralRegionalSettingsInput;
		operator?: RingCentralSiteOperatorReferenceInput;
		/** Site code value */
		code?: string;
	};
	'sites.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a site. *Please note* that `siteId` cannot take the 'main-site' value */
		siteId: string;
	};
	'sites.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a site. *Please note* that `siteId` cannot take the 'main-site' value */
		siteId: string;
	};
	'sites.getIvrSettings': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a site. *Please note* that `siteId` cannot take the 'main-site' value */
		siteId: string;
	};
	'sites.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
	};
	'sites.listAdministered': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
	};
	'sites.listMembers': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a site. *Please note* that `siteId` cannot take the 'main-site' value */
		siteId: string;
	};
	'sites.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a site. *Please note* that `siteId` cannot take the 'main-site' value */
		siteId: string;
		/** Extension user first name */
		name: string;
		/** Extension number */
		extensionNumber?: string;
		/** Custom name of a caller. Max number of characters is 15 (only alphabetical symbols, numbers and commas are supported) */
		callerIdName?: string;
		/** Site extension contact email */
		email?: string;
		businessAddress?: RingCentralContactBusinessAddressInfoInput;
		regionalSettings?: RingCentralRegionalSettingsInput;
		operator?: RingCentralOperatorInfoInput;
	};
	'sites.updateAdministered': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		records?: Array<RingCentralRolesBusinessSiteResourceInput>;
	};
	'sites.updateIvrSettings': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a site. *Please note* that `siteId` cannot take the 'main-site' value */
		siteId: string;
		topMenu?: RingCentralSiteIVRTopMenuUpdateInput;
		actions?: Array<RingCentralSiteIvrActionsUpdateInput>;
	};
	'sms.send': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		from: RingCentralMessageStoreCallerInfoRequestInput;
		/** Message receiver(s) information. The `phoneNumber` value is required */
		to: Array<RingCentralMessageStoreCallerInfoRequestInput>;
		/** Text of a message. Max length is 1000 symbols (2-byte UTF-16 encoded). If a character is encoded in 4 bytes in UTF-16 it is treated as 2 characters, thus restricting the maximum message length to 500 symbols */
		text: string;
		country?: RingCentralSmsRequestCountryInfoInput;
	};
	'sms.sendMms': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		from: RingCentralMessageStoreCallerInfoRequestInput;
		/** Message receiver(s) information. The `phoneNumber` value is required */
		to: Array<RingCentralMessageStoreCallerInfoRequestInput>;
		/** Text of a message. Max length is 1000 symbols (2-byte UTF-16 encoded). If a character is encoded in 4 bytes in UTF-16 it is treated as 2 characters, thus restricting the maximum message length to 500 symbols */
		text?: string;
		country?: RingCentralSmsRequestCountryInfoInput;
		/** Media file(s) to upload */
		attachments: Array<FileInput>;
	};
	'smsTemplates.create': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Name of a template */
		displayName: string;
		body?: RingCentralTemplateInfoInput;
		site?: RingCentralSiteInput;
	};
	'smsTemplates.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a text message template */
		templateId: string;
	};
	'smsTemplates.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a text message template */
		templateId: string;
	};
	'smsTemplates.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Site ID(s) to filter user message templates, associated with particular sites. By default the value is all - templates with all sites will be returned */
		siteIds?: Array<string>;
		/** Message templates scope. By default the value is all - both Personal and Company templates will be returned */
		scope?: RingCentralVisibilityTypeInput;
	};
	'smsTemplates.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a text message template */
		templateId: string;
		/** Name of a template */
		displayName: string;
		body?: RingCentralTemplateInfoInput;
		site?: RingCentralSiteInput;
	};
	'socialContents.create': {
		authorIdentityId?: RingCentralContentAuthorIdentityIdInput;
		body?: RingCentralContentBodyInput;
		inReplyToContentId?: RingCentralContentInReplyToContentIdInput;
		public?: RingCentralContentPublicInput;
		sourceId?: RingCentralContentSourceIdInput;
		attachmentIds?: RingCentralContentAttachmentIdsInput;
		title?: RingCentralContentTitleInput;
		to?:
			| RingCentralContentPhoneNumbersInput
			| RingCentralContentEmailAddressesInput;
		cc?: RingCentralContentEmailAddressesInput;
		bcc?: RingCentralContentEmailAddressesInput;
		templateName?: RingCentralContentTemplateNameInput;
		templateLanguage?: RingCentralContentTemplateLanguageInput;
		components?: RingCentralContentComponentsInput;
		contextData?: RingCentralContentContextDataInput;
		autoSubmitted?: RingCentralContentAutoSubmittedFieldInput;
	};
	'socialContents.get': {
		contentId: string;
	};
	'socialContents.list': {
		/** Filter based on the specified intervention identifiers. */
		intervention?: Array<string>;
		/** Filter based on the specified identity identifiers. */
		identity?: Array<string>;
		/** Filter based on the specified identity group identifiers. */
		identityGroup?: Array<string>;
		/** Filter based on the specified channel identifiers. */
		source?: Array<string>;
		/** Filter based on the specified thread identifiers. */
		thread?: Array<string>;
		/** Filter based on the specified text(s). Provided multiple times, the values are ANDed. */
		text?: Array<string>;
		/** Filter for specified status. */
		status?: RingCentralContentStatusesInput;
		/** Order results by specified field. */
		orderBy?: RingCentralSocMsgCreationTimeOrderInput;
		/** The token indicating the particular page of the result set to be retrieved. If omitted the first page will be returned. */
		pageToken?: string;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
	};
	'socialIdentities.get': {
		identityId: RingCentralIdentityIdInput;
	};
	'socialIdentities.list': {
		/** Filter based on the specified sourceId. */
		sourceId?: string;
		/** Filter based on the specified identityGroupIds (separated by commas). */
		identityGroupIds?: Array<string>;
		/** Filter based on the specified userId. */
		userId?: string;
		/** Filter based on the specified uuid. */
		uuid?: string;
		/** Order results by specified field. */
		orderBy?: RingCentralSocMsgCreationTimeOrderInput;
		/** The token indicating the particular page of the result set to be retrieved. If omitted the first page will be returned. */
		pageToken?: string;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
	};
	'speakerEnrollments.create': {
		/** The encoding of the original audio */
		encoding: 'Mpeg' | 'Mp4' | 'Wav' | 'Webm' | 'Webp' | 'Aac' | 'Avi' | 'Ogg';
		/** Language spoken in the audio file. */
		languageCode?: string;
		/** Base64-encoded audio file data. */
		content: string;
		/** The enrollment ID to be registered. Acceptable format [a-zA-Z0-9_]+ */
		speakerId?: string;
	};
	'speakerEnrollments.delete': {
		/** Speaker identifier of enrolled speaker */
		speakerId: string;
	};
	'speakerEnrollments.get': {
		/** Speaker identifier of enrolled speaker */
		speakerId: string;
	};
	'speakerEnrollments.list': {
		/** Indicates if partially enrolled speakers should be returned */
		partial: boolean;
		/** Number of enrollments to be returned per page */
		perPage: number;
		/** Page number to be returned */
		page: number;
	};
	'speakerEnrollments.update': {
		/** Speaker identifier of enrolled speaker */
		speakerId: string;
		/** The encoding of the original audio */
		encoding: 'Mpeg' | 'Mp4' | 'Wav' | 'Webm' | 'Webp' | 'Aac' | 'Avi' | 'Ogg';
		/** Language spoken in the audio file. */
		languageCode?: string;
		/** Base64-encoded audio file data. */
		content: string;
	};
	'standardGreetings.get': {
		/** Internal identifier of a greeting */
		greetingId: string;
	};
	'standardGreetings.list': {
		/** The result set page number (1-indexed) to return */
		page?: number;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		/** Type of greeting, specifying the case when the greeting is played */
		type?:
			| 'Introductory'
			| 'Announcement'
			| 'ConnectingMessage'
			| 'ConnectingAudio'
			| 'Voicemail'
			| 'Unavailable'
			| 'HoldMusic'
			| 'Company';
		/** Usage type of greeting, specifying if the greeting is applied for user extension or department (call queue) extension */
		usageType?:
			| 'UserExtensionAnsweringRule'
			| 'ExtensionAnsweringRule'
			| 'DepartmentExtensionAnsweringRule'
			| 'CompanyAnsweringRule'
			| 'CompanyAfterHoursAnsweringRule'
			| 'VoicemailExtensionAnsweringRule'
			| 'AnnouncementExtensionAnsweringRule'
			| 'SharedLinesGroupAnsweringRule';
	};
	'subscriptions.create': {
		/** The list of event filters corresponding to events the user is subscribed to */
		eventFilters: Array<string>;
		/** Subscription lifetime in seconds. The maximum subscription lifetime depends upon the specified `transportType`: | Transport type | Maximum permitted lifetime | | ------------------- | ------------------------------ | | `WebHook` | 315360000 seconds (10 years) | | `RC/APNS`, `RC/GSM` | 7776000… */
		expiresIn?: number;
		deliveryMode: RingCentralNotificationDeliveryModeRequestInput;
	};
	'subscriptions.delete': {
		/** Internal identifier of a subscription */
		subscriptionId: string;
	};
	'subscriptions.get': {
		/** Internal identifier of a subscription */
		subscriptionId: string;
	};
	'subscriptions.list': Record<string, never>;
	'subscriptions.renew': {
		/** Internal identifier of a subscription */
		subscriptionId: string;
	};
	'subscriptions.update': {
		/** Internal identifier of a subscription */
		subscriptionId: string;
		/** The list of event filters corresponding to events the user is subscribed to */
		eventFilters: Array<string>;
		/** Subscription lifetime in seconds. The maximum subscription lifetime depends upon the specified `transportType`: | Transport type | Maximum permitted lifetime | | ------------------- | ------------------------------ | | `WebHook` | 315360000 seconds (10 years) | | `RC/APNS`, `RC/GSM` | 7776000… */
		expiresIn?: number;
	};
	'switches.create': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Unique identifier of a network switch. The supported formats are: XX:XX:XX:XX:XX:XX (symbols 0-9 and A-F) for MAC address and X.X.X.X for IP address (symbols 0-255) */
		chassisId: string;
		/** Switch entity extension for better diversity. Should be used together with chassisId. */
		port?: string;
		/** Name of a network switch */
		name?: string;
		site?: RingCentralSwitchSiteInfoInput;
		emergencyAddress?: RingCentralEmergencyAddressInfoInput;
		emergencyLocation?: RingCentralEmergencyLocationInfoInput;
	};
	'switches.createMany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		records?: Array<RingCentralCreateSwitchInfoInput>;
	};
	'switches.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		switchId: string;
	};
	'switches.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		switchId: string;
	};
	'switches.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a site for filtering. To indicate company main site `main-site` value should be specified. Supported only if multi-site feature is enabled for the account. Multiple values are supported. */
		siteId?: Array<string>;
		/** Filters entries by the specified substring (search by chassis ID, switch name or address) The characters range is 0-64 (if empty the filter is ignored) */
		searchString?: string;
		/** Comma-separated list of fields to order results prefixed by '+' sign (ascending order) or '-' sign (descending order). The default sorting is by `name` */
		orderBy?: string;
		/** Indicates a page size (number of items). The values supported: `Max` or numeric value. If not specified, 100 records are returned per one page' */
		perPage?: number;
		/** Indicates a page number to retrieve. Only positive number values are supported */
		page?: number;
	};
	'switches.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		switchId: string;
		/** Internal identifier of a switch */
		id?: string;
		/** Unique identifier of a network switch. The supported formats are: XX:XX:XX:XX:XX:XX (symbols 0-9 and A-F) for MAC address and X.X.X.X for IP address (symbols 0-255) */
		chassisId?: string;
		/** Switch entity extension for better diversity. Should be used together with chassisId. */
		port?: string;
		/** Name of a network switch */
		name?: string;
		site?: RingCentralSwitchSiteInfoInput;
		emergencyAddress?: RingCentralEmergencyAddressInfoInput;
	};
	'switches.updateMany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		records?: Array<RingCentralUpdateSwitchInfoInput>;
	};
	'switches.validateMany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		records?: Array<RingCentralSwitchInfoInput>;
	};
	'tasks.complete': {
		/** Internal identifier of a task */
		taskId: string;
		/** Completeness status */
		status?: 'Incomplete' | 'Complete';
		assignees?: Array<{
			/** Internal identifier of an assignee */
			id?: string;
		}>;
		completenessPercentage?: number;
	};
	'tasks.create': {
		/** Internal identifier of a chat */
		chatId: string;
		/** Task name/subject. Max allowed length is 250 characters */
		subject: string;
		assignees: Array<{
			/** Internal identifier of an assignee */
			id?: string;
		}>;
		completenessCondition?: 'Simple' | 'AllAssignees' | 'Percentage';
		/** Task start date in UTC time zone. */
		startDate?: string;
		/** Task due date/time in UTC time zone. */
		dueDate?: string;
		color?:
			| 'Black'
			| 'Red'
			| 'Orange'
			| 'Yellow'
			| 'Green'
			| 'Blue'
			| 'Purple'
			| 'Magenta';
		/** Task section to group / search by. Max allowed length is 100 characters. */
		section?: string;
		/** Task details. Max allowed length is 102400 characters (100kB). */
		description?: string;
		recurrence?: RingCentralTaskRecurrenceInfoInput;
		attachments?: Array<RingCentralTMAttachmentInfoInput>;
	};
	'tasks.delete': {
		/** Internal identifier of a task */
		taskId: string;
	};
	'tasks.get': {
		/** Task identifier or comma separated list of task IDs */
		taskId: string;
	};
	'tasks.list': {
		/** Internal identifier of a chat */
		chatId: string;
		/** The end datetime for resulting records in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format including timezone, e.g. 2019-03-10T18:23:45Z */
		creationTimeTo?: string;
		/** The start datetime for resulting records in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format including timezone, e.g. 2016-02-23T00:00:00 */
		creationTimeFrom?: string;
		/** Internal identifier of a task creator */
		creatorId?: Array<string>;
		/** Task execution status */
		status?: Array<'Pending' | 'InProgress' | 'Completed'>;
		/** Task assignment status */
		assignmentStatus?: 'Unassigned' | 'Assigned';
		/** Internal identifier of a task assignee */
		assigneeId?: Array<string>;
		/** Task execution status by assignee(-s) specified in assigneeId */
		assigneeStatus?: 'Pending' | 'Completed';
		/** Token of the current page. If token is omitted then the first page should be returned */
		pageToken?: string;
		/** Number of records to be returned per screen */
		recordCount?: number;
	};
	'tasks.update': {
		/** Internal identifier of a task */
		taskId: string;
		/** Task name/subject. Max allowed length is 250 characters. */
		subject?: string;
		assignees?: Array<{
			/** Internal identifier of an assignee */
			id?: string;
		}>;
		completenessCondition?: 'Simple' | 'AllAssignees' | 'Percentage';
		/** Task start date in UTC time zone */
		startDate?: string;
		/** Task due date/time in UTC time zone */
		dueDate?: string;
		color?:
			| 'Black'
			| 'Red'
			| 'Orange'
			| 'Yellow'
			| 'Green'
			| 'Blue'
			| 'Purple'
			| 'Magenta';
		/** Task section to group / search by. Max allowed length is 100 characters. */
		section?: string;
		/** Task details. Max allowed length is 102400 characters (100kB) */
		description?: string;
		recurrence?: RingCentralTaskRecurrenceInfoInput;
		attachments?: Array<RingCentralTMAttachmentInfoInput>;
	};
	'teamMessaging.getCompany': {
		/** Internal identifier of an RC account/Glip company, or tilde (~) to indicate a company the current user belongs to. */
		companyId: string;
	};
	'teamMessaging.getPerson': {
		/** Internal identifier of a user to be returned, the maximum number of IDs is 30 */
		personId: string;
	};
	'teams.addMembers': {
		/** Internal identifier of a team to add members to. */
		chatId: string;
		/** Identifier(s) of chat member(s) */
		members: Array<{
			/** Internal identifier of a person */
			id?: string;
			/** Email of a person */
			email?: string;
		}>;
	};
	'teams.archive': {
		/** Internal identifier of a team to be archived. */
		chatId: string;
	};
	'teams.create': {
		/** Team access level. */
		public?: boolean;
		/** Team name. */
		name: string;
		/** Team description. */
		description?: string;
		/** Identifier(s) of team members. */
		members?: Array<{
			/** Internal identifier of a person */
			id?: string;
			/** Email of a person */
			email?: string;
		}>;
	};
	'teams.delete': {
		/** Internal identifier of a team. */
		chatId: string;
	};
	'teams.get': {
		/** Internal identifier of a team to be returned. */
		chatId: string;
	};
	'teams.getEveryone': Record<string, never>;
	'teams.join': {
		/** Internal identifier of a team to be joined. */
		chatId: string;
	};
	'teams.leave': {
		/** Internal identifier of a team to be left. */
		chatId: string;
	};
	'teams.list': {
		/** Number of teams to be fetched by one request. The maximum value is 250, by default - 30 */
		recordCount?: number;
		/** Pagination token. */
		pageToken?: string;
	};
	'teams.removeMembers': {
		/** Internal identifier of a team to remove members from. */
		chatId: string;
		/** Identifier(s) of chat members. */
		members: Array<{
			/** Internal identifier of a person */
			id?: string;
		}>;
	};
	'teams.unarchive': {
		/** Internal identifier of a team to be made active. */
		chatId: string;
	};
	'teams.update': {
		/** Internal identifier of a team to be updated. */
		chatId: string;
		/** Team access level */
		public?: boolean;
		/** Team name. Maximum number of characters supported is 250 */
		name?: string;
		/** Team description. Maximum number of characters supported is 1000 */
		description?: string;
	};
	'teams.updateEveryone': {
		/** Everyone chat name. Maximum number of characters supported is 250 */
		name?: string;
		/** Everyone chat description. Maximum number of characters supported is 1000 */
		description?: string;
	};
	'userEmergencyLocations.create': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Name of a new personal emergency response location */
		name?: string;
		/** Address format ID */
		addressFormatId?: string;
		/** If 'true' address validation for non-us addresses is skipped */
		trusted?: boolean;
		address?: RingCentralCommonEmergencyLocationAddressInfoInput;
	};
	'userEmergencyLocations.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of an emergency response location */
		locationId: string;
		/** Flag indicating that only validation of Emergency Response Locations to be deleted is required */
		validateOnly?: boolean;
	};
	'userEmergencyLocations.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of an emergency response location */
		locationId: string;
	};
	'userEmergencyLocations.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a site for filtering. To indicate company main site `main-site` value should be specified. Supported only if multi-site feature is enabled for the account. Multiple values are supported. */
		siteId?: Array<string>;
		/** Filters entries by the specified substring (search by chassis ID, switch name or address) The characters range is 0-64 (if empty the filter is ignored) */
		searchString?: string;
		domesticCountryId?: string;
		/** Comma-separated list of fields to order results prefixed by '+' sign (ascending order) or '-' sign (descending order). The default sorting is by `name` */
		orderBy?:
			| '+name'
			| '+siteName'
			| '+address'
			| '+addressStatus'
			| '+usageStatus'
			| '+visibility'
			| '-name'
			| '-siteName'
			| '-address'
			| '-addressStatus'
			| '-usageStatus'
			| '-visibility';
		/** Indicates a page size (number of items). The values supported: `Max` or numeric value. If not specified, 100 records are returned per one page */
		perPage?: number;
		/** Indicates a page number to retrieve. Only positive number values are supported */
		page?: number;
		visibility?: string;
	};
	'userEmergencyLocations.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of an emergency response location */
		locationId: string;
		/** Internal identifier of an emergency response location */
		id?: string;
		address?: RingCentralCommonEmergencyLocationAddressInfoInput;
		/** Emergency response location name */
		name?: string;
		site?: RingCentralShortSiteInfoInput;
		/** Emergency address status */
		addressStatus?: 'Valid' | 'Invalid';
		/** Status of an emergency response location usage. */
		usageStatus?: 'Active' | 'Inactive';
		/** Address format ID */
		addressFormatId?: string;
		/** Visibility of an emergency response location. If `Private` is set, then a location is visible only for restricted number of users, specified in `owners` array */
		visibility?: 'Public';
		/** If 'true' address validation for non-us addresses is skipped */
		trusted?: boolean;
	};
	'userGreetings.download': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a greeting */
		greetingId: string;
		/** Whether the content is expected to be displayed in the browser, or downloaded and saved locally */
		contentDisposition?: 'Inline' | 'Attachment';
		/** The default filename of the file to be downloaded */
		contentDispositionFilename?: string;
	};
	'userGreetings.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Internal identifier of a greeting */
		greetingId: string;
	};
	'userGreetings.upload': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Specifies whether to apply an answering rule or not. If set to true then `answeringRule` parameter is mandatory. If set to false, then the answering rule is not applied even if specified */
		apply?: boolean;
		/** Type of greeting, specifying the case when the greeting is played. */
		type:
			| 'Introductory'
			| 'Announcement'
			| 'ConnectingMessage'
			| 'ConnectingAudio'
			| 'Voicemail'
			| 'Unavailable'
			| 'HoldMusic'
			| 'TemplateGreeting';
		/** Internal identifier of an answering rule */
		answeringRuleId: string;
		/** Media file to upload */
		binary: FileInput;
	};
	'userTemplates.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a template */
		templateId: string;
	};
	'userTemplates.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Type of template */
		type?: 'UserSettings' | 'CallHandling';
		/** Indicates a page number to retrieve. Only positive number values are allowed. Default value is '1' */
		page?: number;
		/** Indicates a page size (number of items). If not specified, the value is '100' by default */
		perPage?: number;
	};
	'videoBridges.create': {
		/** Account identifier */
		accountId: string;
		/** Extension identifier */
		extensionId: string;
		/** Custom name of a bridge */
		name?: string;
		/** Type of bridge. It specifies bridge life cycle. 1) Instant - The bridge will be used for a meeting only once immediately after creation. Then it will be deleted. 2) Scheduled - The bridge will be used for scheduled one or more meetings. If the bridge is not used for a long time after the last… */
		type?: 'Instant' | 'Scheduled' | 'PMI';
		pins?: RingCentralBridgePinsInput;
		security?: RingCentralBridgeRequestSecurityInput;
		preferences?: RingCentralBridgePreferencesInput;
	};
	'videoBridges.delete': {
		/** Bridge identifier */
		bridgeId: string;
	};
	'videoBridges.get': {
		/** Bridge identifier */
		bridgeId: string;
		/** Bridge hash password */
		pw?: string;
	};
	'videoBridges.getByPstnPin': {
		/** Host or Participant PSTN PIN */
		pin: string;
		/** Phone number to find a phone group for PSTN PIN. If it is not specified, then the default phone group will be used. */
		phoneNumber?: string;
		/** Bridge hash password */
		pw?: string;
	};
	'videoBridges.getByWebPin': {
		/** Bridge short identifier (Web PIN) or alias (personal meeting name) */
		pin: string;
		/** Bridge hash password */
		pw?: string;
	};
	'videoBridges.getDefault': {
		/** Account identifier */
		accountId: string;
		/** Extension identifier */
		extensionId: string;
	};
	'videoBridges.update': {
		/** Bridge identifier */
		bridgeId: string;
		/** Custom name of a bridge */
		name?: string;
		pins?: RingCentralBridgePinsWithoutPstnInput;
		security?: RingCentralBridgeRequestSecurityInput;
		preferences?: RingCentralBridgePreferencesInput;
	};
	'videoDelegators.list': {
		accountId: string;
		extensionId: string;
	};
	'videoMeetings.get': {
		/** Meeting id */
		meetingId: string;
	};
	'videoMeetings.list': {
		/** Search text */
		text?: string;
		/** Token to get the next page */
		pageToken?: string;
		/** Number of records returned */
		perPage?: number;
		/** Specify what kind of meeting should be returned. Possible values: All, My, Deleted, Shared Request type meaning in meeting search: `None` (not passed) - take meetings only where requested acc/ext is participant OR host OR deputy OR watcher. `ALL`- access rights of meeting is equal to Alive AND… */
		type?: 'All' | 'My' | 'Deleted' | 'Shared';
		/** Unix timestamp in milliseconds (inclusive) indicates the start time of meetings which should be included in response */
		startTime?: number;
		/** Unix timestamp in milliseconds (inclusive) indicates the end time of meetings which should be included in response */
		endTime?: number;
	};
	'videoRecordings.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of the RingCentral extension/user (can be set to "~" to indicate that the extension associated with current authorization session should be used) */
		extensionId: string;
		/** Token to get the next page */
		pageToken?: string;
		/** Number of records returned */
		perPage?: number;
	};
	'videoRecordings.listCompany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Token to get the next page */
		pageToken?: string;
		/** Number of records returned */
		perPage?: number;
	};
	'webinarHistory.getInvitee': {
		/** Identifier of the Webinar. */
		webinarId: string;
		/** Identifier of the Session. */
		sessionId: string;
		/** Identifier of the Session Invitee. */
		inviteeId: string;
	};
	'webinarHistory.getOwnParticipation': {
		/** Identifier of the Webinar. */
		webinarId: string;
		/** Identifier of the Session. */
		sessionId: string;
	};
	'webinarHistory.getSession': {
		/** Identifier of the Webinar. */
		webinarId: string;
		/** Identifier of the Session. */
		sessionId: string;
	};
	'webinarHistory.getWebinar': {
		/** Identifier of the Webinar. */
		webinarId: string;
	};
	'webinarHistory.listCompanySessions': {
		/** Identifier of the user who hosts a webinar (if omitted, webinars hosted by all company users will be returned) */
		hostUserId?: Array<string>;
		/** Filter to return only webinar sessions in certain status. Multiple values are supported. */
		status?: Array<RingCentralRcwSessionStatusModelInput>;
		/** The beginning of the time window by 'endTime' . */
		endTimeFrom: string;
		/** The end of the time window by 'endTime' . */
		endTimeTo: string;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		/** The token indicating the particular page of the result set to be retrieved. If omitted the first page will be returned. */
		pageToken?: string;
	};
	'webinarHistory.listInvitees': {
		/** Identifier of the Webinar. */
		webinarId: string;
		/** Identifier of the Session. */
		sessionId: string;
		/** The role of the invitee/participant. */
		role?: Array<RingCentralRcwRoleEnumInput>;
		/** The original role of the invitee/participant. */
		originalRole?: Array<RingCentralRcwRoleEnumInput>;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		/** The token indicating the particular page of the result set to be retrieved. If omitted the first page will be returned. */
		pageToken?: string;
	};
	'webinarHistory.listParticipants': {
		/** Identifier of the Webinar. */
		webinarId: string;
		/** Identifier of the Session. */
		sessionId: string;
		/** The role of the invitee/participant. */
		role?: Array<RingCentralRcwRoleEnumInput>;
		/** The original role of the invitee/participant. */
		originalRole?: Array<RingCentralRcwRoleEnumInput>;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		/** The token indicating the particular page of the result set to be retrieved. If omitted the first page will be returned. */
		pageToken?: string;
	};
	'webinarHistory.listSessions': {
		/** Filter to return only webinar sessions containing particular substring within their names */
		nameFragment?: string;
		/** Filter to return only webinar sessions in certain status. Multiple values are supported. */
		status?: Array<RingCentralRcwSessionStatusModelInput>;
		/** The beginning of the time window by 'endTime' . */
		endTimeFrom: string;
		/** The end of the time window by 'endTime' . */
		endTimeTo: string;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		/** The token indicating the particular page of the result set to be retrieved. If omitted the first page will be returned. */
		pageToken?: string;
	};
	'webinarInvitees.delete': {
		/** Identifier of the Webinar. */
		webinarId: string;
		/** Identifier of the Session. */
		sessionId: string;
		/** Identifier of the Session Invitee. */
		inviteeId: string;
	};
	'webinarInvitees.get': {
		/** Identifier of the Webinar. */
		webinarId: string;
		/** Identifier of the Session. */
		sessionId: string;
		/** Identifier of the Session Invitee. */
		inviteeId: string;
	};
	'webinarInvitees.list': {
		/** Identifier of the Webinar. */
		webinarId: string;
		/** Identifier of the Session. */
		sessionId: string;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		/** The token indicating the particular page of the result set to be retrieved. If omitted the first page will be returned. */
		pageToken?: string;
	};
	'webinarInvitees.update': {
		/** Identifier of the Webinar. */
		webinarId: string;
		/** Identifier of the Session. */
		sessionId: string;
		/** Identifier of the Session Invitee. */
		inviteeId: string;
		/** First (given) name */
		firstName?: string;
		/** Last (family) name */
		lastName?: string;
		email?: RingCentralRcwEmailModelInput;
		/** Job title */
		jobTitle?: string;
		role: RingCentralRcwRoleEnumInput;
		type?: RingCentralRcwInviteeTypeEnumInput;
		/** Indicates if invite/cancellation emails have to be sent to this invitee. For "Host" it cannot be set to false. If it is true it can't be changed back to false. */
		sendInvite?: boolean;
	};
	'webinarInvitees.updateMany': {
		/** Identifier of the Webinar. */
		webinarId: string;
		/** Identifier of the Session. */
		sessionId: string;
		addedInvitees?: Array<RingCentralAddInviteeRequestInput>;
		updatedInvitees?: Array<
			RingCentralRcwResourceIdModelInput & RingCentralUpdateInviteeRequestInput
		>;
		deletedInvitees?: Array<RingCentralRcwResourceIdModelInput>;
	};
	'webinarRecordings.get': {
		/** Identifier of the Webinar recording. */
		recordingId: string;
	};
	'webinarRecordings.getCompany': {
		/** Identifier of the Webinar recording. */
		recordingId: string;
	};
	'webinarRecordings.getDownloadLink': {
		/** Download file media type. - Type 'Video' refers to a multiplexed audio and video file. - Type 'Audio' refers to an audio only file. - Unless specified by this query parameter, a video file is returned by default when a recording is downloaded. */
		recordingMediaType?: RingCentralRecordingMediaTypeInput;
		/** Identifier of the Webinar recording. */
		recordingId: string;
	};
	'webinarRecordings.list': {
		/** The beginning of the time window by 'creationTime' . */
		creationTimeFrom: string;
		/** The end of the time window by 'creationTime' . */
		creationTimeTo: string;
		/** The status of the recording. */
		status?: Array<RingCentralRecordingStatusModelInput>;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		/** The token indicating the particular page of the result set to be retrieved. If omitted the first page will be returned. */
		pageToken?: string;
	};
	'webinarRecordings.listCompany': {
		/** Filter to return only webinar recordings containing particular substring within their names */
		nameFragment?: string;
		/** The beginning of the time window by 'creationTime' . */
		creationTimeFrom: string;
		/** The end of the time window by 'creationTime' . */
		creationTimeTo: string;
		/** The status of the recording. */
		status?: Array<RingCentralRecordingStatusModelInput>;
		/** Identifier of the user who hosts a webinar (if omitted, webinars hosted by all company users will be returned) */
		hostUserId?: Array<string>;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		/** The token indicating the particular page of the result set to be retrieved. If omitted the first page will be returned. */
		pageToken?: string;
	};
	'webinarRegistrants.create': {
		/** Identifier of the Session. */
		sessionId: string;
		/** First (given) name */
		firstName: string;
		/** Last (family) name */
		lastName: string;
		email: RingCentralRcwEmailModelInput;
		/** Visitor ID passed from registration page */
		visitorId?: string;
		/** ID of a registrant passed from external system */
		externalId?: string;
		/** IP address of the registrant's user agent */
		ipAddress?: string;
		/** Registration channel source (coming from registration URI) */
		source?: string;
		/** ID of session participant (from Runtime Service - if this registrant attended the webinar) */
		participantId?: string;
		/** Answers on custom registration questions */
		questionnaire?: Array<RingCentralRegAnswerModelInput>;
	};
	'webinarRegistrants.delete': {
		/** Identifier of the Session. */
		sessionId: string;
		/** Identifier of the Session Registrant */
		registrantId: string;
	};
	'webinarRegistrants.get': {
		/** Identifier of the Session. */
		sessionId: string;
		/** Identifier of the Session Registrant */
		registrantId: string;
		/** Indicates if registrant's "questionnaire" should be returned */
		includeQuestionnaire?: boolean;
	};
	'webinarRegistrants.list': {
		/** Identifier of the Session. */
		sessionId: string;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		/** The token indicating the particular page of the result set to be retrieved. If omitted the first page will be returned. */
		pageToken?: string;
		/** Indicates if registrant's "questionnaire" should be returned */
		includeQuestionnaire?: boolean;
	};
	'webinarRegistration.getSession': {
		/** Identifier of the Session. */
		sessionId: string;
	};
	'webinarRegistration.updateSession': {
		/** Identifier of the Session. */
		sessionId: string;
		/** Status of the registration */
		registrationStatus: 'Open' | 'Closed';
		settings?: {
			/** The maximum number of registrants which forces closing the registration (0 means "off"). */
			autoCloseLimit?: number;
			/** Indicates that emails to registrants should be suppressed (should be supported by external party) */
			suppressEmails?: boolean;
			/** Indicates that registration digest should be sent to host. */
			registrationDigestEnabled?: boolean;
			/** Indicates that registrants are allowed to join from multiple devices. */
			preventMultipleDeviceJoins?: boolean;
			/** Indicates that work email address is required for registration. */
			workEmailRequired?: boolean;
			/** Indicates that recording will be shown after the webinar and in emails. */
			viewRecording?: boolean;
			/** Duration of on-demand webinar. The default value can only be used if the session is on demand. */
			onDemandDuration?:
				| 'OneMonth'
				| 'TwoMonths'
				| 'ThreeMonths'
				| 'SixMonths'
				| 'OneYear';
		};
	};
	'webinarSessions.create': {
		/** Identifier of the Webinar. */
		webinarId: string;
		/** Session scheduled start time. */
		scheduledStartTime: string;
		/** The duration of the Session in seconds. */
		scheduledDuration: number;
		/** IANA-compatible time zone name (see https://www.iana.org/time-zones). */
		timeZone: string;
		/** Localized time zone description. */
		localizedTimeZoneDescription?: string;
		/** The time offset (positive, in seconds) indicating how much in advance (comparing to "scheduledStartTime") panel members should join for the pre-webinar team sync */
		panelJoinTimeOffset?: number;
		/** Session title. Can be left blank - then Webinar title should be used for presentation. */
		title?: string;
		/** User-friendly description of the Session. Can be left blank - then Webinar title should be used for presentation. */
		description?: string;
		status?: RingCentralWcsSessionStatusModelInput;
		/** Session locale code. Can't be blank or null */
		localeCode?: string;
	};
	'webinarSessions.delete': {
		/** Identifier of the Webinar. */
		webinarId: string;
		/** Identifier of the Session. */
		sessionId: string;
	};
	'webinarSessions.get': {
		/** Identifier of the Webinar. */
		webinarId: string;
		/** Identifier of the Session. */
		sessionId: string;
	};
	'webinarSessions.list': {
		/** Filter to return only webinar sessions containing particular substring within their names */
		nameFragment?: string;
		/** Filter to return only webinar sessions in certain status. Multiple values are supported. */
		status?: RingCentralWcsSessionStatusModelInput;
		/** The beginning of the time window by 'endTime' (it is calculated as scheduledStartTime+scheduledDuration) */
		endTimeFrom: string;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		/** The token indicating the particular page of the result set to be retrieved. If omitted the first page will be returned. */
		pageToken?: string;
	};
	'webinarSessions.listCompany': {
		/** Filter to return only webinar sessions in certain status. Multiple values are supported. */
		status?: RingCentralWcsSessionStatusModelInput;
		/** The beginning of the time window by 'endTime' (it is calculated as scheduledStartTime+scheduledDuration) */
		endTimeFrom: string;
		/** Identifier of the user who hosts a webinar (if omitted, webinars hosted by all company users will be returned) */
		hostUserId?: Array<string>;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		/** The token indicating the particular page of the result set to be retrieved. If omitted the first page will be returned. */
		pageToken?: string;
	};
	'webinarSessions.update': {
		/** Identifier of the Webinar. */
		webinarId: string;
		/** Identifier of the Session. */
		sessionId: string;
		/** Session scheduled start time. */
		scheduledStartTime: string;
		/** The duration of the Session in seconds. */
		scheduledDuration: number;
		/** IANA-compatible time zone name (see https://www.iana.org/time-zones). */
		timeZone: string;
		/** Localized time zone description. */
		localizedTimeZoneDescription?: string;
		/** The time offset (positive, in seconds) indicating how much in advance (comparing to "scheduledStartTime") panel members should join for the pre-webinar team sync */
		panelJoinTimeOffset?: number;
		/** Session title. Can be left blank - then Webinar title should be used for presentation. */
		title?: string;
		/** User-friendly description of the Session. Can be left blank - then Webinar title should be used for presentation. */
		description?: string;
		status?: RingCentralWcsSessionStatusModelInput;
		/** Session locale code. Can't be blank or null */
		localeCode?: string;
	};
	'webinarSubscriptions.create': {
		/** The list of event filters corresponding to events the user is subscribed to */
		eventFilters: Array<string>;
		/** Subscription lifetime in seconds. The maximum subscription lifetime depends upon the specified `transportType`: | Transport type | Maximum permitted lifetime | | ------------------- | ------------------------------ | | `WebHook` | 315360000 seconds (10 years) | | `RC/APNS`, `RC/GSM` | 7776000… */
		expiresIn?: number;
		deliveryMode: RingCentralWebhookDeliveryModeRequestInput;
	};
	'webinarSubscriptions.delete': {
		/** Internal identifier of a subscription */
		subscriptionId: string;
	};
	'webinarSubscriptions.get': {
		/** Internal identifier of a subscription */
		subscriptionId: string;
	};
	'webinarSubscriptions.list': Record<string, never>;
	'webinarSubscriptions.renew': {
		/** Internal identifier of a subscription */
		subscriptionId: string;
	};
	'webinarSubscriptions.update': {
		/** Internal identifier of a subscription */
		subscriptionId: string;
		/** The list of event filters corresponding to events the user is subscribed to */
		eventFilters: Array<string>;
		/** Subscription lifetime in seconds. The maximum subscription lifetime depends upon the specified `transportType`: | Transport type | Maximum permitted lifetime | | ------------------- | ------------------------------ | | `WebHook` | 315360000 seconds (10 years) | | `RC/APNS`, `RC/GSM` | 7776000… */
		expiresIn?: number;
	};
	'webinars.create': {
		/** Webinar title */
		title: string;
		/** User-friendly description of the Webinar */
		description?: string;
		settings?: RingCentralWcsWebinarSettingsModelInput;
		host?: RingCentralRcwLinkedUserModelInput;
	};
	'webinars.delete': {
		/** Identifier of the Webinar. */
		webinarId: string;
	};
	'webinars.get': {
		/** Identifier of the Webinar. */
		webinarId: string;
	};
	'webinars.list': {
		/** The beginning of the time window by 'creationTime' . */
		creationTimeFrom: string;
		/** The number of items per page. If provided value in the request is greater than a maximum, the maximum value is applied */
		perPage?: number;
		/** The token indicating the particular page of the result set to be retrieved. If omitted the first page will be returned. */
		pageToken?: string;
	};
	'webinars.update': {
		/** Identifier of the Webinar. */
		webinarId: string;
		/** Webinar title */
		title?: string;
		/** User-friendly description of the Webinar */
		description?: string;
		settings?: RingCentralWcsWebinarSettingsModelInput;
	};
	'wirelessPoints.create': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Unique 48-bit identifier of wireless access point that follows MAC address conventions. Mask: XX:XX:XX:XX:XX:XX, where X can be a symbol in the range of 0-9 or A-F */
		bssid: string;
		/** Wireless access point name */
		name: string;
		site?: RingCentralEmergencyAddressAutoUpdateSiteInfoInput;
		emergencyAddress?: RingCentralEmergencyAddressInfoInput;
		emergencyLocation?: RingCentralEmergencyLocationInfoInput;
	};
	'wirelessPoints.createMany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		records?: Array<RingCentralCreateWirelessPointInput>;
	};
	'wirelessPoints.delete': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a wireless point */
		pointId: string;
	};
	'wirelessPoints.get': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a point */
		pointId: string;
	};
	'wirelessPoints.list': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a site for filtering. To indicate company main site `main-site` value should be specified. Supported only if multi-site feature is enabled for the account. Multiple values are supported. */
		siteId?: Array<string>;
		/** Filters entries by the specified substring (search by chassis ID, switch name or address) The characters range is 0-64 (if empty the filter is ignored) */
		searchString?: string;
		/** Comma-separated list of fields to order results prefixed by '+' sign (ascending order) or '-' sign (descending order).The default sorting is by `name` */
		orderBy?: string;
		/** Indicates a page size (number of items). The values supported: `Max` or numeric value. If not specified, 100 records are returned per one page */
		perPage?: number;
		/** Indicates the page number to retrieve. Only positive number values are supported */
		page?: number;
	};
	'wirelessPoints.update': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		/** Internal identifier of a wireless point */
		pointId: string;
		/** Internal identifier of a wireless point */
		id?: string;
		/** Unique 48-bit identifier of wireless access point that follows MAC address conventions. Mask: XX:XX:XX:XX:XX:XX, where X can be a symbol in the range of 0-9 or A-F */
		bssid?: string;
		/** Name of a wireless access point */
		name?: string;
		site?: RingCentralEmergencyAddressAutoUpdateSiteInfoInput;
		emergencyAddress?: RingCentralEmergencyAddressInfoInput;
	};
	'wirelessPoints.updateMany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		records?: Array<RingCentralUpdateWirelessPointInput>;
	};
	'wirelessPoints.validateMany': {
		/** Internal identifier of the RingCentral account (can be set to "~" to indicate that the account associated with current authorization session should be used) */
		accountId: string;
		records?: Array<RingCentralWirelessPointInfoInput>;
	};
};

export type RingCentralOperationOutputs = {
	'account.get': RingCentralGetAccountInfoResponse;
	'account.getBusinessAddress': RingCentralAccountBusinessAddressResource;
	'account.getBusinessHours': RingCentralCompanyBusinessHours;
	'account.getForwardAllCalls': RingCentralForwardAllCompanyCallsInfo;
	'account.getPhoneNumber': RingCentralCompanyPhoneNumberInfo;
	'account.getProvisioningInfo': RingCentralAccountInfo;
	'account.getServiceInfo': RingCentralAccountServiceInfo;
	'account.listPhoneNumbers': RingCentralAccountPhoneNumbers;
	'account.sendActivationEmail': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'account.sendWelcomeEmail': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'account.updateBusinessAddress': RingCentralAccountBusinessAddressResource;
	'account.updateBusinessHours': RingCentralCompanyBusinessHours;
	'account.updateForwardAllCalls': RingCentralForwardAllCompanyCallsInfo;
	'adaptiveCards.create': RingCentralAdaptiveCardShortInfo;
	'adaptiveCards.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'adaptiveCards.get':
		| RingCentralAdaptiveCardInfo
		| {
				/** RingCentral accepted the call; it answered with no body. */ success: true;
		  };
	'adaptiveCards.update': RingCentralAdaptiveCardShortInfo;
	'ai.analyzeInteraction': RingCentralCaiAsyncApiResponse;
	'ai.diarize': RingCentralCaiAsyncApiResponse;
	'ai.getJob': RingCentralJobStatusResponse;
	'ai.identifySpeakers': RingCentralCaiAsyncApiResponse;
	'ai.punctuate': RingCentralCaiAsyncApiResponse;
	'ai.summarize': RingCentralCaiAsyncApiResponse;
	'ai.transcribe': RingCentralCaiAsyncApiResponse;
	'analytics.aggregateCalls': RingCentralAggregationResponse;
	'analytics.callsTimeline': RingCentralTimelineResponse;
	'answeringRules.create': RingCentralCustomAnsweringRuleInfo;
	'answeringRules.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'answeringRules.get': RingCentralAnsweringRuleInfo;
	'answeringRules.list': RingCentralUserAnsweringRuleList;
	'answeringRules.update': RingCentralAnsweringRuleInfo;
	'apiInfo.getVersion': RingCentralApiVersionInfo;
	'apiInfo.listVersions': RingCentralApiVersionsList;
	'auditTrail.search': RingCentralAccountHistorySearchPublicResponse;
	'callLog.deleteMany': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'callLog.get': RingCentralCallLogRecord;
	'callLog.list': RingCentralCallLogResponse;
	'callLog.listActive': RingCentralCallLogResponse;
	'callLog.sync': RingCentralCallLogSyncResponse;
	'callMonitoringGroups.assignMembers': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'callMonitoringGroups.create': RingCentralCallMonitoringGroup;
	'callMonitoringGroups.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'callMonitoringGroups.list': RingCentralCallMonitoringGroups;
	'callMonitoringGroups.listMembers': RingCentralCallMonitoringGroupMemberList;
	'callMonitoringGroups.update': RingCentralCallMonitoringGroup;
	'callParties.answer': RingCentralCallParty;
	'callParties.bridge': RingCentralCallParty;
	'callParties.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'callParties.flip': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'callParties.forward': RingCentralForwardCallPartyResponse;
	'callParties.get': RingCentralCallParty;
	'callParties.hold': RingCentralCallParty;
	'callParties.ignore': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'callParties.park': RingCentralCallParty;
	'callParties.pickup': RingCentralCallParty;
	'callParties.reject': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'callParties.reply': RingCentralReplyParty;
	'callParties.startRecording': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'callParties.supervise': RingCentralPartySuperviseResponse;
	'callParties.transfer': RingCentralCallParty;
	'callParties.unhold': RingCentralCallParty;
	'callParties.update': RingCentralCallParty;
	'callParties.updateRecording': RingCentralCallRecording;
	'callQueues.assignMembers': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'callQueues.get': RingCentralCallQueueDetails;
	'callQueues.getOverflowSettings': RingCentralCallQueueOverflowSettings;
	'callQueues.getPresence': RingCentralCallQueuePresence;
	'callQueues.list': RingCentralCallQueues;
	'callQueues.listMembers': RingCentralCallQueueMembers;
	'callQueues.update': RingCentralCallQueueDetails;
	'callQueues.updateForUser': RingCentralUserCallQueues;
	'callQueues.updateOverflowSettings': RingCentralCallQueueOverflowSettings;
	'callQueues.updatePresence': RingCentralCallQueuePresence;
	'callRecordingSettings.deleteAllCustomGreetings': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'callRecordingSettings.deleteCustomGreeting': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'callRecordingSettings.get': RingCentralCallRecordingSettingsResource;
	'callRecordingSettings.listCustomGreetings': RingCentralCallRecordingCustomGreetings;
	'callRecordingSettings.listExtensions': RingCentralCallRecordingExtensions;
	'callRecordingSettings.update': RingCentralCallRecordingSettingsResource;
	'callRecordingSettings.updateExtensions': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'callRecordings.deleteMany': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'callRecordings.download': FileOutput;
	'callRecordings.get': RingCentralGetCallRecordingResponse;
	'callerBlocking.addNumber': RingCentralBlockedAllowedPhoneNumberInfo;
	'callerBlocking.deleteNumber': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'callerBlocking.get': RingCentralCallerBlockingSettings;
	'callerBlocking.getNumber': RingCentralBlockedAllowedPhoneNumberInfo;
	'callerBlocking.listNumbers': RingCentralBlockedAllowedPhoneNumbersList;
	'callerBlocking.update': RingCentralCallerBlockingSettings;
	'callerBlocking.updateNumber': RingCentralBlockedAllowedPhoneNumberInfo;
	'calls.bringIn': RingCentralCallParty;
	'calls.callOut': RingCentralCallSession;
	'calls.drop': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'calls.get': RingCentralCallSessionObject;
	'calls.startConference': RingCentralCallSession;
	'calls.supervise': RingCentralSuperviseCallSessionResponse;
	'chats.favorite': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'chats.get': RingCentralTMChatInfo;
	'chats.list': RingCentralTMChatList;
	'chats.listFavorites': RingCentralTMChatListWithoutNavigation;
	'chats.listRecent': RingCentralTMChatListWithoutNavigation;
	'chats.unfavorite': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'companyAnsweringRules.create': RingCentralCompanyAnsweringRuleInfo;
	'companyAnsweringRules.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'companyAnsweringRules.get': RingCentralCompanyAnsweringRuleInfo;
	'companyAnsweringRules.list': RingCentralCompanyAnsweringRuleList;
	'companyAnsweringRules.update': RingCentralCompanyAnsweringRuleInfo;
	'companyCallLog.get': RingCentralCallLogRecord;
	'companyCallLog.list': RingCentralCallLogResponse;
	'companyCallLog.listActive': RingCentralCallLogResponse;
	'companyCallLog.sync': RingCentralCallLogSyncResponse;
	'companyGreetings.download': FileOutput;
	'companyGreetings.upload': RingCentralCustomCompanyGreetingInfo;
	'companySmsTemplates.create': RingCentralMessageTemplateResponse;
	'companySmsTemplates.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'companySmsTemplates.get': RingCentralMessageTemplateResponse;
	'companySmsTemplates.list': RingCentralMessageTemplatesListResponse;
	'companySmsTemplates.update': RingCentralMessageTemplateResponse;
	'complianceExports.create': RingCentralDataExportTask;
	'complianceExports.get': RingCentralDataExportTask;
	'complianceExports.list': RingCentralDataExportTaskList;
	'contacts.create': RingCentralPersonalContactResource;
	'contacts.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'contacts.get': RingCentralPersonalContactResource;
	'contacts.getUploadTask': RingCentralAddressBookBulkUploadResponse;
	'contacts.list': RingCentralContactList;
	'contacts.patch': RingCentralPersonalContactResource;
	'contacts.sync': RingCentralAddressBookSync;
	'contacts.update': RingCentralPersonalContactResource;
	'contacts.uploadMany': RingCentralAddressBookBulkUploadResponse;
	'conversations.create': RingCentralTMConversationInfo;
	'conversations.get': RingCentralTMConversationInfo;
	'conversations.list': RingCentralTMConversationList;
	'customFields.create': RingCentralCustomFieldModel;
	'customFields.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'customFields.list': RingCentralCustomFieldList;
	'customFields.update': RingCentralCustomFieldModel;
	'deviceInventory.add': RingCentralAddDeviceToInventoryResponse;
	'deviceInventory.deleteMany': RingCentralDeleteDeviceFromInventoryResponse;
	'devices.addMany': RingCentralBulkAddDevicesResponse;
	'devices.delete':
		| RingCentralRemoveLineResponse
		| {
				/** RingCentral accepted the call; it answered with no body. */ success: true;
		  };
	'devices.get': RingCentralDeviceResource;
	'devices.getSipInfo': RingCentralSipInfoResource;
	'devices.listForExtension': RingCentralGetExtensionDevicesResponse;
	'devices.registerSip': RingCentralCreateSipRegistrationResponse;
	'devices.replace': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'devices.update': RingCentralDeviceResource;
	'devices.updateEmergency': RingCentralDeviceResource;
	'dictionary.getCountry': RingCentralCountryInfoDictionaryModel;
	'dictionary.getLanguage': RingCentralLanguageInfo;
	'dictionary.getState': RingCentralGetStateInfoResponse;
	'dictionary.getTimezone': RingCentralGetTimezoneInfoResponse;
	'dictionary.listContractedCountries': RingCentralContractedCountryListResponse;
	'dictionary.listCountries': RingCentralCountryListDictionaryModel;
	'dictionary.listDomesticCountries': RingCentralCountryListDictionaryModel;
	'dictionary.listLanguages': RingCentralLanguageList;
	'dictionary.listLocations': RingCentralGetLocationListResponse;
	'dictionary.listStates': RingCentralGetStateListResponse;
	'dictionary.listTimezones': RingCentralGetTimezoneListResponse;
	'directory.get': RingCentralContactResource;
	'directory.getFederation': RingCentralFederationResource;
	'directory.list': RingCentralDirectoryResource;
	'directory.search': RingCentralDirectoryResource;
	'emergencyLocations.create': RingCentralEmergencyLocationResponseResource;
	'emergencyLocations.delete':
		| RingCentralGetLocationDeletionMultiResponse
		| {
				/** RingCentral accepted the call; it answered with no body. */ success: true;
		  };
	'emergencyLocations.get': RingCentralCommonEmergencyLocationResource;
	'emergencyLocations.list': RingCentralEmergencyLocationsResource;
	'emergencyLocations.update': RingCentralEmergencyLocationResponseResource;
	'events.create': RingCentralTMEventInfo;
	'events.createForGroup': RingCentralTMEventInfo;
	'events.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'events.get': RingCentralTMEventInfo;
	'events.list': RingCentralTMEventList;
	'events.listForGroup': RingCentralTMEventInfo;
	'events.update': RingCentralTMEventInfo;
	'extensions.create': RingCentralExtensionCreationResponse;
	'extensions.deleteMany': RingCentralBulkDeleteUsersResponse;
	'extensions.get': RingCentralGetExtensionInfoResponse;
	'extensions.getBusinessHours': RingCentralGetUserBusinessHoursResponse;
	'extensions.getCallerId': RingCentralExtensionCallerIdInfo;
	'extensions.getConferencing': RingCentralGetConferencingInfoResponse;
	'extensions.getNotificationSettings': RingCentralNotificationSettings;
	'extensions.getUpdateTask': RingCentralExtensionBulkUpdateTaskResource;
	'extensions.getVideoConfiguration': RingCentralUserVideoConfiguration;
	'extensions.list': RingCentralGetExtensionListResponse;
	'extensions.listFeatures': RingCentralFeatureList;
	'extensions.listGrants': RingCentralGetExtensionGrantListResponse;
	'extensions.listPhoneNumbers': RingCentralGetExtensionPhoneNumbersResponse;
	'extensions.provisionUsers': RingCentralBatchProvisionUsersResponse;
	'extensions.update': RingCentralGetExtensionInfoResponse;
	'extensions.updateBusinessHours': RingCentralUserBusinessHoursUpdateResponse;
	'extensions.updateCallerId': RingCentralExtensionCallerIdInfo;
	'extensions.updateConferencing': RingCentralGetConferencingInfoResponse;
	'extensions.updateMany': RingCentralExtensionBulkUpdateTaskResource;
	'extensions.updateNotificationSettings': RingCentralNotificationSettings;
	'favoriteContacts.list': RingCentralFavoriteContactList;
	'favoriteContacts.replace': RingCentralFavoriteContactList;
	'fax.listCoverPages': RingCentralListFaxCoverPagesResponse;
	'fax.send': RingCentralFaxResponse;
	'files.upload': RingCentralTMAddFileRequest[];
	'forwardingNumbers.create': RingCentralForwardingNumberInfo;
	'forwardingNumbers.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'forwardingNumbers.deleteMany': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'forwardingNumbers.get': RingCentralForwardingNumberResource;
	'forwardingNumbers.list': RingCentralGetExtensionForwardingNumberListResponse;
	'forwardingNumbers.update': RingCentralForwardingNumberInfo;
	'highVolumeSms.getBatch': RingCentralMessageBatchResponse;
	'highVolumeSms.getMessage': RingCentralMessageDetailsResponse;
	'highVolumeSms.getStatuses': RingCentralMessageStatusesResponse;
	'highVolumeSms.listBatches': RingCentralBatchListResponse;
	'highVolumeSms.listMessages': RingCentralMessageListResponse;
	'highVolumeSms.listOptOuts': RingCentralOptOutListResponse;
	'highVolumeSms.sendBatch': RingCentralMessageBatchResponse;
	'highVolumeSms.updateOptOuts': RingCentralOptOutBulkAssignResponse;
	'incomingWebhooks.activate': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'incomingWebhooks.create': RingCentralTMWebhookInfo;
	'incomingWebhooks.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'incomingWebhooks.get': RingCentralTMWebhookListOutput;
	'incomingWebhooks.list': RingCentralTMWebhookListOutput;
	'incomingWebhooks.listForGroup': RingCentralTMWebhookListOutput;
	'incomingWebhooks.suspend': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'ivrMenus.create': RingCentralIVRMenuInfo;
	'ivrMenus.get': RingCentralIVRMenuInfo;
	'ivrMenus.list': RingCentralIVRMenuList;
	'ivrMenus.update': RingCentralIVRMenuInfo;
	'ivrPrompts.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'ivrPrompts.download': FileOutput;
	'ivrPrompts.get': RingCentralPromptInfo;
	'ivrPrompts.list': RingCentralIvrPrompts;
	'ivrPrompts.update': RingCentralPromptInfo;
	'ivrPrompts.upload': RingCentralPromptInfo;
	'locationUpdates.assignDevices': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'locationUpdates.assignUsers': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'locationUpdates.getTask': RingCentralAutomaticLocationUpdatesTaskInfo;
	'locationUpdates.listDevices': RingCentralListDevicesAutomaticLocationUpdates;
	'locationUpdates.listUsers': RingCentralAutomaticLocationUpdatesUserList;
	'messageExports.create': RingCentralMessageStoreReport;
	'messageExports.get': RingCentralMessageStoreReport;
	'messageExports.getArchive': RingCentralMessageStoreReportArchive;
	'messageStoreSettings.get': RingCentralMessageStoreConfiguration;
	'messageStoreSettings.update': RingCentralMessageStoreConfiguration;
	'media.download': FileOutput;
	'messages.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'messages.deleteMany': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'messages.downloadAttachment': FileOutput;
	'messages.get':
		| RingCentralGetMessageInfoResponse
		| {
				/** RingCentral accepted the call; it answered with no body. */ success: true;
		  };
	'messages.list': RingCentralGetMessageList;
	'messages.patch':
		| RingCentralGetMessageInfoResponse
		| {
				/** RingCentral accepted the call; it answered with no body. */ success: true;
		  };
	'messages.sync': RingCentralGetMessageSyncResponse;
	'messages.update':
		| RingCentralGetMessageInfoResponse
		| {
				/** RingCentral accepted the call; it answered with no body. */ success: true;
		  };
	'networks.create': RingCentralNetworkInfo;
	'networks.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'networks.get': RingCentralNetworkInfo;
	'networks.list': RingCentralNetworksList;
	'networks.update': RingCentralNetworkInfo;
	'notes.create': RingCentralTMNoteInfo;
	'notes.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'notes.get': RingCentralTMNoteWithBodyInfo;
	'notes.list': RingCentralTMNoteList;
	'notes.lock': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'notes.publish': RingCentralTMNoteInfo;
	'notes.unlock': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'notes.update': RingCentralTMNoteInfo;
	'pagerMessages.send': RingCentralGetInternalTextMessageInfoResponse;
	'pagingGroups.assignMembers': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'pagingGroups.listDevices': RingCentralPagingOnlyGroupDevices;
	'pagingGroups.listUsers': RingCentralPagingOnlyGroupUsers;
	'permissions.check': RingCentralAuthProfileCheckResource;
	'permissions.get': RingCentralPermissionResource;
	'permissions.getCategory': RingCentralPermissionCategoryResource;
	'permissions.getProfile': RingCentralAuthProfileResource;
	'permissions.list': RingCentralPermissionCollectionResource;
	'permissions.listCategories': RingCentralPermissionCategoryCollectionResource;
	'phoneNumbers.addMany':
		| RingCentralAddPhoneNumbersResponse
		| RingCentralAddPhoneNumbersTask;
	'phoneNumbers.assign': RingCentralAccountPhoneNumberInfo;
	'phoneNumbers.deleteMany': RingCentralDeletePhoneNumbersResponse;
	'phoneNumbers.getAddTask':
		| RingCentralAddPhoneNumbersResponse
		| RingCentralAddPhoneNumbersTask;
	'phoneNumbers.list': RingCentralAccountPhoneNumberList;
	'phoneNumbers.parse': RingCentralParsePhoneNumberResponse;
	'phoneNumbers.replace': RingCentralAccountPhoneNumberInfo;
	'posts.create': RingCentralTMPostInfo;
	'posts.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'posts.get': RingCentralTMPostInfo;
	'posts.list': RingCentralTMPostsList;
	'posts.update': RingCentralTMPostInfo;
	'presence.get': RingCentralGetPresenceInfo;
	'presence.getUnified':
		| RingCentralUnifiedPresence
		| RingCentralUnifiedPresenceList;
	'presence.listCallQueues': RingCentralExtensionCallQueuePresenceList;
	'presence.listCompany': RingCentralAccountPresenceInfo;
	'presence.update': RingCentralPresenceInfoResponse;
	'presence.updateCallQueues': RingCentralExtensionCallQueuePresenceList;
	'presence.updateUnified': RingCentralUnifiedPresence;
	'profileImage.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'profileImage.download': FileOutput;
	'profileImage.downloadScaled': FileOutput;
	'profileImage.update': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'profileImage.upload': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'ringOut.call': RingCentralGetRingOutStatusResponse;
	'ringOut.cancel': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'ringOut.get': RingCentralGetRingOutStatusResponse;
	'roles.assignDefaultToUser': RingCentralAssignedRolesResource;
	'roles.assignMany': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'roles.create': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'roles.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'roles.get': RingCentralRoleResource;
	'roles.getDefault': RingCentralDefaultUserRole;
	'roles.getStandard': RingCentralRoleResource;
	'roles.list': RingCentralRolesCollectionResource;
	'roles.listAssignable': RingCentralRolesCollectionResource;
	'roles.listAssigned': RingCentralExtensionWithRolesCollectionResource;
	'roles.listForUser': RingCentralAssignedRolesResource;
	'roles.listStandard': RingCentralRolesCollectionResource;
	'roles.setDefault': RingCentralDefaultUserRole;
	'roles.update': RingCentralRoleResource;
	'roles.updateForUser': RingCentralAssignedRolesResource;
	'scim.getProviderConfig': RingCentralScimProviderConfig;
	'scim.getResourceType': RingCentralScimResourceTypeResponse;
	'scim.getSchema': RingCentralScimSchemaResponse;
	'scim.listResourceTypes': RingCentralScimResourceTypeSearchResponse;
	'scim.listSchemas': RingCentralScimSchemaSearchResponse;
	'scimUsers.create': RingCentralScimUserResponse;
	'scimUsers.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'scimUsers.get': RingCentralScimUserResponse;
	'scimUsers.list': RingCentralScimUserSearchResponse;
	'scimUsers.patch': RingCentralScimUserResponse;
	'scimUsers.replace': RingCentralScimUserResponse;
	'scimUsers.search': RingCentralScimUserSearchResponse;
	'sites.assignMembers': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'sites.create': RingCentralSiteInfo;
	'sites.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'sites.get': RingCentralSiteInfo;
	'sites.getIvrSettings': RingCentralSiteIVRSettings;
	'sites.list': RingCentralSitesList;
	'sites.listAdministered': RingCentralBusinessSiteCollectionResource;
	'sites.listMembers': RingCentralSiteMembersList;
	'sites.update': RingCentralSiteInfo;
	'sites.updateAdministered': RingCentralBusinessSiteCollectionResource;
	'sites.updateIvrSettings': RingCentralSiteIVRSettings;
	'sms.send': RingCentralGetSMSMessageInfoResponse;
	'sms.sendMms': RingCentralGetSMSMessageInfoResponse;
	'smsTemplates.create': RingCentralMessageTemplateResponse;
	'smsTemplates.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'smsTemplates.get': RingCentralMessageTemplateResponse;
	'smsTemplates.list': RingCentralMessageTemplatesListResponse;
	'smsTemplates.update': RingCentralMessageTemplateResponse;
	'socialContents.create': RingCentralContentModel;
	'socialContents.get': RingCentralContentModel;
	'socialContents.list': RingCentralContentList;
	'socialIdentities.get': RingCentralIdentityModel;
	'socialIdentities.list': RingCentralIdentitiesList;
	'speakerEnrollments.create': RingCentralEnrollmentStatus;
	'speakerEnrollments.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'speakerEnrollments.get': RingCentralEnrollmentStatus;
	'speakerEnrollments.list': RingCentralListEnrolledSpeakers;
	'speakerEnrollments.update': RingCentralEnrollmentStatus;
	'standardGreetings.get': RingCentralDictionaryGreetingInfo;
	'standardGreetings.list': RingCentralDictionaryGreetingList;
	'subscriptions.create': RingCentralSubscriptionInfo;
	'subscriptions.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'subscriptions.get': RingCentralSubscriptionInfo;
	'subscriptions.list': RingCentralSubscriptionListResource;
	'subscriptions.renew': RingCentralSubscriptionInfo;
	'subscriptions.update': RingCentralSubscriptionInfo;
	'switches.create': RingCentralSwitchInfo;
	'switches.createMany': RingCentralCreateMultipleSwitchesResponse;
	'switches.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'switches.get': RingCentralSwitchInfo;
	'switches.list': RingCentralSwitchesList;
	'switches.update': RingCentralSwitchInfo;
	'switches.updateMany': RingCentralUpdateMultipleSwitchesResponse;
	'switches.validateMany': RingCentralValidateMultipleSwitchesResponse;
	'tasks.complete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.create': RingCentralTMTaskInfo;
	'tasks.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.get': RingCentralTMTaskInfo;
	'tasks.list': RingCentralTMTaskList;
	'tasks.update': RingCentralTMTaskList;
	'teamMessaging.getCompany':
		| RingCentralTMCompanyInfo
		| {
				/** RingCentral accepted the call; it answered with no body. */ success: true;
		  };
	'teamMessaging.getPerson':
		| RingCentralTMPersonInfo
		| {
				/** RingCentral accepted the call; it answered with no body. */ success: true;
		  };
	'teams.addMembers': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'teams.archive': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'teams.create': RingCentralTMTeamInfo;
	'teams.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'teams.get': RingCentralTMTeamInfo;
	'teams.getEveryone': RingCentralEveryoneTeamInfo;
	'teams.join': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'teams.leave': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'teams.list': RingCentralTMTeamList;
	'teams.removeMembers': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'teams.unarchive': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'teams.update': RingCentralTMTeamInfo;
	'teams.updateEveryone': RingCentralEveryoneTeamInfo;
	'userEmergencyLocations.create': RingCentralEmergencyLocationResponseResource;
	'userEmergencyLocations.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'userEmergencyLocations.get': RingCentralCommonEmergencyLocationResource;
	'userEmergencyLocations.list': RingCentralEmergencyLocationsResource;
	'userEmergencyLocations.update': RingCentralEmergencyLocationResponseResource;
	'userGreetings.download': FileOutput;
	'userGreetings.get': RingCentralCustomUserGreetingInfo;
	'userGreetings.upload': RingCentralCustomUserGreetingInfo;
	'userTemplates.get': RingCentralTemplateInfo;
	'userTemplates.list': RingCentralUserTemplates;
	'videoBridges.create': RingCentralBridgeResponse;
	'videoBridges.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'videoBridges.get': RingCentralBridgeResponse;
	'videoBridges.getByPstnPin': RingCentralBridgeResponse;
	'videoBridges.getByWebPin': RingCentralBridgeResponse;
	'videoBridges.getDefault': RingCentralBridgeResponse;
	'videoBridges.update': RingCentralBridgeResponse;
	'videoDelegators.list': RingCentralDelegatorsListResult;
	'videoMeetings.get': RingCentralMeeting;
	'videoMeetings.list': RingCentralMeetingPage;
	'videoRecordings.list': RingCentralCloudRecordingsOutput;
	'videoRecordings.listCompany': RingCentralCloudRecordingsOutput;
	'webinarHistory.getInvitee': RingCentralInviteeModel;
	'webinarHistory.getOwnParticipation': RingCentralParticipantReducedModel;
	'webinarHistory.getSession': RingCentralSessionResource;
	'webinarHistory.getWebinar': RingCentralWebinarResource;
	'webinarHistory.listCompanySessions': RingCentralSessionGlobalListResource;
	'webinarHistory.listInvitees': RingCentralInviteeListResource;
	'webinarHistory.listParticipants': RingCentralParticipantListResource;
	'webinarHistory.listSessions': RingCentralSessionGlobalListResource;
	'webinarInvitees.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'webinarInvitees.get': RingCentralInviteeResource;
	'webinarInvitees.list': RingCentralWcsInviteeListResource;
	'webinarInvitees.update': RingCentralInviteeResource;
	'webinarInvitees.updateMany': RingCentralBulkUpdateInviteesResponse;
	'webinarRecordings.get': RingCentralRecordingItemExtendedModel;
	'webinarRecordings.getCompany': RingCentralRecordingAdminExtendedItemModel;
	'webinarRecordings.getDownloadLink': RingCentralRecordingDownloadModel;
	'webinarRecordings.list': RingCentralRecordingListResource;
	'webinarRecordings.listCompany': RingCentralRecordingAdminListResource;
	'webinarRegistrants.create': RingCentralRegistrantModelResponsePostWithQuestionnaire;
	'webinarRegistrants.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'webinarRegistrants.get': RingCentralRegistrantModelWithQuestionnaire;
	'webinarRegistrants.list': RingCentralRegistrantListResource;
	'webinarRegistration.getSession': RingCentralRegSessionModel;
	'webinarRegistration.updateSession': RingCentralRegSessionModel;
	'webinarSessions.create': RingCentralWcsSessionResource;
	'webinarSessions.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'webinarSessions.get': RingCentralWcsSessionResource;
	'webinarSessions.list': RingCentralWcsSessionGlobalListResource;
	'webinarSessions.listCompany': RingCentralWcsSessionGlobalListResource;
	'webinarSessions.update': RingCentralWcsSessionResource;
	'webinarSubscriptions.create': RingCentralSubscriptionInfo;
	'webinarSubscriptions.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'webinarSubscriptions.get': RingCentralSubscriptionInfo;
	'webinarSubscriptions.list': RingCentralSubscriptionListResource;
	'webinarSubscriptions.renew': RingCentralSubscriptionInfo;
	'webinarSubscriptions.update': RingCentralSubscriptionInfo;
	'webinars.create': RingCentralWcsWebinarResource;
	'webinars.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'webinars.get': RingCentralWcsWebinarResource;
	'webinars.list': RingCentralWebinarListResource;
	'webinars.update': RingCentralWcsWebinarResource;
	'wirelessPoints.create': RingCentralWirelessPointInfo;
	'wirelessPoints.createMany': RingCentralCreateMultipleWirelessPointsResponse;
	'wirelessPoints.delete': {
		/** RingCentral accepted the call; it answered with no body. */
		success: true;
	};
	'wirelessPoints.get': RingCentralWirelessPointInfo;
	'wirelessPoints.list': RingCentralWirelessPointsList;
	'wirelessPoints.update': RingCentralWirelessPointInfo;
	'wirelessPoints.updateMany': RingCentralUpdateMultipleWirelessPointsResponse;
	'wirelessPoints.validateMany': RingCentralValidateMultipleWirelessPointsResponse;
};
