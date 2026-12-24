import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

const identifier = z.union([z.string().min(1), z.number().int()]);
// One path segment: refuse only what could change the route.
const segment = z
	.union([z.string().min(1), z.number().int()])
	.refine(
		(v) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(v)),
		'Use a single ID',
	);
const value = z.union([z.string(), z.number()]);
// Dotdigital can send amounts as numbers or as text.
const numeric = z.union([z.number(), z.string()]);
const text = z.union([z.string(), z.number(), z.boolean()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
const settings = z.record(z.string(), z.unknown());
const since = z
	.string()
	.regex(
		/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/,
		'Use UTC, such as 2026-01-31T00:00:00Z',
	);
const attachments = z.array(FileInputSchema);

const PaginationLinks = z.looseObject({
	self: z
		.looseObject({ marker: text.nullish(), link: text.nullish() })
		.nullish(),
	first: z
		.looseObject({ marker: text.nullish(), link: text.nullish() })
		.nullish(),
	prev: z
		.looseObject({ marker: text.nullish(), link: text.nullish() })
		.nullish(),
	next: z
		.looseObject({ marker: text.nullish(), link: text.nullish() })
		.nullish(),
	last: z
		.looseObject({ marker: text.nullish(), link: text.nullish() })
		.nullish(),
});
const ContactId = value;
const Status = text;
const Identifiers = z.looseObject({
	email: text.nullish(),
	mobileNumber: text.nullish(),
});
const OptInType = text;
const EmailChannelStatus = text;
const SmsChannelStatus = text;
const WhatsAppChannelStatus = text;
const PreferenceFull = z.looseObject({
	id: value.nullish(),
	isOptedIn: flag.nullish(),
	publicName: text.nullish(),
	privateName: text.nullish(),
});
const ConsentRecords = z.array(
	z.looseObject({
		text: text.nullish(),
		dateTimeConsented: text.nullish(),
		url: text.nullish(),
		ipAddress: text.nullish(),
		userAgent: text.nullish(),
		dateTimeCreated: text.nullish(),
	}),
);
const Contact = z.looseObject({
	contactId: ContactId.nullish(),
	status: Status.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	identifiers: Identifiers.nullish(),
	dataFields: z.record(z.string(), z.unknown()).nullish(),
	channelProperties: z
		.looseObject({
			email: z
				.looseObject({
					emailType: text.nullish(),
					optInType: OptInType.nullish(),
					status: EmailChannelStatus.nullish(),
					openTracking: text.nullish(),
				})
				.nullish(),
			sms: z
				.looseObject({
					countryCode: text.nullish(),
					status: SmsChannelStatus.nullish(),
				})
				.nullish(),
			whatsApp: z
				.looseObject({ status: WhatsAppChannelStatus.nullish() })
				.nullish(),
		})
		.nullish(),
	lists: z
		.array(
			z.looseObject({
				id: value.nullish(),
				name: text.nullish(),
				status: text.nullish(),
			}),
		)
		.nullish(),
	preferences: z.array(PreferenceFull).nullish(),
	consentRecords: ConsentRecords.nullish(),
});
const ContactReply = z.looseObject({
	contactId: ContactId,
	status: Status.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	identifiers: Identifiers.nullish(),
	dataFields: z.record(z.string(), z.unknown()).nullish(),
	channelProperties: z
		.looseObject({
			email: z
				.looseObject({
					emailType: text.nullish(),
					optInType: OptInType.nullish(),
					status: EmailChannelStatus.nullish(),
					openTracking: text.nullish(),
				})
				.nullish(),
			sms: z
				.looseObject({
					countryCode: text.nullish(),
					status: SmsChannelStatus.nullish(),
				})
				.nullish(),
			whatsApp: z
				.looseObject({ status: WhatsAppChannelStatus.nullish() })
				.nullish(),
		})
		.nullish(),
	lists: z
		.array(
			z.looseObject({
				id: value.nullish(),
				name: text.nullish(),
				status: text.nullish(),
			}),
		)
		.nullish(),
	preferences: z.array(PreferenceFull).nullish(),
	consentRecords: ConsentRecords.nullish(),
});
const ContactIdentifier = z.union([
	z.looseObject({ contactId: value.nullish() }),
	z.looseObject({ email: text.nullish() }),
	z.looseObject({ mobileNumber: text.nullish() }),
	z.record(z.string(), text),
]);
const ContactReference = z.looseObject({
	contactId: ContactId.nullish(),
	identifiers: Identifiers.nullish(),
});
const CustomIdentifier = z.looseObject({
	name: text.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
});
const CollectionName = text;
const CollectionType = text;
const CollectionSummary = z.looseObject({
	collectionName: CollectionName.nullish(),
	collectionType: CollectionType.nullish(),
	collectionScope: text.nullish(),
	recordCount: numeric.nullish(),
});
const AsyncJobIdReply = z.looseObject({ jobId: value });
const ContactIdentifierInsightDataService = z.looseObject({
	identifier: text.nullish(),
	value: text.nullish(),
});
const CollectionOwner = z.looseObject({
	ownerType: text.nullish(),
	contactIdentity: ContactIdentifierInsightDataService.nullish(),
});
const ErrorResponseInsightDataService = z.looseObject({
	errorCode: text.nullish(),
	description: text.nullish(),
	details: z
		.array(z.looseObject({ item: text.nullish(), description: text.nullish() }))
		.nullish(),
});
const PaginationLinksInsightDataService = z.looseObject({
	self: z
		.looseObject({ marker: text.nullish(), link: text.nullish() })
		.nullish(),
	first: z
		.looseObject({ marker: text.nullish(), link: text.nullish() })
		.nullish(),
	prev: z
		.looseObject({ marker: text.nullish(), link: text.nullish() })
		.nullish(),
	next: z
		.looseObject({ marker: text.nullish(), link: text.nullish() })
		.nullish(),
	last: z
		.looseObject({ marker: text.nullish(), link: text.nullish() })
		.nullish(),
});
const ContactIdInsightDataService = value;
const ReturnedInsightRecord = z.looseObject({
	key: text.nullish(),
	json: z.record(z.string(), z.unknown()).nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	ownerContactId: ContactIdInsightDataService.nullish(),
});
const ReturnedInsightRecordReply = z.looseObject({
	key: text,
	json: z.record(z.string(), z.unknown()).nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	ownerContactId: ContactIdInsightDataService.nullish(),
});
const Event = z.looseObject({
	id: value.nullish(),
	accountId: value.nullish(),
	processedDate: text.nullish(),
	type: text.nullish(),
	eventDate: text.nullish(),
	data: z.record(z.string(), z.unknown()).nullish(),
});
const Inline_response_200EventsReply = z.looseObject({
	checkPoint: text.nullish(),
	events: z.array(Event),
});
const Inline_response_200Events = z.looseObject({
	checkPoint: text.nullish(),
	events: z.array(Event).nullish(),
});
const PaginationLinksPrevNext_self = z.looseObject({
	marker: text.nullish(),
	link: text.nullish(),
});
const PaginationLinksPrevNext_prev = z.looseObject({
	marker: text.nullish(),
	link: text.nullish(),
});
const PaginationLinksPrevNext_next = z.looseObject({
	marker: text.nullish(),
	link: text.nullish(),
});
const PaginationLinksPrevNext = z.looseObject({
	self: PaginationLinksPrevNext_self.nullish(),
	prev: PaginationLinksPrevNext_prev.nullish(),
	next: PaginationLinksPrevNext_next.nullish(),
});
const SubscriptionStatus = text;
const Filter = z.looseObject({
	field: text.nullish(),
	matchPattern: text.nullish(),
	caseSensitive: flag.nullish(),
});
const EventType = z.looseObject({
	eventType: text.nullish(),
	filters: z.array(Filter).nullish(),
});
const Subscription = z.looseObject({
	id: value.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	name: text.nullish(),
	status: SubscriptionStatus.nullish(),
	subscribedEventTypes: z.array(EventType).nullish(),
	alertsConfiguration: z
		.union([
			z.looseObject({ alertChannels: text.nullish() }),
			z.looseObject({ alertChannels: text.nullish(), email: text.nullish() }),
		])
		.nullish(),
});
const Inline_response_200_1Reply = z.looseObject({
	_links: PaginationLinksPrevNext.nullish(),
	_items: z.array(Subscription),
});
const SubscriptionReply = z.looseObject({
	id: value,
	created: text.nullish(),
	updated: text.nullish(),
	name: text.nullish(),
	status: SubscriptionStatus.nullish(),
	subscribedEventTypes: z.array(EventType).nullish(),
	alertsConfiguration: z
		.union([
			z.looseObject({ alertChannels: text.nullish() }),
			z.looseObject({ alertChannels: text.nullish(), email: text.nullish() }),
		])
		.nullish(),
});
const FirehoseReply = z.looseObject({
	id: value,
	status: text.nullish(),
	events: z
		.array(
			z.union([
				z.looseObject({ eventType: text.nullish() }),
				z.looseObject({
					eventType: text.nullish(),
					filters: z.array(text).nullish(),
				}),
			]),
		)
		.nullish(),
	frequency: text.nullish(),
	target: z
		.union([
			z.looseObject({
				platform: text.nullish(),
				configuration: z
					.looseObject({
						bucketName: text.nullish(),
						regionEndpoint: text.nullish(),
						folderPath: text.nullish(),
						addAccountIdToPath: flag.nullish(),
					})
					.nullish(),
			}),
			z.looseObject({
				platform: text.nullish(),
				configuration: z
					.looseObject({
						folderPath: text.nullish(),
						accountName: text.nullish(),
						containerName: text.nullish(),
						addAccountIdToPath: flag.nullish(),
					})
					.nullish(),
			}),
			z.looseObject({
				platform: text.nullish(),
				configuration: z
					.looseObject({
						folderPath: text.nullish(),
						port: numeric.nullish(),
						host: text.nullish(),
						addAccountIdToPath: flag.nullish(),
					})
					.nullish(),
			}),
			z.looseObject({
				platform: text.nullish(),
				configuration: z
					.looseObject({
						folderPath: text.nullish(),
						bucketName: text.nullish(),
						addAccountIdToPath: flag.nullish(),
					})
					.nullish(),
			}),
		])
		.nullish(),
	alertsConfiguration: z
		.union([
			z.looseObject({ alertChannels: text.nullish() }),
			z.looseObject({ alertChannels: text.nullish(), email: text.nullish() }),
		])
		.nullish(),
});
const PaginationLinksSmsServices = z.looseObject({
	self: z
		.looseObject({ marker: text.nullish(), link: text.nullish() })
		.nullish(),
	first: z
		.looseObject({ marker: text.nullish(), link: text.nullish() })
		.nullish(),
	prev: z
		.looseObject({ marker: text.nullish(), link: text.nullish() })
		.nullish(),
	next: z
		.looseObject({ marker: text.nullish(), link: text.nullish() })
		.nullish(),
	last: z
		.looseObject({ marker: text.nullish(), link: text.nullish() })
		.nullish(),
});
const SmsCampaignType = text;
const SmsMessageType = text;
const SmsCampaignMetricsDto = z.looseObject({
	campaignId: value.nullish(),
	campaignName: text.nullish(),
	campaignType: SmsCampaignType.nullish(),
	messageType: SmsMessageType.nullish(),
	dateSent: text.nullish(),
	sent: numeric.nullish(),
	delivered: numeric.nullish(),
	percentageDelivered: numeric.nullish(),
	clicks: numeric.nullish(),
	uniqueClicks: numeric.nullish(),
	percentageUniqueClicks: numeric.nullish(),
	replies: numeric.nullish(),
	percentageReplies: numeric.nullish(),
	unsubscribes: numeric.nullish(),
	percentageUnsubscribes: numeric.nullish(),
	hardBounces: numeric.nullish(),
	percentageHardBounces: numeric.nullish(),
	softBounces: numeric.nullish(),
	percentageSoftBounces: numeric.nullish(),
	totalBounced: numeric.nullish(),
	percentageBounces: numeric.nullish(),
	sendStatusFails: numeric.nullish(),
	revenue: numeric.nullish(),
	directOrders: numeric.nullish(),
	assistedOrders: numeric.nullish(),
	assistedRevenue: numeric.nullish(),
	conversionRate: numeric.nullish(),
});
const SmsCampaignMetricsGetDtoReply = z.looseObject({
	_links: PaginationLinksSmsServices.nullish(),
	_items: z.array(SmsCampaignMetricsDto),
});
const Inline_response_201_summary = z.looseObject({
	sent: numeric.nullish(),
	uncontactable: numeric.nullish(),
	failed: numeric.nullish(),
});
const Inline_response_201_failures = z.looseObject({
	failureCode: text.nullish(),
	description: text.nullish(),
});
const Inline_response_201_results = z.looseObject({
	index: numeric.nullish(),
	status: text.nullish(),
	failures: z.array(Inline_response_201_failures).nullish(),
});
const Inline_response_201 = z.looseObject({
	summary: Inline_response_201_summary.nullish(),
	results: z.array(Inline_response_201_results).nullish(),
});
const To = z.looseObject({
	phoneNumber: text.nullish(),
	email: text.nullish(),
	profileId: value.nullish(),
	fbMessengerId: value.nullish(),
});
const CustomBody = z.looseObject({
	appMessaging: z.record(z.string(), z.unknown()).nullish(),
	sms: z.record(z.string(), z.unknown()).nullish(),
	mms: z.record(z.string(), z.unknown()).nullish(),
	fbMessenger: z.record(z.string(), z.unknown()).nullish(),
	nativePush: z.record(z.string(), z.unknown()).nullish(),
	whatsApp: z.record(z.string(), z.unknown()).nullish(),
	rcs: z.record(z.string(), z.unknown()).nullish(),
});
const Message_overrides_appMessaging = z.looseObject({
	conversation: z.record(z.string(), z.unknown()).nullish(),
});
const Message_overrides = z.looseObject({
	appMessaging: Message_overrides_appMessaging.nullish(),
});
const ChannelOptions_appMessaging_from = z.looseObject({
	profileId: value.nullish(),
	name: text.nullish(),
	avatarUrl: text.nullish(),
});
const ChannelOptions_appMessaging = z.looseObject({
	from: ChannelOptions_appMessaging_from.nullish(),
});
const ChannelOptions_sms_unicodeConversion_customReplacements = z.looseObject({
	from: text.nullish(),
	to: text.nullish(),
});
const ChannelOptions_sms_unicodeConversion = z.looseObject({
	convertUnicodeToGsm: flag.nullish(),
	customReplacements: z
		.array(ChannelOptions_sms_unicodeConversion_customReplacements)
		.nullish(),
});
const ChannelOptions_sms = z.looseObject({
	from: text.nullish(),
	allowUnicode: flag.nullish(),
	unicodeConversion: ChannelOptions_sms_unicodeConversion.nullish(),
});
const ChannelOptions_mms = z.looseObject({
	from: text.nullish(),
	allowUnicode: flag.nullish(),
	unicodeConversion: ChannelOptions_sms_unicodeConversion.nullish(),
});
const ChannelOptions_fbMessenger = z.looseObject({
	messageTag: text.nullish(),
	messagingType: text.nullish(),
});
const ChannelOptions_whatsApp = z.looseObject({
	phoneNumber: text.nullish(),
	enableUrlPreview: flag.nullish(),
});
const ChannelOptions_rcs = z.looseObject({ agentId: value.nullish() });
const ChannelOptions_nativePush_data = z.looseObject({
	fcm: z.record(z.string(), z.unknown()).nullish(),
	apns: z.record(z.string(), z.unknown()).nullish(),
	isSilent: flag.nullish(),
});
const ChannelOptions_nativePush_deepLink_fcm = z.looseObject({
	url: text.nullish(),
});
const ChannelOptions_nativePush_deepLink = z.looseObject({
	trackingLink: text.nullish(),
	fcm: ChannelOptions_nativePush_deepLink_fcm.nullish(),
	apns: ChannelOptions_nativePush_deepLink_fcm.nullish(),
});
const ChannelOptions_nativePush = z.looseObject({
	data: ChannelOptions_nativePush_data.nullish(),
	deepLink: ChannelOptions_nativePush_deepLink.nullish(),
});
const ChannelOptions = z.looseObject({
	appMessaging: ChannelOptions_appMessaging.nullish(),
	sms: ChannelOptions_sms.nullish(),
	mms: ChannelOptions_mms.nullish(),
	fbMessenger: ChannelOptions_fbMessenger.nullish(),
	whatsApp: ChannelOptions_whatsApp.nullish(),
	rcs: ChannelOptions_rcs.nullish(),
	nativePush: ChannelOptions_nativePush.nullish(),
});
const MessagePartOmnichannelApi = z.looseObject({
	channels: z.array(text).nullish(),
	name: text.nullish(),
	type: text.nullish(),
	url: text.nullish(),
	data: z.union([text, z.record(z.string(), z.unknown())]).nullish(),
	size: numeric.nullish(),
});
const MessageReply = z.looseObject({
	messageId: value,
	sentOn: text.nullish(),
	status: text.nullish(),
	statusDetails: z.record(z.string(), z.unknown()).nullish(),
	_createdOn: text.nullish(),
	_createdBy: text.nullish(),
	_updatedOn: text.nullish(),
	_updatedBy: text.nullish(),
	metadata: z.record(z.string(), z.unknown()).nullish(),
	to: To.nullish(),
	title: text.nullish(),
	body: text.nullish(),
	customBody: CustomBody.nullish(),
	overrides: Message_overrides.nullish(),
	channelOptions: ChannelOptions.nullish(),
	conversationId: value.nullish(),
	expiresOn: text.nullish(),
	rules: z.array(text).nullish(),
	messageParts: z.array(MessagePartOmnichannelApi).nullish(),
});
const Inline_response_202 = z.looseObject({
	index: numeric.nullish(),
	messageId: value.nullish(),
});
const MessagePart = z.record(z.string(), z.unknown());
const TemplateFull = z.looseObject({
	id: value.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	messageParts: z.array(MessagePart).nullish(),
	_createdOn: text.nullish(),
	_createdBy: text.nullish(),
	_updatedOn: text.nullish(),
	_updatedBy: text.nullish(),
});
const TemplateFullReply = z.looseObject({
	id: value,
	name: text.nullish(),
	description: text.nullish(),
	messageParts: z.array(MessagePart).nullish(),
	_createdOn: text.nullish(),
	_createdBy: text.nullish(),
	_updatedOn: text.nullish(),
	_updatedBy: text.nullish(),
});
const ProfileFull = z.looseObject({
	id: value.nullish(),
	_createdOn: text.nullish(),
	_systemProfile: flag.nullish(),
	_createdBy: text.nullish(),
	_updatedOn: text.nullish(),
	_updatedBy: text.nullish(),
	_lastActivityOn: text.nullish(),
});
const ProfileFullReply = z.looseObject({
	id: value,
	_createdOn: text.nullish(),
	_systemProfile: flag.nullish(),
	_createdBy: text.nullish(),
	_updatedOn: text.nullish(),
	_updatedBy: text.nullish(),
	_lastActivityOn: text.nullish(),
});
const MessageHistoryEntry_message = z.looseObject({
	title: text.nullish(),
	body: text.nullish(),
	channelData: z.record(z.string(), z.unknown()).nullish(),
});
const MessageHistoryEntry = z.looseObject({
	messageId: value.nullish(),
	submittedOn: text.nullish(),
	profileId: value.nullish(),
	channelId: value.nullish(),
	direction: text.nullish(),
	status: text.nullish(),
	message: MessageHistoryEntry_message.nullish(),
});
const PushCapabilitiesSummary_inner = z.looseObject({
	id: value.nullish(),
	pushDevicesCount: numeric.nullish(),
	fcm: z.array(text).nullish(),
	apns: z.array(text).nullish(),
});
const PushCapabilitiesSummary = z.array(PushCapabilitiesSummary_inner);
const SessionPushConfigApns = z.looseObject({
	bundleId: value.nullish(),
	environment: text.nullish(),
	token: text.nullish(),
});
const SessionPushConfigFcm = z.looseObject({
	package: text.nullish(),
	registrationId: value.nullish(),
});
const SessionPushConfig = z.looseObject({
	apns: SessionPushConfigApns.nullish(),
	fcm: SessionPushConfigFcm.nullish(),
});
const SessionFullReply = z.looseObject({
	id: value,
	profileId: value.nullish(),
	deviceId: value.nullish(),
	platform: text.nullish(),
	platformVersion: text.nullish(),
	sdkType: text.nullish(),
	sdkVersion: text.nullish(),
	sourceIp: text.nullish(),
	isActive: flag.nullish(),
	startedOn: text.nullish(),
	expiresOn: text.nullish(),
	push: SessionPushConfig.nullish(),
});
const Participant = z.looseObject({
	id: value.nullish(),
	role: text.nullish(),
});
const ChatContext = z.looseObject({ conversationId: value.nullish() });
const Chat = z.looseObject({
	id: value.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	teamId: value.nullish(),
	originalTeamId: value.nullish(),
	channelId: value.nullish(),
	status: text.nullish(),
	participants: z.array(Participant).nullish(),
	context: ChatContext.nullish(),
	_createdOn: text.nullish(),
	_createdBy: text.nullish(),
	_updatedOn: text.nullish(),
	_updatedBy: text.nullish(),
});
const ChatReply = z.looseObject({
	id: value,
	name: text.nullish(),
	description: text.nullish(),
	teamId: value.nullish(),
	originalTeamId: value.nullish(),
	channelId: value.nullish(),
	status: text.nullish(),
	participants: z.array(Participant).nullish(),
	context: ChatContext.nullish(),
	_createdOn: text.nullish(),
	_createdBy: text.nullish(),
	_updatedOn: text.nullish(),
	_updatedBy: text.nullish(),
});
const MessageContextFrom = z.looseObject({
	id: value.nullish(),
	name: text.nullish(),
});
const MessageContext = z.looseObject({
	from: MessageContextFrom.nullish(),
	chatId: value.nullish(),
	sentBy: text.nullish(),
	sentOn: text.nullish(),
	direction: text.nullish(),
});
const MessageComplete = z.looseObject({
	id: value.nullish(),
	sentEventId: value.nullish(),
	metadata: z.record(z.string(), z.unknown()).nullish(),
	context: MessageContext.nullish(),
	parts: z.array(MessagePart).nullish(),
	statusUpdates: z.record(z.string(), z.unknown()).nullish(),
});
const MessageEvent = z.looseObject({
	id: value.nullish(),
	data: z.record(z.string(), z.unknown()).nullish(),
});
const MessageResultReply = z.looseObject({
	earliestEventId: value.nullish(),
	latestEventId: value.nullish(),
	messages: z.array(MessageComplete),
	orphanedEvents: z.array(MessageEvent).nullish(),
});
const MessagePostResultReply = z.looseObject({
	id: value,
	eventId: value.nullish(),
});
const AppMessagingConfig = z.looseObject({
	welcomeMessage: z
		.looseObject({ timeout: numeric.nullish(), text: text.nullish() })
		.nullish(),
	replyAs: text.nullish(),
});
const WorkingHoursSingle = z.looseObject({
	days: text.nullish(),
	from: text.nullish(),
	to: text.nullish(),
});
const Settings = z.looseObject({
	closeMessage: text.nullish(),
	avatarUrl: text.nullish(),
	outOfHoursFormTemplateId: value.nullish(),
	outOfHoursMessage: text.nullish(),
	workingHours: z.array(WorkingHoursSingle).nullish(),
	outOfHoursMessageEnabled: flag.nullish(),
});
const ConfigSingle = z.looseObject({
	teamId: value.nullish(),
	channels: z
		.looseObject({ appMessagingConfig: AppMessagingConfig.nullish() })
		.nullish(),
	settings: Settings.nullish(),
});
const ConfigFullReply = z.looseObject({
	teams: z.array(ConfigSingle),
	_createdOn: text.nullish(),
	_createdBy: text.nullish(),
	_updatedOn: text.nullish(),
	_updatedBy: text.nullish(),
});
const TeamMembersReply = z.looseObject({
	_createdOn: text.nullish(),
	_createdBy: text.nullish(),
	_updatedOn: text.nullish(),
	_updatedBy: text.nullish(),
	id: value,
	members: z.array(z.looseObject({ username: text.nullish() })).nullish(),
	name: text.nullish(),
});
const ProfilePresence = z.looseObject({
	profileId: value.nullish(),
	status: text.nullish(),
	isAway: flag.nullish(),
	isConnected: flag.nullish(),
	lastUpdatedOn: text.nullish(),
});
const Presence = z.array(ProfilePresence);
const AppMsgProfilePresence = z.looseObject({
	profileId: value.nullish(),
	status: text.nullish(),
	lastUpdatedOn: text.nullish(),
	createdOn: text.nullish(),
});
const AppMsgPresence = z.array(AppMsgProfilePresence);
const Privileges = z.looseObject({
	canSend: flag.nullish(),
	canAddParticipants: flag.nullish(),
	canRemoveParticipants: flag.nullish(),
});
const Roles = z.looseObject({
	owner: Privileges.nullish(),
	participant: Privileges.nullish(),
});
const ConversationQueryResult = z.looseObject({
	id: value.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	roles: Roles.nullish(),
	isPublic: flag.nullish(),
	participantCount: numeric.nullish(),
	latestSentEventId: value.nullish(),
	messageScope: text.nullish(),
	_createdOn: text.nullish(),
	_createdBy: text.nullish(),
	_updatedOn: text.nullish(),
	_updatedBy: text.nullish(),
});
const ConversationReply = z.looseObject({
	id: value,
	name: text.nullish(),
	description: text.nullish(),
	roles: Roles.nullish(),
	isPublic: flag.nullish(),
	messageScope: text.nullish(),
	_createdOn: text.nullish(),
	_createdBy: text.nullish(),
	_updatedOn: text.nullish(),
	_updatedBy: text.nullish(),
});
const ParticipantConversationApi = z.looseObject({
	id: value.nullish(),
	role: text.nullish(),
});
const MessageContextFromConversationMessageApi = z.looseObject({
	id: value.nullish(),
	name: text.nullish(),
	avatarUrl: text.nullish(),
});
const MessageContextConversationMessageApi = z.looseObject({
	from: MessageContextFromConversationMessageApi.nullish(),
	conversationId: value.nullish(),
	sentBy: text.nullish(),
	sentOn: text.nullish(),
	scope: text.nullish(),
	direction: text.nullish(),
});
const MessagePartConversationMessageApi = z.looseObject({
	name: text.nullish(),
	type: text.nullish(),
	url: text.nullish(),
	data: text.nullish(),
	size: numeric.nullish(),
});
const MessageCompleteConversationMessageApi = z.looseObject({
	id: value.nullish(),
	sentEventId: value.nullish(),
	metadata: z.record(z.string(), z.unknown()).nullish(),
	context: MessageContextConversationMessageApi.nullish(),
	parts: z.array(MessagePartConversationMessageApi).nullish(),
	statusUpdates: z.record(z.string(), z.unknown()).nullish(),
});
const MessageEventConversationMessageApi = z.looseObject({
	id: value.nullish(),
	data: z.record(z.string(), z.unknown()).nullish(),
});
const MessageResultConversationMessageApiReply = z.looseObject({
	earliestEventId: value.nullish(),
	latestEventId: value.nullish(),
	messages: z.array(MessageCompleteConversationMessageApi),
	orphanedEvents: z.array(MessageEventConversationMessageApi).nullish(),
});
const MessagePostResultConversationMessageApiReply = z.looseObject({
	id: value,
	eventId: value.nullish(),
});
const MessagePartMessageRulesApi = z.looseObject({
	name: text.nullish(),
	type: text.nullish(),
	url: text.nullish(),
	data: text.nullish(),
	size: numeric.nullish(),
});
const ProfileChange = z.looseObject({
	propertyName: text.nullish(),
	propertyValue: text.nullish(),
});
const InboundRuleConfiguration_actionData = z.looseObject({
	chatTeamId: value.nullish(),
	messageParts: z.array(MessagePartMessageRulesApi).nullish(),
	profileUpdate: z.array(ProfileChange).nullish(),
});
const InboundRuleConfiguration = z.looseObject({
	id: value.nullish(),
	channel: text.nullish(),
	inbound: text.nullish(),
	keyword: text.nullish(),
	action: text.nullish(),
	actionData: InboundRuleConfiguration_actionData.nullish(),
});
const InboundRuleConfigurationReply = z.looseObject({
	id: value,
	channel: text.nullish(),
	inbound: text.nullish(),
	keyword: text.nullish(),
	action: text.nullish(),
	actionData: InboundRuleConfiguration_actionData.nullish(),
});
const UploadedFileReply = z.looseObject({
	id: value,
	url: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	folder: text.nullish(),
	size: numeric.nullish(),
	_createdOn: text.nullish(),
	_createdBy: text.nullish(),
	_updatedOn: text.nullish(),
	_updatedBy: text.nullish(),
});
const WabaId = value;
const WhatsAppCloudConfiguration = z.looseObject({
	expiresOn: text.nullish(),
	messagingLimitTier: text.nullish(),
	phoneNumberId: value.nullish(),
	phoneNumber: text.nullish(),
	phoneNumberName: text.nullish(),
	phoneNumberNameStatus: text.nullish(),
	phoneNumberStatus: text.nullish(),
	phoneNumberQuality: text.nullish(),
	wabaId: WabaId.nullish(),
	wabaReviewStatus: text.nullish(),
	systemUserWabaAssignmentStatus: text.nullish(),
	creditLineSharedStatus: text.nullish(),
	webhookSubscriptionStatus: text.nullish(),
	phoneNumberRegistrationStatus: text.nullish(),
	configurationStatus: text.nullish(),
	createdOn: text.nullish(),
});
const WhatsAppCloudConfigurationReply = z.looseObject({
	expiresOn: text.nullish(),
	messagingLimitTier: text.nullish(),
	phoneNumberId: value.nullish(),
	phoneNumber: text,
	phoneNumberName: text.nullish(),
	phoneNumberNameStatus: text.nullish(),
	phoneNumberStatus: text.nullish(),
	phoneNumberQuality: text.nullish(),
	wabaId: WabaId.nullish(),
	wabaReviewStatus: text.nullish(),
	systemUserWabaAssignmentStatus: text.nullish(),
	creditLineSharedStatus: text.nullish(),
	webhookSubscriptionStatus: text.nullish(),
	phoneNumberRegistrationStatus: text.nullish(),
	configurationStatus: text.nullish(),
	createdOn: text.nullish(),
});
const WhatsAppComponent = z.looseObject({
	type: text.nullish(),
	text: text.nullish(),
	format: text.nullish(),
	parameters: z
		.array(
			z.union([
				z.looseObject({
					type: text.nullish(),
					location: z
						.looseObject({
							latitude: text.nullish(),
							longitude: text.nullish(),
							name: text.nullish(),
							address: text.nullish(),
						})
						.nullish(),
				}),
				z.record(z.string(), z.unknown()),
			]),
		)
		.nullish(),
	example: z
		.union([
			z.looseObject({
				body_text_named_params: z
					.array(
						z.looseObject({
							param_name: text.nullish(),
							example: text.nullish(),
						}),
					)
					.nullish(),
			}),
			z.looseObject({ body_text: z.array(text).nullish() }),
		])
		.nullish(),
	buttons: z
		.array(
			z.union([
				z.record(z.string(), z.unknown()),
				z.looseObject({
					type: text.nullish(),
					otp_type: text.nullish(),
					supported_apps: z
						.array(
							z.looseObject({
								package_name: text.nullish(),
								signature_hash: text.nullish(),
							}),
						)
						.nullish(),
				}),
				z.looseObject({
					type: text.nullish(),
					example: z.union([z.array(text), text]).nullish(),
				}),
				z.looseObject({
					type: text.nullish(),
					text: text.nullish(),
					phone_number: text.nullish(),
				}),
				z.looseObject({ type: text.nullish(), text: text.nullish() }),
				z.looseObject({
					type: text.nullish(),
					text: text.nullish(),
					url: text.nullish(),
					example: z.union([z.array(text), text]).nullish(),
				}),
			]),
		)
		.nullish(),
});
const WhatsAppTemplate = z.looseObject({
	name: text.nullish(),
	parameter_format: text.nullish(),
	components: z
		.array(
			z.union([
				WhatsAppComponent,
				z.looseObject({
					type: text.nullish(),
					cards: z
						.array(z.looseObject({ components: WhatsAppComponent.nullish() }))
						.nullish(),
				}),
				z.record(z.string(), z.unknown()),
			]),
		)
		.nullish(),
	language: text.nullish(),
	status: text.nullish(),
	category: text.nullish(),
	sub_category: text.nullish(),
	id: value.nullish(),
});
const Inline_response_200_paging_cursors = z.looseObject({
	before: text.nullish(),
	after: text.nullish(),
});
const Inline_response_200_paging = z.looseObject({
	cursors: Inline_response_200_paging_cursors.nullish(),
});
const Inline_response_200Reply = z.looseObject({
	data: z.array(WhatsAppTemplate),
	paging: Inline_response_200_paging.nullish(),
});
const WhatsAppTemplateReply = z.looseObject({
	name: text.nullish(),
	parameter_format: text.nullish(),
	components: z
		.array(
			z.union([
				WhatsAppComponent,
				z.looseObject({
					type: text.nullish(),
					cards: z
						.array(z.looseObject({ components: WhatsAppComponent.nullish() }))
						.nullish(),
				}),
				z.record(z.string(), z.unknown()),
			]),
		)
		.nullish(),
	language: text.nullish(),
	status: text.nullish(),
	category: text.nullish(),
	sub_category: text.nullish(),
	id: value,
});
const SingleValidation_networkDetails_roaming = z.looseObject({
	networkName: text.nullish(),
	countryCode: text.nullish(),
	countryIdd: text.nullish(),
	countryName: text.nullish(),
});
const SingleValidation_networkDetails = z.looseObject({
	isPorted: flag.nullish(),
	portedFromNetworkName: text.nullish(),
	networkName: text.nullish(),
	networkPrefix: text.nullish(),
	mccmnc: text.nullish(),
	roaming: SingleValidation_networkDetails_roaming.nullish(),
});
const SingleValidationReply = z.looseObject({
	phoneNumber: text,
	status: text.nullish(),
	countryIdd: text.nullish(),
	networkDetails: SingleValidation_networkDetails.nullish(),
});
const JobDetails = z.looseObject({
	jobId: value.nullish(),
	userId: value.nullish(),
	filename: text.nullish(),
	countryIsoCode: text.nullish(),
	phoneNumberCount: numeric.nullish(),
	invalidCount: numeric.nullish(),
	liveInfoCount: numeric.nullish(),
	chargeableLiveInfoCount: numeric.nullish(),
	status: text.nullish(),
	percentComplete: numeric.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	minRetention: text.nullish(),
	filePath: text.nullish(),
	numberColumnName: text.nullish(),
	csvDelimiter: text.nullish(),
	hasHeader: flag.nullish(),
	statusFlag: text.nullish(),
	apiSpaceId: value.nullish(),
});
const JobDetailsReply = z.looseObject({
	jobId: value,
	userId: value.nullish(),
	filename: text.nullish(),
	countryIsoCode: text.nullish(),
	phoneNumberCount: numeric.nullish(),
	invalidCount: numeric.nullish(),
	liveInfoCount: numeric.nullish(),
	chargeableLiveInfoCount: numeric.nullish(),
	status: text.nullish(),
	percentComplete: numeric.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	minRetention: text.nullish(),
	filePath: text.nullish(),
	numberColumnName: text.nullish(),
	csvDelimiter: text.nullish(),
	hasHeader: flag.nullish(),
	statusFlag: text.nullish(),
	apiSpaceId: value.nullish(),
});
const ChatAnalytics = z.looseObject({
	date: text.nullish(),
	dateUtc: text.nullish(),
	teamId: value.nullish(),
	agentId: value.nullish(),
	inbounds: numeric.nullish(),
	outbounds: numeric.nullish(),
	responses: numeric.nullish(),
	timeToRespondSeconds: numeric.nullish(),
	initialResponses: numeric.nullish(),
	timeToInitialResponseSeconds: numeric.nullish(),
	closed: numeric.nullish(),
	timeToCloseSeconds: numeric.nullish(),
	transitionsToNew: numeric.nullish(),
	transitionsToReplied: numeric.nullish(),
});
const LiveChatAnalytics = z.looseObject({
	teamId: value.nullish(),
	new: numeric.nullish(),
	replied: numeric.nullish(),
	closed: numeric.nullish(),
});
const ConversationMessageAnalytics = z.looseObject({
	date: text.nullish(),
	dateUtc: text.nullish(),
	sent: numeric.nullish(),
	delivered: numeric.nullish(),
	read: numeric.nullish(),
});
const MessageAnalytics_queued = z.record(z.string(), numeric);
const MessageAnalytics_queuedSegments = z.record(z.string(), numeric);
const MessageAnalytics_success = z.record(z.string(), numeric);
const MessageAnalytics_successSegements = z.record(z.string(), numeric);
const MessageAnalytics_delivered = z.record(z.string(), numeric);
const MessageAnalytics_deliveredSegements = z.record(z.string(), numeric);
const MessageAnalytics_read = z.record(z.string(), numeric);
const MessageAnalytics_readSegements = z.record(z.string(), numeric);
const MessageAnalytics_undeliverable = z.record(z.string(), numeric);
const MessageAnalytics_undeliverableSegements = z.record(z.string(), numeric);
const MessageAnalytics_expired = z.record(z.string(), numeric);
const MessageAnalytics_expiredSegements = z.record(z.string(), numeric);
const MessageAnalytics_inbound = z.record(z.string(), numeric);
const MessageAnalytics = z.looseObject({
	date: text.nullish(),
	dateUtc: text.nullish(),
	attempted: numeric.nullish(),
	queued: MessageAnalytics_queued.nullish(),
	queuedSegments: MessageAnalytics_queuedSegments.nullish(),
	success: MessageAnalytics_success.nullish(),
	successSegements: MessageAnalytics_successSegements.nullish(),
	delivered: MessageAnalytics_delivered.nullish(),
	deliveredSegements: MessageAnalytics_deliveredSegements.nullish(),
	read: MessageAnalytics_read.nullish(),
	readSegements: MessageAnalytics_readSegements.nullish(),
	undeliverable: MessageAnalytics_undeliverable.nullish(),
	undeliverableSegements: MessageAnalytics_undeliverableSegements.nullish(),
	expired: MessageAnalytics_expired.nullish(),
	expiredSegements: MessageAnalytics_expiredSegements.nullish(),
	failed: numeric.nullish(),
	inbound: MessageAnalytics_inbound.nullish(),
});
const DeliveryTimeMetric = z.looseObject({
	count: numeric.nullish(),
	value: numeric.nullish(),
});
const TimeToDeliveredMetrics = z.record(z.string(), DeliveryTimeMetric);
const ChannelProfiling = z.looseObject({
	timeToDelivered: TimeToDeliveredMetrics.nullish(),
});
const ApiProfilingAnalytics = z.looseObject({
	date: text.nullish(),
	dateUtc: text.nullish(),
	appMessaging: ChannelProfiling.nullish(),
	whatsApp: ChannelProfiling.nullish(),
	sms: ChannelProfiling.nullish(),
});
const SessionAnalytics_started = z.record(z.string(), text);
const SessionAnalytics = z.looseObject({
	date: text.nullish(),
	dateUtc: text.nullish(),
	started: SessionAnalytics_started.nullish(),
	ended: numeric.nullish(),
});
const SmsInboundAnalytics = z.looseObject({
	date: text.nullish(),
	received: numeric.nullish(),
});
const SmsOutboundAnalytics = z.looseObject({
	date: text.nullish(),
	submitted: numeric.nullish(),
	delivered: numeric.nullish(),
	filtered: numeric.nullish(),
	undeliverable: numeric.nullish(),
});
const SmsTrackingAnalytics = z.looseObject({
	date: text.nullish(),
	sent: numeric.nullish(),
	clicks: numeric.nullish(),
	uniqueClicks: numeric.nullish(),
});
const SmsVerifyAnalytics = z.looseObject({
	date: text.nullish(),
	notVerifed: numeric.nullish(),
	verified: numeric.nullish(),
	expired: numeric.nullish(),
	locked: numeric.nullish(),
});
const WhatsAppConversationAnalytics = z.looseObject({
	start: numeric.nullish(),
	end: numeric.nullish(),
	conversation: numeric.nullish(),
	conversationDirection: text.nullish(),
	conversationCategory: text.nullish(),
	conversationTypes: text.nullish(),
	country: text.nullish(),
	phone: text.nullish(),
	cost: numeric.nullish(),
});
const WhatsAppDailyMessagingUsage = z.looseObject({
	usageInTheLast24Hours: numeric.nullish(),
	messagingLimitTier: text.nullish(),
});
const WebhookRecord = z.looseObject({
	id: value.nullish(),
	_createdOn: text.nullish(),
	_createdBy: text.nullish(),
	_updatedOn: text.nullish(),
	_updatedBy: text.nullish(),
	name: text.nullish(),
	url: text.nullish(),
	subscriptions: z
		.array(
			z.looseObject({
				type: text.nullish(),
				filters: z
					.array(z.looseObject({ name: text.nullish(), value: text.nullish() }))
					.nullish(),
			}),
		)
		.nullish(),
	batch: flag.nullish(),
	maxBatchSize: numeric.nullish(),
	batchTimeout: numeric.nullish(),
});
const WebhookReply = z.looseObject({
	id: value,
	_createdOn: text.nullish(),
	_createdBy: text.nullish(),
	_updatedOn: text.nullish(),
	_updatedBy: text.nullish(),
	name: text.nullish(),
	url: text.nullish(),
	subscriptions: z
		.array(
			z.looseObject({
				type: text.nullish(),
				filters: z
					.array(z.looseObject({ name: text.nullish(), value: text.nullish() }))
					.nullish(),
			}),
		)
		.nullish(),
	batch: flag.nullish(),
	maxBatchSize: numeric.nullish(),
	batchTimeout: numeric.nullish(),
});
const AvailableEventsFilters = z.looseObject({
	name: text.nullish(),
	path: text.nullish(),
	required: flag.nullish(),
	description: text.nullish(),
});
const AvailbleEvents_inner = z.looseObject({
	type: text.nullish(),
	description: text.nullish(),
	filters: z.array(AvailableEventsFilters).nullish(),
});
const AvailbleEvents = z.array(AvailbleEvents_inner);
const Inline_response_200WebhookApi = z.looseObject({
	name: text.nullish(),
	description: text.nullish(),
	events: z.array(text).nullish(),
});

export const dotdigitalEndpointInputSchemas = {
	'account.get': z.strictObject({}),
	'account.getServerTime': z.strictObject({}),
	'account.emptyRecycleBin': z.strictObject({}),
	'contacts.list': z
		.strictObject({
			dataFields: z
				.array(z.string())
				.describe(
					'Data fields to return, such as FIRSTNAME, or [[ALL]] for every one',
				)
				.optional(),
			include: z
				.array(
					z.enum([
						'channelProperties',
						'lists',
						'preferences',
						'consentRecords',
					]),
				)
				.describe(
					'Specify additional data sets associated with the contact to include in the returned data.',
				)
				.optional(),
			createdSince: since
				.describe('Only records created from this time on, in UTC')
				.optional(),
			modifiedSince: since
				.describe('Only records modified from this time on, in UTC')
				.optional(),
			listId: identifier.describe('Only contacts in this list').optional(),
			segmentId: identifier
				.describe('Only contacts in this segment')
				.optional(),
			limit: z
				.number()
				.int()
				.min(1)
				.max(5000)
				.describe('Maximum number of records to retrieve per page')
				.optional(),
			marker: z
				.string()
				.describe('The marker in the next link of the last reply')
				.optional(),
		})
		.refine(
			(v) => !(v.createdSince && v.modifiedSince) && !(v.listId && v.segmentId),
			{ message: 'Use one date filter, and a list or a segment' },
		),
	'contacts.get': z.strictObject({
		identifier: segment.describe(
			'email, mobileNumber, contactId or a custom identifier',
		),
		value: segment.describe('The value of that identifier'),
	}),
	'contacts.create': z
		.strictObject({
			identifiers: z
				.looseObject({
					email: z
						.string()
						.nullable()
						.describe('Contact email address')
						.optional(),
					mobileNumber: z
						.string()
						.nullable()
						.describe('Contact phone number in E.164 format')
						.optional(),
				})
				.describe('Identifiers this contact can be referenced by'),
			dataFields: settings
				.describe('Additional data fields for the contact')
				.optional(),
			lists: z
				.array(z.number().int().describe('Unique list id'))
				.min(1)
				.max(100)
				.describe('List IDs for the lists the contact should be added to')
				.optional(),
			consentRecords: z
				.array(
					z
						.strictObject({
							text: z
								.string()
								.min(1)
								.describe('Consent text displayed to the contact'),
							dateTimeConsented: z
								.string()
								.describe(
									'ISO 8601 UTC timestamp for when the consent was obtained',
								),
							url: z.string().describe('URL the consent was obtained with'),
							ipAddress: z.union([
								z
									.string()
									.describe(
										'IPv4 address of the contact the consent was obtained for',
									),
								z
									.string()
									.describe(
										'IPv6 address of the contact the consent was obtained for',
									),
							]),
							userAgent: z
								.string()
								.min(1)
								.describe(
									'User agent header of the browser used by the contact the consent was obtained for',
								),
						})
						.describe(
							'Marketing consent records to be associated with the contact',
						),
				)
				.min(1)
				.max(5)
				.describe(
					'The marketing consent records to be associated with the contact',
				)
				.optional(),
		})
		.refine((v) => v.identifiers.email || v.identifiers.mobileNumber, {
			message: 'Pass identifiers.email or identifiers.mobileNumber',
		}),
	'contacts.createWithSubscriptions': z
		.strictObject({
			identifiers: z
				.looseObject({
					email: z
						.string()
						.nullable()
						.describe('Contact email address')
						.optional(),
					mobileNumber: z
						.string()
						.nullable()
						.describe('Contact phone number in E.164 format')
						.optional(),
				})
				.describe('Identifiers this contact can be referenced by'),
			dataFields: settings
				.describe('Additional data fields for the contact')
				.optional(),
			channelProperties: z
				.strictObject({
					email: z
						.strictObject({
							emailType: z
								.enum(['plainText', 'html'])
								.describe(
									'Format the contact receives emails in. * New contacts, or contacts that do not have an email channel yet: If not specified, this is set to html.',
								)
								.optional(),
							optInType: z
								.enum(['unknown', 'single', 'double', 'verifiedDouble'])
								.describe(
									'Email opt-in type for the contact. * New contacts, or contacts that do not have an email channel yet: If not specified, this is set to unknown. Note: If you set this to verifiedDouble, or the account setting *Enforce double opt-in for all signups, including bulk uploads* is on, the contact is sent an email to confirm their subscription.',
								)
								.optional(),
							status: z
								.enum(['subscribed', 'unsubscribed', 'suppressed'])
								.describe(
									'The subscription status for the email channel. * New contacts, or contacts that do not have an email channel yet: If not specified, this is set to subscribed. Note: If you change the email address of an existing contact and the current email channel status is subscribed, binned or deleted, the status is set to subscribed.',
								)
								.optional(),
							openTracking: z
								.enum(['unknown', 'subscribed', 'unsubscribed'])
								.describe(
									'Specifies if you are allowed to track email opens for the contact. * New contacts, or contacts that do not have an email channel yet: If not specified, this is set to unknown and no explicit opt-in or opt-out record is written.',
								)
								.optional(),
						})
						.describe(
							'The channel properties for email. All properties are optional. Specify only the properties you want to set. For contacts that already have an email channel, properties you do not specify remain unaltered.',
						)
						.optional(),
					sms: z
						.strictObject({
							status: z
								.enum([
									'noSubscription',
									'subscribed',
									'unsubscribed',
									'suppressed',
								])
								.describe(
									'The subscription status for the channel; if not specified it remains unaltered for existing contacts, and for new contacts this defaults to values defined in _Settings > Contacts > Mobile subscription_',
								)
								.optional(),
						})
						.describe('The channel properties for SMS/MMS')
						.optional(),
					whatsApp: z
						.strictObject({
							status: z
								.enum([
									'noSubscription',
									'subscribed',
									'unsubscribed',
									'suppressed',
								])
								.describe(
									'The subscription status for the channel; if not specified it remains unaltered for existing contacts, and for new contacts this defaults to values defined in _Settings > Contacts > Mobile subscription_',
								)
								.optional(),
						})
						.describe('The channel properties for WhatsApp')
						.optional(),
				})
				.describe(
					'Properties associated with each channel for a contact. For example, message format or subscription status',
				)
				.optional(),
			lists: z
				.array(z.number().int().describe('Unique list id'))
				.min(1)
				.max(100)
				.describe('List IDs for the lists the contact should be added to')
				.optional(),
			preferences: z
				.array(
					z.strictObject({
						id: z.number().int().describe('ID of the preference'),
						isOptedIn: z
							.boolean()
							.describe(
								'Specify whether the contact is opted into this preference',
							),
					}),
				)
				.min(1)
				.describe(
					'Preferences you want to opt the contact into. Note: Only required for preferences and not preference categories*',
				)
				.optional(),
			consentRecords: z
				.array(
					z
						.strictObject({
							text: z
								.string()
								.min(1)
								.describe('Consent text displayed to the contact'),
							dateTimeConsented: z
								.string()
								.describe(
									'ISO 8601 UTC timestamp for when the consent was obtained',
								),
							url: z.string().describe('URL the consent was obtained with'),
							ipAddress: z.union([
								z
									.string()
									.describe(
										'IPv4 address of the contact the consent was obtained for',
									),
								z
									.string()
									.describe(
										'IPv6 address of the contact the consent was obtained for',
									),
							]),
							userAgent: z
								.string()
								.min(1)
								.describe(
									'User agent header of the browser used by the contact the consent was obtained for',
								),
						})
						.describe(
							'Marketing consent records to be associated with the contact',
						),
				)
				.min(1)
				.max(5)
				.describe(
					'The marketing consent records to be associated with the contact',
				)
				.optional(),
		})
		.refine((v) => v.identifiers.email || v.identifiers.mobileNumber, {
			message: 'Pass identifiers.email or identifiers.mobileNumber',
		}),
	'contacts.update': z.strictObject({
		identifier: segment.describe(
			'email, mobileNumber, contactId or a custom identifier',
		),
		value: segment.describe('The value of that identifier'),
		mergeOption: z
			.enum(['overwrite', 'overwrite-if-not-empty', 'overwrite-if-empty'])
			.describe(
				'Set the behavior of how the new data should be merged into existing contacts.',
			)
			.optional(),
		identifiers: z
			.looseObject({ mobileNumber: z.string().nullable().optional() })
			.refine((v) => !('email' in v), {
				message: 'Change an email address with contacts.updateSubscriptions',
			})
			.describe(
				'New mobile number or custom identifiers. null removes the mobile number',
			)
			.optional(),
		dataFields: settings
			.describe('Additional data fields for the contact')
			.optional(),
		lists: z
			.array(z.number().int().describe('Unique list id'))
			.min(1)
			.max(100)
			.describe('List IDs for the lists the contact should be added to')
			.optional(),
		consentRecords: z
			.array(
				z
					.strictObject({
						text: z
							.string()
							.min(1)
							.describe('Consent text displayed to the contact'),
						dateTimeConsented: z
							.string()
							.describe(
								'ISO 8601 UTC timestamp for when the consent was obtained',
							),
						url: z.string().describe('URL the consent was obtained with'),
						ipAddress: z.union([
							z
								.string()
								.describe(
									'IPv4 address of the contact the consent was obtained for',
								),
							z
								.string()
								.describe(
									'IPv6 address of the contact the consent was obtained for',
								),
						]),
						userAgent: z
							.string()
							.min(1)
							.describe(
								'User agent header of the browser used by the contact the consent was obtained for',
							),
					})
					.describe(
						'Marketing consent records to be associated with the contact',
					),
			)
			.min(1)
			.max(5)
			.describe(
				'The marketing consent records to be associated with the contact',
			)
			.optional(),
	}),
	'contacts.updateSubscriptions': z.strictObject({
		identifier: segment.describe(
			'email, mobileNumber, contactId or a custom identifier',
		),
		value: segment.describe('The value of that identifier'),
		mergeOption: z
			.enum(['overwrite', 'overwrite-if-not-empty', 'overwrite-if-empty'])
			.describe(
				'Set the behavior of how the new data should be merged into existing contacts.',
			)
			.optional(),
		identifiers: z
			.looseObject({
				email: z
					.string()
					.nullable()
					.describe('Contact email address')
					.optional(),
				mobileNumber: z
					.string()
					.nullable()
					.describe('Contact phone number in E.164 format')
					.optional(),
			})
			.describe('Identifiers this contact can be referenced by')
			.optional(),
		dataFields: settings
			.describe('Additional data fields for the contact')
			.optional(),
		channelProperties: z
			.strictObject({
				email: z
					.strictObject({
						emailType: z
							.enum(['plainText', 'html'])
							.describe(
								'Format the contact receives emails in. * New contacts, or contacts that do not have an email channel yet: If not specified, this is set to html.',
							)
							.optional(),
						optInType: z
							.enum(['unknown', 'single', 'double', 'verifiedDouble'])
							.describe(
								'Email opt-in type for the contact. * New contacts, or contacts that do not have an email channel yet: If not specified, this is set to unknown. Note: If you set this to verifiedDouble, or the account setting *Enforce double opt-in for all signups, including bulk uploads* is on, the contact is sent an email to confirm their subscription.',
							)
							.optional(),
						status: z
							.enum(['subscribed', 'unsubscribed', 'suppressed'])
							.describe(
								'The subscription status for the email channel. * New contacts, or contacts that do not have an email channel yet: If not specified, this is set to subscribed. Note: If you change the email address of an existing contact and the current email channel status is subscribed, binned or deleted, the status is set to subscribed.',
							)
							.optional(),
						openTracking: z
							.enum(['unknown', 'subscribed', 'unsubscribed'])
							.describe(
								'Specifies if you are allowed to track email opens for the contact. * New contacts, or contacts that do not have an email channel yet: If not specified, this is set to unknown and no explicit opt-in or opt-out record is written.',
							)
							.optional(),
						resubscribeOptions: z
							.strictObject({
								resubscribeWithNoChallenge: z
									.boolean()
									.describe(
										'Set to true to resubscribe the contact without sending a resubscription confirmation email. If not specified, this is set to false, so the contact is sent a resubscription confirmation email.',
									)
									.optional(),
								preferredLocale: z
									.enum([
										'cs-CS',
										'da-DA',
										'de-DE',
										'el-EL',
										'en-EN',
										'es-ES',
										'es',
										'fi-FI',
										'fr-FR',
										'hu-HU',
										'it-IT',
										'nl-NL',
										'nb-NO',
										'pl-PL',
										'pt-PT',
										'ru-RU',
										'se-SE',
										'sk-SK',
										'tr-TR',
										'zh-CN',
									])
									.describe(
										'The language code for the language of the resubscription confirmation email. If not specified, the default locale of the account is used. Note: Use the values exactly as listed.',
									)
									.optional(),
								redirectUrlAfterChallenge: z
									.string()
									.describe(
										'The URL to send the contact to after they confirm their resubscription. If not specified, the standard default redirect page is used.',
									)
									.optional(),
							})
							.describe(
								'Options for resubscribing the email channel of a contact. A resubscription is only triggered when you specify resubscribeOptions; if you do not specify it, no resubscription occurs.',
							)
							.optional(),
					})
					.describe(
						'The channel properties for email. All properties are optional. Specify only the properties you want to set. For contacts that already have an email channel, properties you do not specify remain unaltered.',
					)
					.optional(),
				sms: z
					.strictObject({
						status: z
							.enum([
								'noSubscription',
								'subscribed',
								'unsubscribed',
								'suppressed',
							])
							.describe(
								'The subscription status for the channel; if not specified it remains unaltered for existing contacts, and for new contacts this defaults to values defined in _Settings > Contacts > Mobile subscription_',
							)
							.optional(),
					})
					.describe('The channel properties for SMS/MMS')
					.optional(),
				whatsApp: z
					.strictObject({
						status: z
							.enum([
								'noSubscription',
								'subscribed',
								'unsubscribed',
								'suppressed',
							])
							.describe(
								'The subscription status for the channel; if not specified it remains unaltered for existing contacts, and for new contacts this defaults to values defined in _Settings > Contacts > Mobile subscription_',
							)
							.optional(),
					})
					.describe('The channel properties for WhatsApp')
					.optional(),
			})
			.describe(
				'Properties associated with each channel for a contact. For example, message format or subscription status',
			)
			.optional(),
		lists: z
			.array(z.number().int().describe('Unique list id'))
			.min(1)
			.max(100)
			.describe('List IDs for the lists the contact should be added to')
			.optional(),
		preferences: z
			.array(
				z.strictObject({
					id: z.number().int().describe('ID of the preference'),
					isOptedIn: z
						.boolean()
						.describe(
							'Specify whether the contact is opted into this preference',
						),
				}),
			)
			.min(1)
			.describe(
				'Preferences you want to opt the contact into. Note: Only required for preferences and not preference categories*',
			)
			.optional(),
		consentRecords: z
			.array(
				z
					.strictObject({
						text: z
							.string()
							.min(1)
							.describe('Consent text displayed to the contact'),
						dateTimeConsented: z
							.string()
							.describe(
								'ISO 8601 UTC timestamp for when the consent was obtained',
							),
						url: z.string().describe('URL the consent was obtained with'),
						ipAddress: z.union([
							z
								.string()
								.describe(
									'IPv4 address of the contact the consent was obtained for',
								),
							z
								.string()
								.describe(
									'IPv6 address of the contact the consent was obtained for',
								),
						]),
						userAgent: z
							.string()
							.min(1)
							.describe(
								'User agent header of the browser used by the contact the consent was obtained for',
							),
					})
					.describe(
						'Marketing consent records to be associated with the contact',
					),
			)
			.min(1)
			.max(5)
			.describe(
				'The marketing consent records to be associated with the contact',
			)
			.optional(),
	}),
	'contacts.replace': z.strictObject({
		identifier: segment.describe(
			'email, mobileNumber, contactId or a custom identifier',
		),
		value: segment.describe('The value of that identifier'),
		identifiers: z
			.looseObject({
				email: z
					.string()
					.nullable()
					.describe('Contact email address')
					.optional(),
				mobileNumber: z
					.string()
					.nullable()
					.describe('Contact phone number in E.164 format')
					.optional(),
			})
			.describe('Identifiers this contact can be referenced by'),
		dataFields: settings
			.describe('Additional data fields for the contact')
			.optional(),
		channelProperties: z
			.strictObject({
				email: z
					.strictObject({
						emailType: z
							.enum(['plainText', 'html'])
							.describe(
								'Format the contact receives emails in. * New contacts, or contacts that do not have an email channel yet: If not specified, this is set to html.',
							)
							.optional(),
						optInType: z
							.enum(['unknown', 'single', 'double', 'verifiedDouble'])
							.describe(
								'Email opt-in type for the contact. * New contacts, or contacts that do not have an email channel yet: If not specified, this is set to unknown. Note: If you set this to verifiedDouble, or the account setting *Enforce double opt-in for all signups, including bulk uploads* is on, the contact is sent an email to confirm their subscription.',
							)
							.optional(),
						status: z
							.enum(['subscribed', 'unsubscribed', 'suppressed'])
							.describe(
								'The subscription status for the email channel. * New contacts, or contacts that do not have an email channel yet: If not specified, this is set to subscribed. Note: If you change the email address of an existing contact and the current email channel status is subscribed, binned or deleted, the status is set to subscribed.',
							)
							.optional(),
						openTracking: z
							.enum(['unknown', 'subscribed', 'unsubscribed'])
							.describe(
								'Specifies if you are allowed to track email opens for the contact. * New contacts, or contacts that do not have an email channel yet: If not specified, this is set to unknown and no explicit opt-in or opt-out record is written.',
							)
							.optional(),
						resubscribeOptions: z
							.strictObject({
								resubscribeWithNoChallenge: z
									.boolean()
									.describe(
										'Set to true to resubscribe the contact without sending a resubscription confirmation email. If not specified, this is set to false, so the contact is sent a resubscription confirmation email.',
									)
									.optional(),
								preferredLocale: z
									.enum([
										'cs-CS',
										'da-DA',
										'de-DE',
										'el-EL',
										'en-EN',
										'es-ES',
										'es',
										'fi-FI',
										'fr-FR',
										'hu-HU',
										'it-IT',
										'nl-NL',
										'nb-NO',
										'pl-PL',
										'pt-PT',
										'ru-RU',
										'se-SE',
										'sk-SK',
										'tr-TR',
										'zh-CN',
									])
									.describe(
										'The language code for the language of the resubscription confirmation email. If not specified, the default locale of the account is used. Note: Use the values exactly as listed.',
									)
									.optional(),
								redirectUrlAfterChallenge: z
									.string()
									.describe(
										'The URL to send the contact to after they confirm their resubscription. If not specified, the standard default redirect page is used.',
									)
									.optional(),
							})
							.describe(
								'Options for resubscribing the email channel of a contact. A resubscription is only triggered when you specify resubscribeOptions; if you do not specify it, no resubscription occurs.',
							)
							.optional(),
					})
					.describe(
						'The channel properties for email. All properties are optional. Specify only the properties you want to set. For contacts that already have an email channel, properties you do not specify remain unaltered.',
					)
					.optional(),
				sms: z
					.strictObject({
						status: z
							.enum([
								'noSubscription',
								'subscribed',
								'unsubscribed',
								'suppressed',
							])
							.describe(
								'The subscription status for the channel; if not specified it remains unaltered for existing contacts, and for new contacts this defaults to values defined in _Settings > Contacts > Mobile subscription_',
							)
							.optional(),
					})
					.describe('The channel properties for SMS/MMS')
					.optional(),
				whatsApp: z
					.strictObject({
						status: z
							.enum([
								'noSubscription',
								'subscribed',
								'unsubscribed',
								'suppressed',
							])
							.describe(
								'The subscription status for the channel; if not specified it remains unaltered for existing contacts, and for new contacts this defaults to values defined in _Settings > Contacts > Mobile subscription_',
							)
							.optional(),
					})
					.describe('The channel properties for WhatsApp')
					.optional(),
			})
			.describe(
				'Properties associated with each channel for a contact. For example, message format or subscription status',
			)
			.optional(),
		lists: z
			.array(z.number().int().describe('Unique list id'))
			.min(1)
			.max(100)
			.describe('List IDs for the lists the contact should be added to')
			.optional(),
		preferences: z
			.array(
				z.strictObject({
					id: z.number().int().describe('ID of the preference'),
					isOptedIn: z
						.boolean()
						.describe(
							'Specify whether the contact is opted into this preference',
						),
				}),
			)
			.min(1)
			.describe(
				'Preferences you want to opt the contact into. Note: Only required for preferences and not preference categories*',
			)
			.optional(),
	}),
	'contacts.delete': z.strictObject({
		identifier: segment.describe(
			'email, mobileNumber, contactId or a custom identifier',
		),
		value: segment.describe('The value of that identifier'),
	}),
	'contacts.deleteMany': z.strictObject({
		contacts: z
			.array(
				z.union([
					z
						.strictObject({ contactId: z.number().int() })
						.describe('Contact Id identifier to identify the contact'),
					z
						.strictObject({ email: z.string() })
						.describe('Email identifier to identify the contact'),
					z
						.strictObject({ mobileNumber: z.string() })
						.describe('Phone number identifier to identify the contact'),
					z
						.record(z.string(), z.string())
						.describe(
							'Custom identifier to identify the contact. This custom identifier must exist in the account.',
						),
				]),
			)
			.min(1)
			.max(5000),
	}),
	'contacts.getDeletion': z.strictObject({
		deleteId: segment.describe('The delete job id you want the status for'),
	}),
	'contacts.import': z.strictObject({
		mergeOption: z
			.enum(['overwrite', 'overwriteIfNotEmpty', 'overwriteIfEmpty'])
			.describe(
				'Specify how the merging of new data with existing data is handled',
			)
			.optional(),
		contacts: z
			.array(
				z
					.strictObject({
						matchIdentifier: z
							.string()
							.describe(
								'Specify which identifier in the provided `identifiers` should be used to match the contact to an existing record. This can be a custom identifier or a contact identifier of contactId, email or mobileNumber.',
							),
						identifiers: z
							.looseObject({
								contactId: z
									.number()
									.int()
									.describe('Immutable unique identifier for the contact')
									.optional(),
								email: z
									.string()
									.nullable()
									.describe('Contact email address')
									.optional(),
								mobileNumber: z
									.string()
									.nullable()
									.describe('Contact phone number in E.164 format')
									.optional(),
							})
							.describe(
								'Identifiers this contact can be referenced by. Use contactId only to match an existing contact; you cannot set or change it.',
							),
						dataFields: settings
							.describe('Additional data fields for the contact')
							.optional(),
						channelProperties: z
							.strictObject({
								email: z
									.strictObject({
										emailType: z
											.enum(['plainText', 'html'])
											.describe(
												'Format the contact receives emails in. * New contacts, or contacts that do not have an email channel yet: If not specified, this is set to html.',
											)
											.optional(),
										optInType: z
											.enum(['unknown', 'single', 'double', 'verifiedDouble'])
											.describe(
												'Email opt-in type for the contact. * New contacts, or contacts that do not have an email channel yet: If not specified, this is set to unknown. Note: If you set this to verifiedDouble, or the account setting *Enforce double opt-in for all signups, including bulk uploads* is on, the contact is sent an email to confirm their subscription.',
											)
											.optional(),
										status: z
											.enum(['subscribed', 'unsubscribed', 'suppressed'])
											.describe(
												'The subscription status for the email channel. * New contacts, or contacts that do not have an email channel yet: If not specified, this is set to subscribed. Note: If you change the email address of an existing contact and the current email channel status is subscribed, binned or deleted, the status is set to subscribed.',
											)
											.optional(),
										openTracking: z
											.enum(['unknown', 'subscribed', 'unsubscribed'])
											.describe(
												'Specifies if you are allowed to track email opens for the contact. * New contacts, or contacts that do not have an email channel yet: If not specified, this is set to unknown and no explicit opt-in or opt-out record is written.',
											)
											.optional(),
										resubscribeOptions: z
											.strictObject({
												resubscribeWithNoChallenge: z
													.boolean()
													.describe(
														'Set to true to resubscribe the contact without sending a resubscription confirmation email. If not specified, this is set to false, so the contact is sent a resubscription confirmation email.',
													)
													.optional(),
												preferredLocale: z
													.enum([
														'cs-CS',
														'da-DA',
														'de-DE',
														'el-EL',
														'en-EN',
														'es-ES',
														'es',
														'fi-FI',
														'fr-FR',
														'hu-HU',
														'it-IT',
														'nl-NL',
														'nb-NO',
														'pl-PL',
														'pt-PT',
														'ru-RU',
														'se-SE',
														'sk-SK',
														'tr-TR',
														'zh-CN',
													])
													.describe(
														'The language code for the language of the resubscription confirmation email. If not specified, the default locale of the account is used. Note: Use the values exactly as listed.',
													)
													.optional(),
												redirectUrlAfterChallenge: z
													.string()
													.describe(
														'The URL to send the contact to after they confirm their resubscription. If not specified, the standard default redirect page is used.',
													)
													.optional(),
											})
											.describe(
												'Options for resubscribing the email channel of a contact. A resubscription is only triggered when you specify resubscribeOptions; if you do not specify it, no resubscription occurs.',
											)
											.optional(),
									})
									.describe(
										'The channel properties for email. All properties are optional. Specify only the properties you want to set. For contacts that already have an email channel, properties you do not specify remain unaltered.',
									)
									.optional(),
								sms: z
									.strictObject({
										status: z
											.enum([
												'noSubscription',
												'subscribed',
												'unsubscribed',
												'suppressed',
											])
											.describe(
												'The subscription status for the channel; if not specified it remains unaltered for existing contacts, and for new contacts this defaults to values defined in _Settings > Contacts > Mobile subscription_',
											)
											.optional(),
									})
									.describe('The channel properties for SMS/MMS')
									.optional(),
								whatsApp: z
									.strictObject({
										status: z
											.enum([
												'noSubscription',
												'subscribed',
												'unsubscribed',
												'suppressed',
											])
											.describe(
												'The subscription status for the channel; if not specified it remains unaltered for existing contacts, and for new contacts this defaults to values defined in _Settings > Contacts > Mobile subscription_',
											)
											.optional(),
									})
									.describe('The channel properties for WhatsApp')
									.optional(),
							})
							.describe(
								'Properties associated with each channel for a contact. For example, message format or subscription status',
							)
							.optional(),
						lists: z
							.array(z.number().int().describe('Unique list id'))
							.min(1)
							.max(100)
							.describe('List IDs for the lists the contact should be added to')
							.optional(),
						preferences: z
							.array(
								z.strictObject({
									id: z.number().int().describe('ID of the preference'),
									isOptedIn: z
										.boolean()
										.describe(
											'Specify whether the contact is opted into this preference',
										),
								}),
							)
							.min(1)
							.describe(
								'Preferences you want to opt the contact into. Note: Only required for preferences and not preference categories*',
							)
							.optional(),
						consentRecords: z
							.array(
								z
									.strictObject({
										text: z
											.string()
											.min(1)
											.describe('Consent text displayed to the contact'),
										dateTimeConsented: z
											.string()
											.describe(
												'ISO 8601 UTC timestamp for when the consent was obtained',
											),
										url: z
											.string()
											.describe('URL the consent was obtained with'),
										ipAddress: z.union([
											z
												.string()
												.describe(
													'IPv4 address of the contact the consent was obtained for',
												),
											z
												.string()
												.describe(
													'IPv6 address of the contact the consent was obtained for',
												),
										]),
										userAgent: z
											.string()
											.min(1)
											.describe(
												'User agent header of the browser used by the contact the consent was obtained for',
											),
									})
									.describe(
										'Marketing consent records to be associated with the contact',
									),
							)
							.min(1)
							.max(5)
							.describe(
								'The marketing consent records to be associated with the contact',
							)
							.optional(),
					})
					.describe('The contact data'),
			)
			.min(1),
	}),
	'contacts.getImport': z.strictObject({
		importId: segment.describe('The import id you want the status for'),
	}),
	'contacts.getImportFaults': z.strictObject({
		id: segment.describe('ID returned when the contact import was started.'),
	}),
	'contacts.unsubscribe': z.strictObject({
		email: z
			.string()
			.describe('The email address of the contact to unsubscribe'),
	}),
	'contacts.suppress': z.strictObject({
		contacts: z
			.array(
				z.strictObject({
					id: z
						.number()
						.int()
						.describe('The unique id of the contact')
						.optional(),
					email: z
						.string()
						.describe('The email address of the contact')
						.optional(),
				}),
			)
			.min(1)
			.describe(
				'The contacts to be unsubscribed, identify them with either id or email address',
			),
	}),
	'contacts.resubscribe': z.strictObject({
		unsubscribedContact: z
			.strictObject({
				email: z.string().describe('The email address of the contact'),
				dataFields: z
					.array(
						z.strictObject({
							key: z.string().describe('The key name'),
							value: z.string().describe('The value associated with the key'),
						}),
					)
					.describe('The data fields for the contact')
					.optional(),
			})
			.describe('Details of the contact to be resubscribed'),
		preferredLocale: z
			.enum([
				'cs-CS',
				'da-DA',
				'de-DE',
				'el-EL',
				'en-EN',
				'es-ES',
				'es',
				'fi-FI',
				'fr-FR',
				'hu-HU',
				'it-IT',
				'nl-NL',
				'nb-NO',
				'pl-PL',
				'pt-PT',
				'ru-RU',
				'se-SE',
				'sk-SK',
				'tr-TR',
				'zh-CN',
			])
			.describe(
				'The language code for the language you would like the resubscribe request email to be sent to the contact in',
			)
			.optional(),
		returnUrlToUseIfChallenged: z
			.string()
			.describe(
				'The URL you would like to redirect challenged contacts to after they have completed their resubscription',
			)
			.optional(),
	}),
	'contacts.resubscribeWithoutConfirmation': z.strictObject({
		unsubscribedContact: z
			.strictObject({
				email: z.string().describe('The email address of the contact'),
				dataFields: z
					.array(
						z.strictObject({
							key: z.string().describe('The key name'),
							value: z.string().describe('The value associated with the key'),
						}),
					)
					.describe('The data fields for the contact')
					.optional(),
			})
			.describe('Details of the contact to be resubscribed'),
	}),
	'contacts.listSuppressed': z.strictObject({
		date: segment.describe('From this date on, such as 2026-01-31'),
		select: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'contacts.listUnsubscribed': z.strictObject({
		date: segment.describe('From this date on, such as 2026-01-31'),
		select: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'contacts.getSubscriptions': z.strictObject({
		email: segment.describe('The email address of the contact'),
	}),
	'contacts.listPreferences': z.strictObject({
		contactIdentifier: segment.describe(
			'Either the contact id or email address of the contact',
		),
	}),
	'contacts.setPreferences': z.strictObject({
		contactIdentifier: segment.describe(
			'Either the contact id or email address of the contact',
		),
		preferences: z
			.array(
				z.strictObject({
					id: z.number().int(),
					isPreference: z
						.boolean()
						.describe('false for a category, which holds its preferences'),
					isOptedIn: z.boolean().optional(),
					preferences: z
						.array(
							z.strictObject({
								id: z.number().int(),
								isPreference: z.boolean(),
								isOptedIn: z.boolean(),
							}),
						)
						.optional(),
				}),
			)
			.min(1),
	}),
	'contacts.listByPreference': z.strictObject({
		preferenceId: segment.describe(
			'The ID of the preference to which contacts must be opted in.',
		),
		minContactID: identifier
			.describe('The minimum contact ID to query on, starting from 0')
			.optional(),
	}),
	'contacts.listPreferenceChanges': z.strictObject({
		preferenceId: segment.describe(
			'The ID of the preference to which contacts must be opted in.',
		),
		date: segment.describe('From this date on, such as 2026-01-31'),
		minContactID: identifier
			.describe('The minimum contact ID to query on, starting from 0')
			.optional(),
	}),
	'contacts.listScores': z.strictObject({
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'contacts.listScoreChanges': z.strictObject({
		date: segment.describe('From this date on, such as 2026-01-31'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'contacts.getScore': z.strictObject({
		contactIdentifier: z
			.union([
				z.string().describe('Email address'),
				z.number().int().min(0).describe('Contact ID'),
			])
			.describe('Either the contact id or email address of the contact'),
	}),
	'customIdentifiers.list': z.strictObject({}),
	'customIdentifiers.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(50)
			.describe('The unique custom identifier name.'),
	}),
	'customIdentifiers.delete': z.strictObject({ name: segment }),
	'dataFields.list': z.strictObject({}),
	'dataFields.create': z.strictObject({
		name: z
			.string()
			.max(20)
			.describe(
				'The name of the contact data field being created. It can be a maximum of 20 characters in length and must contain alphanumeric characters only, with hyphens and underscores if required.',
			),
		type: z
			.enum(['String', 'Numeric', 'Date', 'Boolean'])
			.describe("The data type of the contact data field you''re creating."),
		defaultValue: z
			.string()
			.describe(
				'The default value of your data field. It can be any data type.',
			)
			.optional(),
	}),
	'dataFields.createPublic': z.strictObject({
		name: z
			.string()
			.max(20)
			.describe(
				'The name of the contact data field being created. It can be a maximum of 20 characters in length and must contain alphanumeric characters only, with hyphens and underscores if required.',
			),
		type: z
			.enum(['String', 'Numeric', 'Date', 'Boolean'])
			.describe("The data type of the contact data field you''re creating."),
		defaultValue: z
			.string()
			.describe(
				'The default value of your data field. It can be any data type.',
			)
			.optional(),
	}),
	'dataFields.delete': z.strictObject({
		name: segment.describe(
			'The name of the contact data field you want to delete.',
		),
	}),
	'lists.list': z.strictObject({
		select: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'lists.listPublic': z.strictObject({
		select: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'lists.listPrivate': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.describe('The number of records to select between 1 and 1000')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'lists.get': z.strictObject({
		id: segment.describe('The ID of the list / list'),
	}),
	'lists.create': z.strictObject({
		name: z
			.string()
			.max(128)
			.describe('The name of the list. (max 128 characters)'),
	}),
	'lists.update': z.strictObject({
		id: segment.describe('The ID of the list'),
		name: z.string().describe('The name of the list. (max 128 characters)'),
	}),
	'lists.setVisibility': z.strictObject({
		id: segment.describe('The ID of the list'),
		visibility: z
			.enum(['Private', 'Public'])
			.describe(
				"All lists are created as 'Private' by default but you can set it as 'Public' upon creation should you wish to.",
			),
	}),
	'lists.delete': z.strictObject({
		id: segment.describe('The ID of the list / list'),
	}),
	'lists.listCampaigns': z.strictObject({
		id: segment.describe('The ID of the list or segment'),
		select: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'lists.listUnsubscribed': z.strictObject({
		id: segment.describe('The id of the list / list'),
		date: segment.describe('From this date on, such as 2026-01-31'),
		select: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'lists.unsubscribeContact': z.strictObject({
		id: segment.describe('The id of the list / list'),
		email: z
			.string()
			.describe('The email address of the contact to be unsubscribed'),
	}),
	'lists.resubscribeContact': z.strictObject({
		id: segment.describe('The id of the list / list'),
		unsubscribedContact: z
			.strictObject({
				email: z.string().describe('The email address of the contact'),
				dataFields: z
					.array(
						z.strictObject({
							key: z.string().describe('The key name'),
							value: z.string().describe('The value associated with the key'),
						}),
					)
					.describe('The data fields for the contact')
					.optional(),
			})
			.describe('The details of the contact to be resubscribed'),
		preferredLocale: z
			.enum([
				'cs-CS',
				'da-DA',
				'de-DE',
				'el-EL',
				'en-EN',
				'es-ES',
				'es',
				'fi-FI',
				'fr-FR',
				'hu-HU',
				'it-IT',
				'nl-NL',
				'nb-NO',
				'pl-PL',
				'pt-PT',
				'ru-RU',
				'se-SE',
				'sk-SK',
				'tr-TR',
				'zh-CN',
			])
			.describe(
				'The language code for the language you would like the resubscribe request email to be sent to the contact in',
			)
			.optional(),
		returnUrlToUseIfChallenged: z
			.string()
			.describe(
				'The URL you would like to redirect challenged contacts to after they have completed their resubscription',
			)
			.optional(),
	}),
	'lists.resubscribeContactWithoutConfirmation': z.strictObject({
		id: segment.describe(
			'The ID of the list / list, which needs to be included within the URL',
		),
		unsubscribedContact: z
			.strictObject({
				email: z.string().describe('The email address of the contact'),
				dataFields: z
					.array(
						z.strictObject({
							key: z.string().describe('The key name'),
							value: z.string().describe('The value associated with the key'),
						}),
					)
					.describe('The data fields for the contact')
					.optional(),
			})
			.describe(
				'The email address of the unsubscribed contact, which needs to be included within the request body',
			),
	}),
	'lists.removeContact': z.strictObject({
		listId: segment.describe('The id of the list / list'),
		contactId: segment.describe('The id of the contact'),
	}),
	'lists.removeContacts': z.strictObject({
		listId: segment.describe('The id of the list / list'),
		contactIds: z.array(z.number().int()).min(1),
	}),
	'lists.removeAllContacts': z.strictObject({
		listId: segment.describe('The id of the list / list'),
	}),
	'lists.listContactsByPreference': z.strictObject({
		listId: segment.describe(
			'The ID of the list to which contacts must belong.',
		),
		preferenceId: segment.describe(
			'The ID of the preference to which contacts must be opted in.',
		),
		minContactID: identifier
			.describe('The minimum contact ID to query on, starting from 0')
			.optional(),
	}),
	'lists.listPreferenceChanges': z.strictObject({
		listId: segment.describe(
			'The ID of the list to which contacts must belong.',
		),
		preferenceId: segment.describe(
			'The ID of the preference to which contacts must be opted in.',
		),
		date: segment.describe('From this date on, such as 2026-01-31'),
		minContactID: identifier
			.describe('The minimum contact ID to query on, starting from 0')
			.optional(),
	}),
	'lists.listScores': z.strictObject({
		id: segment.describe('The id of the list'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'segments.list': z.strictObject({}),
	'segments.refresh': z.strictObject({
		id: segment.describe('The ID of the segment you want to refresh.'),
	}),
	'segments.getRefresh': z.strictObject({
		id: segment.describe(
			'The ID of the segment you want to get the refresh progress for.',
		),
	}),
	'preferences.list': z.strictObject({}),
	'preferences.listChanges': z.strictObject({
		date: segment.describe('From this date on, such as 2026-01-31'),
	}),
	'preferences.create': z.strictObject({
		publicName: z
			.string()
			.describe(
				'The public name of the preference or the preference category. Contacts can see the public names of preferences in preference centres and signup forms.',
			),
		privateName: z
			.string()
			.describe(
				"The private name of the preference or the preference category. Contacts can't see private names in the preference centre or in signup forms.",
			),
		order: z
			.union([z.number().int().min(0), z.enum(['top', 'bottom'])])
			.describe('Position on the preferences page')
			.optional(),
		categoryId: z
			.number()
			.int()
			.describe(
				'For preferences, the unique ID of the preference category that you want to add the preference to. Default for preferences: 0. Default for preference categories: null',
			)
			.optional(),
	}),
	'preferences.update': z
		.strictObject({
			id: segment,
			publicName: z
				.string()
				.describe(
					'The public name of the preference or the preference category. Contacts can see the public names of preferences in preference centres and signup forms.',
				)
				.optional(),
			privateName: z
				.string()
				.describe(
					"The private name of the preference or the preference category. Contacts can't see private names in the preference centre or in signup forms.",
				)
				.optional(),
			order: z
				.union([z.number().int().min(0), z.enum(['top', 'bottom'])])
				.describe('Position on the preferences page')
				.optional(),
			categoryId: z
				.number()
				.int()
				.describe(
					'For preferences, the unique ID of the preference category that you want to add the preference to. Default for preferences: 0. Default for preference categories: null',
				)
				.optional(),
		})
		.refine((v) => Object.keys(v).length > 1, {
			message: 'Pass something to change',
		}),
	'preferences.createCategory': z.strictObject({
		publicName: z
			.string()
			.describe(
				'The public name of the preference or the preference category. Contacts can see the public names of preferences in preference centres and signup forms.',
			),
		privateName: z
			.string()
			.describe(
				"The private name of the preference or the preference category. Contacts can't see private names in the preference centre or in signup forms.",
			),
		order: z
			.union([z.number().int().min(0), z.enum(['top', 'bottom'])])
			.describe('Position on the preferences page')
			.optional(),
	}),
	'preferences.setVisibility': z.strictObject({
		id: segment,
		isPublic: z
			.boolean()
			.describe(
				'For preferences, if this value is true, the preference is visible in signup forms and preference centres.',
			),
	}),
	'preferences.delete': z.strictObject({ id: segment }),
	'insightData.listCollections': z.strictObject({}),
	'insightData.listAccountCollections': z.strictObject({}),
	'insightData.listContactCollections': z.strictObject({
		identifier: segment.describe(
			'email, mobileNumber, contactId or a custom identifier',
		),
		value: segment.describe('The value of that identifier'),
	}),
	'insightData.getSchema': z.strictObject({
		collectionName: segment.describe('Name of the collection'),
	}),
	'insightData.createCollection': z.strictObject({
		collectionName: segment.describe('Name of the collection'),
		collectionScope: z
			.enum(['account', 'contact'])
			.describe(
				'The scope the collection applies to, either account level or contact level',
			),
		collectionType: z
			.enum([
				'cartInsight',
				'catalog',
				'consentInsight',
				'custom',
				'easyEditorExtensions',
				'nostoEmailCampaigns',
				'orders',
				'productCategories',
				'webInsight',
				'wishList',
			])
			.describe(
				'Type of data the collection holds; custom must be used when adding custom data',
			),
	}),
	'insightData.deleteCollection': z.strictObject({
		collectionName: segment.describe('Name of the collection'),
	}),
	'insightData.emptyCollection': z.strictObject({
		collectionName: segment.describe('Name of the collection'),
	}),
	'insightData.import': z.strictObject({
		collectionName: z
			.string()
			.max(255)
			.describe('Name of the Insight data collection'),
		collectionScope: z
			.enum(['account', 'contact'])
			.describe(
				'The scope the collection applies to, either account level or contact level',
			),
		collectionType: z
			.enum([
				'cartInsight',
				'catalog',
				'consentInsight',
				'custom',
				'easyEditorExtensions',
				'nostoEmailCampaigns',
				'orders',
				'productCategories',
				'webInsight',
				'wishList',
			])
			.describe(
				'Type of data the collection holds; custom denotes your custom data.',
			),
		records: z
			.array(
				z
					.strictObject({
						contactIdentity: z
							.strictObject({
								identifier: z
									.string()
									.describe(
										'The field to use to uniquely identify the contact. This can be a custom identifier or a contact identifer of contactId, email or mobileNumber',
									),
								value: z
									.string()
									.nullable()
									.describe(
										'The unique value to identify the contact or the same type as the identifier',
									),
							})
							.describe(
								'If targeting a contact scoped collection you must specify the contact that owns this record',
							)
							.optional(),
						key: identifier.describe('The unique key for the record'),
						json: settings,
					})
					.describe('An Insight data record to be upserted'),
			)
			.min(1)
			.describe('The Insight data records for the collection'),
	}),
	'insightData.getImport': z.strictObject({
		importId: segment.describe('The import id you want the status for'),
	}),
	'insightData.getJob': z.strictObject({
		jobId: segment.describe('The async job id you want the status for'),
	}),
	'insightData.listAccountRecords': z.strictObject({
		collectionName: segment.describe('Name of the collection'),
		modifiedSince: since
			.describe('Only records modified from this time on, in UTC')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(5000)
			.describe('Maximum number of records to retrieve per page')
			.optional(),
		marker: z
			.string()
			.describe('The marker in the next link of the last reply')
			.optional(),
	}),
	'insightData.getAccountRecord': z.strictObject({
		collectionName: segment.describe('Name of the collection'),
		recordId: segment.describe('Unique ID for the Insight data record'),
	}),
	'insightData.saveAccountRecord': z.strictObject({
		collectionName: segment.describe('Name of the collection'),
		recordId: segment.describe('Unique ID for the Insight data record'),
		data: settings,
	}),
	'insightData.deleteAccountRecord': z.strictObject({
		collectionName: segment.describe('Name of the collection'),
		recordId: segment.describe('Unique ID for the Insight data record'),
	}),
	'insightData.deleteAccountRecords': z.strictObject({
		collectionName: segment.describe('Name of the collection'),
		keys: z
			.array(z.string())
			.min(1)
			.max(5000)
			.describe('The record keys to be deleted.'),
	}),
	'insightData.listAllContactRecords': z.strictObject({
		collectionName: segment.describe('Name of the collection'),
		modifiedSince: since
			.describe('Only records modified from this time on, in UTC')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(5000)
			.describe('Maximum number of records to retrieve per page')
			.optional(),
		marker: z
			.string()
			.describe('The marker in the next link of the last reply')
			.optional(),
	}),
	'insightData.listContactRecords': z.strictObject({
		identifier: segment.describe(
			'email, mobileNumber, contactId or a custom identifier',
		),
		value: segment.describe('The value of that identifier'),
		collectionName: segment.describe('Name of the collection'),
		modifiedSince: since
			.describe('Only records modified from this time on, in UTC')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(5000)
			.describe('Maximum number of records to retrieve per page')
			.optional(),
		marker: z
			.string()
			.describe('The marker in the next link of the last reply')
			.optional(),
	}),
	'insightData.getContactRecord': z.strictObject({
		identifier: segment.describe(
			'email, mobileNumber, contactId or a custom identifier',
		),
		value: segment.describe('The value of that identifier'),
		collectionName: segment.describe('Name of the collection'),
		recordId: segment.describe('Unique ID for the Insight data record'),
	}),
	'insightData.saveContactRecord': z.strictObject({
		identifier: segment.describe(
			'email, mobileNumber, contactId or a custom identifier',
		),
		value: segment.describe('The value of that identifier'),
		collectionName: segment.describe('Name of the collection'),
		recordId: segment.describe('Unique ID for the Insight data record'),
		data: settings,
	}),
	'insightData.deleteContactRecord': z.strictObject({
		identifier: segment.describe(
			'email, mobileNumber, contactId or a custom identifier',
		),
		value: segment.describe('The value of that identifier'),
		collectionName: segment.describe('Name of the collection'),
		recordId: segment.describe('Unique ID for the Insight data record'),
	}),
	'insightData.deleteContactRecords': z.strictObject({
		identifier: segment.describe(
			'email, mobileNumber, contactId or a custom identifier',
		),
		value: segment.describe('The value of that identifier'),
		collectionName: segment.describe('Name of the collection'),
		keys: z
			.array(z.string())
			.min(1)
			.max(5000)
			.describe('The record keys to be deleted.'),
	}),
	'insightData.emptyContactRecords': z.strictObject({
		identifier: segment.describe(
			'email, mobileNumber, contactId or a custom identifier',
		),
		value: segment.describe('The value of that identifier'),
		collectionName: segment.describe('Name of the collection'),
	}),
	'events.import': z.strictObject({
		events: z
			.array(
				z
					.strictObject({
						contactIdentity: z
							.strictObject({
								identifier: z
									.string()
									.describe(
										'The field to use to uniquely identify the contact. This can be a custom identifier or a contact identifer of contactId, email or mobileNumber',
									),
								value: z
									.string()
									.nullable()
									.describe(
										'The unique value to identify the contact or the same type as the identifier',
									),
							})
							.describe(
								'The way to identify the contact the event is associated to.',
							),
						type: z.string().min(1).max(80).describe('The event type'),
						id: identifier.describe('The unique id for the event.').optional(),
						eventTimestamp: z
							.string()
							.describe(
								'The UTC date and time the event occurred in ISO 8601 format. _Note: Optional and will default to when we process the event if not specified._',
							)
							.optional(),
						timelineDetails: z
							.strictObject({
								summary: z
									.string()
									.min(1)
									.max(160)
									.describe(
										'Optional description of the event for display in the timeline of the contact.',
									),
							})
							.describe(
								'The details to display in the contacts timeline; if omitted nothing will be shown.',
							)
							.optional(),
						eventData: settings
							.describe('Any addtional data attributes for the event.')
							.optional(),
					})
					.describe('An event'),
			)
			.min(1)
			.max(5000)
			.describe('The events to import.'),
	}),
	'events.export': z.strictObject({
		subscriptionId: segment.describe(
			'The events subscription id you want to interact with.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(5000)
			.describe(
				'The maximum number of records to return in the results, note it could be fewer.',
			)
			.optional(),
	}),
	'events.exportNext': z.strictObject({
		subscriptionId: segment.describe(
			'The events subscription id you want to interact with.',
		),
		limit: z
			.number()
			.int()
			.min(1)
			.max(5000)
			.describe(
				'The maximum number of records to return in the results, note it could be fewer.',
			)
			.optional(),
		checkPoint: z
			.string()
			.describe(
				'Provide the `checkPoint` value from your previous call to indicate you have received the events successfully.',
			),
	}),
	'events.getLargeObject': z.strictObject({
		lobId: segment.describe('The unique id for the large object to retrieve.'),
	}),
	'eventSubscriptions.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(5000)
			.describe(
				'The maximum number of records to return in the results, note it could be fewer.',
			)
			.optional(),
		marker: z
			.string()
			.describe('The marker in the next link of the last reply')
			.optional(),
	}),
	'eventSubscriptions.get': z.strictObject({
		subscriptionId: segment.describe(
			'The events subscription id you want to interact with.',
		),
	}),
	'eventSubscriptions.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(50)
			.describe('Descriptive name for the subscription.'),
		status: z.enum(['active', 'inactive']).describe('The subscription status.'),
		subscribedEventTypes: z
			.array(
				z
					.strictObject({
						eventType: z.string().describe('The event type'),
						filters: z
							.array(
								z
									.strictObject({
										field: z
											.string()
											.describe(
												'The JSON path to the field to match against. Note: The base ($) is the `eventData` field.',
											),
										matchPattern: z
											.string()
											.min(1)
											.max(1024)
											.describe(
												'The literal value or pattern to match against the value of the field. You use the following syntax to define the match pattern: * `*` matches any number of any characters including none * `?` matches any single',
											),
										caseSensitive: z
											.boolean()
											.describe(
												'Whether the matching should be case sensitive.',
											)
											.optional(),
									})
									.describe(
										'An inclusive filter that must be matched to include the event.',
									),
							)
							.min(1)
							.max(5)
							.describe(
								'Capture only events that match these filters. All filters will be accessed and all must match for the event to be captured!',
							)
							.optional(),
					})
					.describe(
						'An event type and any inclusive filters that should be applied.',
					),
			)
			.min(1)
			.max(100)
			.describe('The event types this subscription collects.'),
		alertsConfiguration: z
			.union([
				z
					.strictObject({
						alertChannels: z
							.enum(['none'])
							.describe('The type(s) of channels to be alerted on.'),
					})
					.describe('No alerts'),
				z
					.strictObject({
						alertChannels: z
							.enum(['inApp'])
							.describe('The type(s) of channels to be alerted on.'),
					})
					.describe('In app alerts only'),
				z
					.strictObject({
						alertChannels: z
							.enum(['email'])
							.describe('The type(s) of channels to be alerted on.'),
						email: z
							.string()
							.describe(
								'The email address to send alerts regarding this subscription to.',
							),
					})
					.describe('Email alerts only'),
				z
					.strictObject({
						alertChannels: z
							.enum(['emailAndInApp'])
							.describe('The type(s) of channels to be alerted on.'),
						email: z
							.string()
							.describe(
								'The email address to send alerts regarding this subscription to.',
							),
					})
					.describe('Email and in-app alerts'),
			])
			.describe(
				'Alert options to use if we detect issues with the subscription.',
			),
	}),
	'eventSubscriptions.update': z.strictObject({
		subscriptionId: segment.describe(
			'The events subscription id you want to interact with.',
		),
		name: z
			.string()
			.min(1)
			.max(50)
			.describe('Descriptive name for the subscription.'),
		status: z.enum(['active', 'inactive']).describe('The subscription status.'),
		subscribedEventTypes: z
			.array(
				z
					.strictObject({
						eventType: z.string().describe('The event type'),
						filters: z
							.array(
								z
									.strictObject({
										field: z
											.string()
											.describe(
												'The JSON path to the field to match against. Note: The base ($) is the `eventData` field.',
											),
										matchPattern: z
											.string()
											.min(1)
											.max(1024)
											.describe(
												'The literal value or pattern to match against the value of the field. You use the following syntax to define the match pattern: * `*` matches any number of any characters including none * `?` matches any single',
											),
										caseSensitive: z
											.boolean()
											.describe(
												'Whether the matching should be case sensitive.',
											)
											.optional(),
									})
									.describe(
										'An inclusive filter that must be matched to include the event.',
									),
							)
							.min(1)
							.max(5)
							.describe(
								'Capture only events that match these filters. All filters will be accessed and all must match for the event to be captured!',
							)
							.optional(),
					})
					.describe(
						'An event type and any inclusive filters that should be applied.',
					),
			)
			.min(1)
			.max(100)
			.describe('The event types this subscription collects.'),
		alertsConfiguration: z
			.union([
				z
					.strictObject({
						alertChannels: z
							.enum(['none'])
							.describe('The type(s) of channels to be alerted on.'),
					})
					.describe('No alerts'),
				z
					.strictObject({
						alertChannels: z
							.enum(['inApp'])
							.describe('The type(s) of channels to be alerted on.'),
					})
					.describe('In app alerts only'),
				z
					.strictObject({
						alertChannels: z
							.enum(['email'])
							.describe('The type(s) of channels to be alerted on.'),
						email: z
							.string()
							.describe(
								'The email address to send alerts regarding this subscription to.',
							),
					})
					.describe('Email alerts only'),
				z
					.strictObject({
						alertChannels: z
							.enum(['emailAndInApp'])
							.describe('The type(s) of channels to be alerted on.'),
						email: z
							.string()
							.describe(
								'The email address to send alerts regarding this subscription to.',
							),
					})
					.describe('Email and in-app alerts'),
			])
			.describe(
				'Alert options to use if we detect issues with the subscription.',
			),
	}),
	'eventSubscriptions.delete': z.strictObject({
		subscriptionId: segment.describe(
			'The events subscription id you want to interact with.',
		),
	}),
	'dataFirehose.get': z.strictObject({
		id: segment.describe('The Data Firehose configuration id to delete'),
	}),
	'dataFirehose.create': z.strictObject({
		events: z
			.array(
				z.union([
					z.strictObject({
						eventType: z
							.enum([
								'email.click',
								'email.open',
								'email.send',
								'email.view',
								'email.doubleOptIn',
								'email.unsubscribed',
								'email.ispComplained',
								'landingPage.view',
								'page.view',
								'pushNotification.error',
								'pushNotification.send',
								'sms.click',
								'sms.send',
								'sms.unsubscribed',
								'sms.delivered',
								'sms.reply',
								'transactional.click',
								'transactional.open',
								'campaign.send',
								'email.reply',
								'interaction.pushClick',
								'interaction.socialShare',
								'sms.remove',
								'transactional.emailCampaignSend',
							])
							.describe('The event type.'),
					}),
					z.strictObject({
						eventType: z.enum(['email.failed']).describe('The event type.'),
						filters: z
							.array(z.enum(['hardBounced', 'softBounced', 'mailBlocked']))
							.min(1)
							.max(100)
							.describe('Optional additional filters for the event.')
							.optional(),
					}),
					z.strictObject({
						eventType: z
							.enum(['transactional.emailFailed'])
							.describe('The event type.'),
						filters: z
							.array(z.enum(['hardBounced', 'softBounced', 'mailBlocked']))
							.min(1)
							.max(100)
							.describe('Optional additional filters for the event.')
							.optional(),
					}),
					z.strictObject({
						eventType: z.enum(['sms.failed']).describe('The event type.'),
						filters: z
							.array(
								z.enum([
									'failed',
									'expired',
									'deleted',
									'softBounced',
									'hardBounced',
									'skipped',
								]),
							)
							.min(1)
							.max(100)
							.describe('Optional additional filters for the event.')
							.optional(),
					}),
				]),
			)
			.min(1)
			.max(100)
			.describe('The events you want included in your data flow.'),
		frequency: z
			.enum(['daily', 'hourly', 'fifteenMinutes'])
			.describe('The frequency of the data sync.'),
		target: z
			.union([
				z
					.strictObject({
						platform: z.enum(['amazonS3']),
						configuration: z
							.strictObject({
								bucketName: z.string().describe('The S3 bucket name'),
								regionEndpoint: z
									.string()
									.describe('The regional endpoint URL for the S3 service.'),
								folderPath: z
									.string()
									.describe('The folder path within the bucket.'),
								addAccountIdToPath: z
									.boolean()
									.describe(
										'Add the account id as a suffix to the path for identification purposes.',
									),
							})
							.describe('The configuration parameters for the storage.'),
						authentication: z
							.strictObject({
								authType: z.enum(['sas']).describe('The authentication type'),
								accessKey: z
									.string()
									.describe('The access key for the S3 storage'),
								secretAccessKey: z
									.string()
									.describe('The secret for the access key for the S3 storage'),
							})
							.describe('The authentication details for the platform'),
					})
					.describe('Amazon S3 storage'),
				z
					.strictObject({
						platform: z.enum(['azureBlobStorage']),
						configuration: z
							.strictObject({
								folderPath: z
									.string()
									.describe(
										'The specific folder path within the Blob Storage where the data will be stored.',
									),
								accountName: z
									.string()
									.describe(
										'The storage account name where the data will be stored.',
									),
								containerName: z
									.string()
									.describe(
										'The container name within storage account where data will be stored.',
									),
								addAccountIdToPath: z
									.boolean()
									.describe(
										'Add the account id as a suffix to the path for identification purposes.',
									),
							})
							.describe('The configuration parameters for the storage.'),
						authentication: z
							.strictObject({
								authType: z
									.enum(['oAuth2'])
									.describe('The authentication type'),
								tenantId: identifier.describe(
									'The Microsoft Entra tenant (directory) ID of the service principal.',
								),
								clientId: identifier.describe(
									'The client (application) ID of the service principal.',
								),
								clientSecret: z
									.string()
									.describe(
										'A client secret that was generated for the App Registration used to authenticate the client.',
									),
							})
							.describe('The authentication details for the platform'),
					})
					.describe('Amazon S3 storage'),
				z
					.strictObject({
						platform: z.enum(['azureBlobStorage']),
						configuration: z
							.strictObject({
								folderPath: z
									.string()
									.describe(
										'The specific folder path within the Blob Storage where the data will be stored.',
									),
								accountName: z
									.string()
									.describe(
										'The storage account name where the data will be stored.',
									),
								containerName: z
									.string()
									.describe(
										'The container name within storage account where data will be stored.',
									),
								addAccountIdToPath: z
									.boolean()
									.describe(
										'Add the account id as a suffix to the path for identification purposes.',
									),
							})
							.describe('The configuration parameters for the storage.'),
						authentication: z
							.strictObject({
								authType: z
									.enum(['sasToken'])
									.describe('The authentication type'),
								sasToken: z
									.string()
									.describe(
										'Shared access signature to use to authenticate with the Azure service.',
									),
							})
							.describe('The authentication details for the platform'),
					})
					.describe('Amazon S3 storage'),
				z
					.strictObject({
						platform: z.enum(['ftps']),
						configuration: z
							.strictObject({
								folderPath: z
									.string()
									.describe('The folder path on the server.'),
								port: z
									.number()
									.int()
									.describe('The TCP port to use for the connections.'),
								host: z
									.string()
									.describe('The hostname or IP address of the server.'),
								addAccountIdToPath: z
									.boolean()
									.describe(
										'Add the account id as a suffix to the path for identification purposes.',
									),
							})
							.describe('The configuration parameters for the storage.'),
						authentication: z
							.strictObject({
								authType: z
									.enum(['password'])
									.describe('The authentication type.'),
								username: z.string().describe('Username to authenticate with.'),
								password: z.string().describe('Password.'),
							})
							.describe('The authentication details for the platform'),
					})
					.describe('Amazon S3 storage'),
				z
					.strictObject({
						platform: z.enum(['googleCloudStorage']),
						configuration: z
							.strictObject({
								folderPath: z
									.string()
									.describe(
										'The specific folder path within the GCS bucket where the data will be stored.',
									),
								bucketName: z
									.string()
									.describe(
										'The GCS bucket name where the data will be stored.',
									),
								addAccountIdToPath: z
									.boolean()
									.describe(
										'Add the account id as a suffix to the path for identification purposes.',
									),
							})
							.describe('The configuration parameters for the storage.'),
						authentication: z
							.strictObject({
								type: z
									.string()
									.describe(
										'Value taken from Service account key "type" property.',
									),
								projectId: identifier.describe(
									'Value taken from Service account key "project_id" property.',
								),
								privateKeyId: identifier.describe(
									'Value taken from Service account key "private_key_id" property.',
								),
								privateKey: z
									.string()
									.describe(
										'Value taken from Service account key "private_key" property.',
									),
								clientEmail: z
									.string()
									.describe(
										'Value taken from Service account key "client_email" property.',
									),
								clientId: identifier.describe(
									'Value taken from Service account key "client_id" property.',
								),
								authUri: z
									.string()
									.describe(
										'Value taken from Service account key "auth_uri" property.',
									),
								tokenUri: z
									.string()
									.describe(
										'Value taken from Service account key "token_uri" property.',
									),
								authProviderX509CertUrl: z
									.string()
									.describe(
										'Value taken from Service account key "auth_provider_x509_cert_url" property.',
									),
								clientX509CertUrl: z
									.string()
									.describe(
										'Value taken from Service account key "client_x509_cert_url" property.',
									),
								universeDomain: z
									.string()
									.describe(
										'Value taken from Service account key "universe_domain" property.',
									),
							})
							.describe('The authentication details for the platform'),
					})
					.describe('Amazon S3 storage'),
				z
					.strictObject({
						platform: z.enum(['sftp']),
						configuration: z
							.strictObject({
								folderPath: z
									.string()
									.describe('The folder path on the server.'),
								port: z
									.number()
									.int()
									.describe('The TCP port to use for the connections.'),
								host: z
									.string()
									.describe('The hostname or IP address of the server.'),
								addAccountIdToPath: z
									.boolean()
									.describe(
										'Add the account id as a suffix to the path for identification purposes.',
									),
							})
							.describe('The configuration parameters for the storage.'),
						authentication: z
							.strictObject({
								authType: z
									.enum(['password'])
									.describe('The authentication type.'),
								username: z.string().describe('Username to authenticate with.'),
								password: z.string().describe('Password.'),
							})
							.describe('The authentication details for the platform'),
					})
					.describe('Amazon S3 storage'),
				z
					.strictObject({
						platform: z.enum(['sftp']),
						configuration: z
							.strictObject({
								folderPath: z
									.string()
									.describe('The folder path on the server.'),
								port: z
									.number()
									.int()
									.describe('The TCP port to use for the connections.'),
								host: z
									.string()
									.describe('The hostname or IP address of the server.'),
								addAccountIdToPath: z
									.boolean()
									.describe(
										'Add the account id as a suffix to the path for identification purposes.',
									),
							})
							.describe('The configuration parameters for the storage.'),
						authentication: z
							.strictObject({
								authType: z
									.enum(['privateKey'])
									.describe('The authentication type.'),
								username: z.string().describe('Username to authenticate with.'),
								privateKey: z
									.string()
									.describe('SSH private key to authenticate with.'),
							})
							.describe('The authentication details for the platform'),
					})
					.describe('Amazon S3 storage'),
			])
			.describe('The target platform to send data to.'),
		alertsConfiguration: z
			.union([
				z
					.strictObject({
						alertChannels: z
							.enum(['none'])
							.describe('The type(s) of channels to be alerted on.'),
					})
					.describe('No alerts'),
				z
					.strictObject({
						alertChannels: z
							.enum(['inApp'])
							.describe('The type(s) of channels to be alerted on.'),
					})
					.describe('In app alerts only'),
				z
					.strictObject({
						alertChannels: z
							.enum(['email'])
							.describe('The type(s) of channels to be alerted on.'),
						email: z
							.string()
							.describe(
								'The email address to send alerts regarding this subscription to.',
							),
					})
					.describe('Email alerts only'),
				z
					.strictObject({
						alertChannels: z
							.enum(['emailAndInApp'])
							.describe('The type(s) of channels to be alerted on.'),
						email: z
							.string()
							.describe(
								'The email address to send alerts regarding this subscription to.',
							),
					})
					.describe('Email and in-app alerts'),
			])
			.describe(
				'Alert options to use if we detect issues with the subscription.',
			),
	}),
	'dataFirehose.update': z.strictObject({
		id: segment.describe(
			'The Data Firehose configuration id you want to update.',
		),
		events: z
			.array(
				z.union([
					z.strictObject({
						eventType: z
							.enum([
								'email.click',
								'email.open',
								'email.send',
								'email.view',
								'email.doubleOptIn',
								'email.unsubscribed',
								'email.ispComplained',
								'landingPage.view',
								'page.view',
								'pushNotification.error',
								'pushNotification.send',
								'sms.click',
								'sms.send',
								'sms.unsubscribed',
								'sms.delivered',
								'sms.reply',
								'transactional.click',
								'transactional.open',
								'campaign.send',
								'email.reply',
								'interaction.pushClick',
								'interaction.socialShare',
								'sms.remove',
								'transactional.emailCampaignSend',
							])
							.describe('The event type.'),
					}),
					z.strictObject({
						eventType: z.enum(['email.failed']).describe('The event type.'),
						filters: z
							.array(z.enum(['hardBounced', 'softBounced', 'mailBlocked']))
							.min(1)
							.max(100)
							.describe('Optional additional filters for the event.')
							.optional(),
					}),
					z.strictObject({
						eventType: z
							.enum(['transactional.emailFailed'])
							.describe('The event type.'),
						filters: z
							.array(z.enum(['hardBounced', 'softBounced', 'mailBlocked']))
							.min(1)
							.max(100)
							.describe('Optional additional filters for the event.')
							.optional(),
					}),
					z.strictObject({
						eventType: z.enum(['sms.failed']).describe('The event type.'),
						filters: z
							.array(
								z.enum([
									'failed',
									'expired',
									'deleted',
									'softBounced',
									'hardBounced',
									'skipped',
								]),
							)
							.min(1)
							.max(100)
							.describe('Optional additional filters for the event.')
							.optional(),
					}),
				]),
			)
			.min(1)
			.max(100)
			.describe('The events you want included in your data flow.'),
		frequency: z
			.enum(['daily', 'hourly', 'fifteenMinutes'])
			.describe('The frequency of the data sync.'),
		target: z
			.union([
				z
					.strictObject({
						platform: z.enum(['amazonS3']),
						configuration: z
							.strictObject({
								bucketName: z.string().describe('The S3 bucket name'),
								regionEndpoint: z
									.string()
									.describe('The regional endpoint URL for the S3 service.'),
								folderPath: z
									.string()
									.describe('The folder path within the bucket.'),
								addAccountIdToPath: z
									.boolean()
									.describe(
										'Add the account id as a suffix to the path for identification purposes.',
									),
							})
							.describe('The configuration parameters for the storage.'),
						authentication: z
							.strictObject({
								authType: z.enum(['sas']).describe('The authentication type'),
								accessKey: z
									.string()
									.describe('The access key for the S3 storage'),
								secretAccessKey: z
									.string()
									.describe('The secret for the access key for the S3 storage'),
							})
							.describe('The authentication details for the platform'),
					})
					.describe('Amazon S3 storage'),
				z
					.strictObject({
						platform: z.enum(['azureBlobStorage']),
						configuration: z
							.strictObject({
								folderPath: z
									.string()
									.describe(
										'The specific folder path within the Blob Storage where the data will be stored.',
									),
								accountName: z
									.string()
									.describe(
										'The storage account name where the data will be stored.',
									),
								containerName: z
									.string()
									.describe(
										'The container name within storage account where data will be stored.',
									),
								addAccountIdToPath: z
									.boolean()
									.describe(
										'Add the account id as a suffix to the path for identification purposes.',
									),
							})
							.describe('The configuration parameters for the storage.'),
						authentication: z
							.strictObject({
								authType: z
									.enum(['oAuth2'])
									.describe('The authentication type'),
								tenantId: identifier.describe(
									'The Microsoft Entra tenant (directory) ID of the service principal.',
								),
								clientId: identifier.describe(
									'The client (application) ID of the service principal.',
								),
								clientSecret: z
									.string()
									.describe(
										'A client secret that was generated for the App Registration used to authenticate the client.',
									),
							})
							.describe('The authentication details for the platform'),
					})
					.describe('Amazon S3 storage'),
				z
					.strictObject({
						platform: z.enum(['azureBlobStorage']),
						configuration: z
							.strictObject({
								folderPath: z
									.string()
									.describe(
										'The specific folder path within the Blob Storage where the data will be stored.',
									),
								accountName: z
									.string()
									.describe(
										'The storage account name where the data will be stored.',
									),
								containerName: z
									.string()
									.describe(
										'The container name within storage account where data will be stored.',
									),
								addAccountIdToPath: z
									.boolean()
									.describe(
										'Add the account id as a suffix to the path for identification purposes.',
									),
							})
							.describe('The configuration parameters for the storage.'),
						authentication: z
							.strictObject({
								authType: z
									.enum(['sasToken'])
									.describe('The authentication type'),
								sasToken: z
									.string()
									.describe(
										'Shared access signature to use to authenticate with the Azure service.',
									),
							})
							.describe('The authentication details for the platform'),
					})
					.describe('Amazon S3 storage'),
				z
					.strictObject({
						platform: z.enum(['ftps']),
						configuration: z
							.strictObject({
								folderPath: z
									.string()
									.describe('The folder path on the server.'),
								port: z
									.number()
									.int()
									.describe('The TCP port to use for the connections.'),
								host: z
									.string()
									.describe('The hostname or IP address of the server.'),
								addAccountIdToPath: z
									.boolean()
									.describe(
										'Add the account id as a suffix to the path for identification purposes.',
									),
							})
							.describe('The configuration parameters for the storage.'),
						authentication: z
							.strictObject({
								authType: z
									.enum(['password'])
									.describe('The authentication type.'),
								username: z.string().describe('Username to authenticate with.'),
								password: z.string().describe('Password.'),
							})
							.describe('The authentication details for the platform'),
					})
					.describe('Amazon S3 storage'),
				z
					.strictObject({
						platform: z.enum(['googleCloudStorage']),
						configuration: z
							.strictObject({
								folderPath: z
									.string()
									.describe(
										'The specific folder path within the GCS bucket where the data will be stored.',
									),
								bucketName: z
									.string()
									.describe(
										'The GCS bucket name where the data will be stored.',
									),
								addAccountIdToPath: z
									.boolean()
									.describe(
										'Add the account id as a suffix to the path for identification purposes.',
									),
							})
							.describe('The configuration parameters for the storage.'),
						authentication: z
							.strictObject({
								type: z
									.string()
									.describe(
										'Value taken from Service account key "type" property.',
									),
								projectId: identifier.describe(
									'Value taken from Service account key "project_id" property.',
								),
								privateKeyId: identifier.describe(
									'Value taken from Service account key "private_key_id" property.',
								),
								privateKey: z
									.string()
									.describe(
										'Value taken from Service account key "private_key" property.',
									),
								clientEmail: z
									.string()
									.describe(
										'Value taken from Service account key "client_email" property.',
									),
								clientId: identifier.describe(
									'Value taken from Service account key "client_id" property.',
								),
								authUri: z
									.string()
									.describe(
										'Value taken from Service account key "auth_uri" property.',
									),
								tokenUri: z
									.string()
									.describe(
										'Value taken from Service account key "token_uri" property.',
									),
								authProviderX509CertUrl: z
									.string()
									.describe(
										'Value taken from Service account key "auth_provider_x509_cert_url" property.',
									),
								clientX509CertUrl: z
									.string()
									.describe(
										'Value taken from Service account key "client_x509_cert_url" property.',
									),
								universeDomain: z
									.string()
									.describe(
										'Value taken from Service account key "universe_domain" property.',
									),
							})
							.describe('The authentication details for the platform'),
					})
					.describe('Amazon S3 storage'),
				z
					.strictObject({
						platform: z.enum(['sftp']),
						configuration: z
							.strictObject({
								folderPath: z
									.string()
									.describe('The folder path on the server.'),
								port: z
									.number()
									.int()
									.describe('The TCP port to use for the connections.'),
								host: z
									.string()
									.describe('The hostname or IP address of the server.'),
								addAccountIdToPath: z
									.boolean()
									.describe(
										'Add the account id as a suffix to the path for identification purposes.',
									),
							})
							.describe('The configuration parameters for the storage.'),
						authentication: z
							.strictObject({
								authType: z
									.enum(['password'])
									.describe('The authentication type.'),
								username: z.string().describe('Username to authenticate with.'),
								password: z.string().describe('Password.'),
							})
							.describe('The authentication details for the platform'),
					})
					.describe('Amazon S3 storage'),
				z
					.strictObject({
						platform: z.enum(['sftp']),
						configuration: z
							.strictObject({
								folderPath: z
									.string()
									.describe('The folder path on the server.'),
								port: z
									.number()
									.int()
									.describe('The TCP port to use for the connections.'),
								host: z
									.string()
									.describe('The hostname or IP address of the server.'),
								addAccountIdToPath: z
									.boolean()
									.describe(
										'Add the account id as a suffix to the path for identification purposes.',
									),
							})
							.describe('The configuration parameters for the storage.'),
						authentication: z
							.strictObject({
								authType: z
									.enum(['privateKey'])
									.describe('The authentication type.'),
								username: z.string().describe('Username to authenticate with.'),
								privateKey: z
									.string()
									.describe('SSH private key to authenticate with.'),
							})
							.describe('The authentication details for the platform'),
					})
					.describe('Amazon S3 storage'),
			])
			.describe('The target platform to send data to.'),
		alertsConfiguration: z
			.union([
				z
					.strictObject({
						alertChannels: z
							.enum(['none'])
							.describe('The type(s) of channels to be alerted on.'),
					})
					.describe('No alerts'),
				z
					.strictObject({
						alertChannels: z
							.enum(['inApp'])
							.describe('The type(s) of channels to be alerted on.'),
					})
					.describe('In app alerts only'),
				z
					.strictObject({
						alertChannels: z
							.enum(['email'])
							.describe('The type(s) of channels to be alerted on.'),
						email: z
							.string()
							.describe(
								'The email address to send alerts regarding this subscription to.',
							),
					})
					.describe('Email alerts only'),
				z
					.strictObject({
						alertChannels: z
							.enum(['emailAndInApp'])
							.describe('The type(s) of channels to be alerted on.'),
						email: z
							.string()
							.describe(
								'The email address to send alerts regarding this subscription to.',
							),
					})
					.describe('Email and in-app alerts'),
			])
			.describe(
				'Alert options to use if we detect issues with the subscription.',
			),
	}),
	'dataFirehose.setStatus': z.strictObject({
		id: segment.describe(
			'The Data Firehose configuration id you want to update.',
		),
		newStatus: z
			.enum(['enabled', 'disabled'])
			.describe('The new status for the configuration.'),
	}),
	'dataFirehose.delete': z.strictObject({
		id: segment.describe('The Data Firehose configuration id to delete'),
	}),
	'campaigns.list': z.strictObject({
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
		type: z
			.enum(['Standard', 'Triggered'])
			.describe('Filter to a specific type of email campaign.')
			.optional(),
		tags: z
			.array(z.string())
			.describe(
				'Filter to campaigns with the specified tags; all tags listed must be assigned to the campaign to be included.',
			)
			.optional(),
		sentSince: z
			.string()
			.describe(
				'Filter for campaigns sent on or after the specified date-time in UTC ISO-8601 format.',
			)
			.optional(),
		statuses: z
			.array(z.string())
			.describe(
				'Filter by campaign statuses: `Unsent`, `Sent`, `Sending`, `Paused`, `Cancelled`, `RequiresWorkflowApproval`',
			)
			.optional(),
		scheduledDateFrom: z
			.string()
			.describe(
				'Filter for campaigns scheduled to be sent on or after the specified date-time in UTC ISO-8601 format. Can be used in conjunction with `~scheduledDateTo` to create a date window.',
			)
			.optional(),
		scheduledDateTo: z
			.string()
			.describe(
				'Filter for campaigns scheduled to be sent on or before the specified date-time in UTC ISO-8601 format. Can be used in conjunction with `~scheduledDateFrom` to create a date window.',
			)
			.optional(),
	}),
	'campaigns.get': z.strictObject({
		id: segment.describe('The ID of the campaign'),
	}),
	'campaigns.create': z.strictObject({
		name: z
			.string()
			.max(255)
			.describe('The name of the campaign being created'),
		subject: z.string().describe('The email subject line of the campaign'),
		fromName: z.string().describe('The from name of the campaign'),
		fromAddress: z
			.strictObject({
				email: z
					.string()
					.describe('The registered sender to use by email address')
					.optional(),
				id: z
					.number()
					.int()
					.describe('The registered sender to use by id')
					.optional(),
			})
			.describe(
				'The registered custom from address you wish to use. Note: Specify either email or id and if not specified, the default fromAddress for the account is used.',
			)
			.optional(),
		htmlContent: z.string().describe('The HTML content of the campaign.'),
		plainTextContent: z
			.string()
			.describe('The plain text content of the campaign'),
		replyAction: z
			.string()
			.describe(
				'The required action to be taken when a reply to the campaign is sent by the recipient',
			)
			.optional(),
		replyToAddress: z
			.string()
			.describe(
				'The email address that you would like replies to be forwarded to',
			)
			.optional(),
		type: z
			.string()
			.describe(
				'Choose a campaign type. Options are "Standard" or "Triggered". Omitting or adding any abnormal value defaults to Standard.',
			)
			.optional(),
	}),
	'campaigns.createSplitTest': z.strictObject({
		name: z.string().max(255).describe('The campaign name.'),
		subjects: z
			.array(z.string())
			.describe('Subject line variations for split testing.')
			.optional(),
		fromNames: z
			.array(z.string())
			.describe('Sender name variations for split testing.')
			.optional(),
		fromAddresses: z
			.array(
				z.strictObject({
					id: z
						.number()
						.int()
						.describe(
							'Existing sender address ID (optional if email is provided).',
						)
						.optional(),
					email: z
						.string()
						.describe('Existing sender email address in your account.')
						.optional(),
				}),
			)
			.describe('Sender email address variations for split testing.')
			.optional(),
		htmlContents: z
			.array(z.string())
			.describe(
				'HTML content variations for split testing. Provide content that belongs inside the body of the email.',
			)
			.optional(),
		plainTextContents: z
			.array(z.string())
			.min(1)
			.describe('Plain text content variations for split testing.'),
		replyAction: z
			.enum(['Unset', 'WebMailForward', 'Webmail', 'Delete'])
			.describe('How recipient replies should be handled.')
			.optional(),
		replyToAddress: z
			.string()
			.describe('Email address that receives campaign replies.')
			.optional(),
		customReplyToAddress: z
			.string()
			.describe(
				'Optional custom reply-to address, if enabled for your account.',
			)
			.optional(),
	}),
	'campaigns.copy': z.strictObject({
		id: segment.describe('The ID of the campaign'),
	}),
	'campaigns.update': z.strictObject({
		id: segment.describe('The ID of the campaign to be updated'),
		name: z.string().describe('The name of the campaign').optional(),
		subject: z
			.string()
			.describe('The email subject line of the campaign')
			.optional(),
		fromName: z.string().describe('The from name of the campaign').optional(),
		htmlContent: z
			.string()
			.describe(
				'The HTML content of the campaign that lies between the opening and the closing only (the tags themselves should not be used)',
			)
			.optional(),
		plainTextContent: z
			.string()
			.describe('The plain text content of the campaign')
			.optional(),
		type: z
			.enum(['Standard', 'Triggered'])
			.describe(
				'The campaign type. If omitted, the type stays the same. Some limitations apply. Learn more.',
			)
			.optional(),
	}),
	'campaigns.delete': z.strictObject({
		id: segment.describe('The ID of the campaign'),
	}),
	'campaigns.send': z
		.strictObject({
			campaignID: z.number().int().describe('The ID of the campaign'),
			addressBookIDs: z
				.array(z.number().int())
				.describe(
					'The array of list IDs the campaign is to be sent to. This can be just one list ID if required. You can also use a segment ID if you want to send a segment.',
				)
				.optional(),
			contactIDs: z
				.array(z.number().int())
				.describe(
					'The array of contact IDs the campaign is to be sent to. This can be just one contact ID if required.',
				)
				.optional(),
			sendDate: z
				.string()
				.describe('The date and time at which you want the campaign to be sent')
				.optional(),
			splitTestOptions: z
				.strictObject({
					testMetric: z
						.enum(['Opens', 'Clicks', 'ROI'])
						.describe('The metric to be used to calculate the success rate')
						.optional(),
					testPercentage: z
						.number()
						.int()
						.describe(
							'The percentage of recipients to send the two versions of the campaign to before a winner is chosen',
						)
						.optional(),
					testPeriodHours: z
						.number()
						.int()
						.describe(
							'The number of hours to run the test over before choosing a winning version of the campaign',
						)
						.optional(),
				})
				.describe('The split test options')
				.optional(),
		})
		.refine((v) => v.addressBookIDs?.length || v.contactIDs?.length, {
			message: 'Pass addressBookIDs or contactIDs',
		}),
	'campaigns.sendTimeOptimised': z
		.strictObject({
			campaignID: z.number().int().describe('The ID of the campaign'),
			addressBookIDs: z
				.array(z.number().int())
				.describe(
					'The array of list IDs the campaign is to be sent to. This can be just one list ID if required.',
				)
				.optional(),
			contactIDs: z
				.array(z.number().int())
				.describe(
					'The array of contact IDs the campaign is to be sent to. This can be just one contact ID if required.',
				)
				.optional(),
		})
		.refine((v) => v.addressBookIDs?.length || v.contactIDs?.length, {
			message: 'Pass addressBookIDs or contactIDs',
		}),
	'campaigns.getSend': z.strictObject({
		id: segment.describe(
			'The send ID of the send campaign call. The send ID is a GUID, it looks like: 842d81e8-c619-457f-bb77-ab6c4a17da39.',
		),
	}),
	'campaigns.listAttachments': z.strictObject({
		campaignId: segment.describe('The ID of the campaign'),
	}),
	'campaigns.addAttachment': z.strictObject({
		campaignId: segment.describe('The ID of the campaign'),
		id: z.number().int().describe('The ID of the document'),
	}),
	'campaigns.removeAttachment': z.strictObject({
		campaignId: segment.describe('The ID of the campaign'),
		documentId: segment.describe('The ID of the document'),
	}),
	'campaigns.listLists': z.strictObject({
		id: segment.describe('The ID of the campaign'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listActive': z.strictObject({
		date: segment.describe('From this date on, such as 2026-01-31'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listMetrics': z.strictObject({
		startDate: z
			.string()
			.describe(
				'The start date/time for the reporting in UTC ISO-8601 format.',
			),
		endDate: z
			.string()
			.describe('The end date/time for the reporting in UTC ISO-8601 format.'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.getSummary': z.strictObject({
		id: segment.describe('The ID of the campaign'),
	}),
	'campaigns.getSplitTest': z.strictObject({
		id: segment.describe('This is the ID of the campaign'),
	}),
	'campaigns.listActivity': z.strictObject({
		id: segment.describe('The ID of the campaign'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listActivitySince': z.strictObject({
		id: segment.describe('The ID of the campaign'),
		date: segment.describe('From this date on, such as 2026-01-31'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.getContactActivity': z.strictObject({
		campaignId: segment.describe('The ID of the campaign'),
		contactId: segment.describe('The ID of the contact'),
	}),
	'campaigns.listOpens': z.strictObject({
		id: segment.describe('The ID of the campaign'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listOpensSince': z.strictObject({
		id: segment.describe('The ID of the campaign'),
		date: segment.describe('From this date on, such as 2026-01-31'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listContactOpens': z.strictObject({
		campaignId: segment.describe('The ID of the campaign'),
		contactId: segment.describe('The ID of the contact'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listClicks': z.strictObject({
		id: segment.describe('This is the ID of the campaign'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listClicksWithGroups': z.strictObject({
		id: segment.describe('This is the ID of the campaign'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listClicksSince': z.strictObject({
		id: segment.describe('This is the ID of the campaign'),
		date: segment.describe('From this date on, such as 2026-01-31'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listClicksWithGroupsSince': z.strictObject({
		id: segment.describe('This is the ID of the campaign'),
		date: segment.describe('From this date on, such as 2026-01-31'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listContactClicks': z.strictObject({
		campaignId: segment.describe('This is the ID of the campaign'),
		contactId: segment.describe('This is the ID of the contact'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listContactClicksWithGroups': z.strictObject({
		campaignId: segment.describe('This is the ID of the campaign'),
		contactId: segment.describe('This is the ID of the contact'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listPageViewsSince': z.strictObject({
		id: segment.describe('The ID of the campaign'),
		date: segment.describe('From this date on, such as 2026-01-31'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listContactPageViews': z.strictObject({
		campaignId: segment.describe('The ID of the campaign'),
		contactId: segment.describe('The ID of the contact'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listContactReplies': z.strictObject({
		campaignId: segment.describe('The ID of the campaign'),
		contactId: segment.describe('The ID of the contact'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listRoiSince': z.strictObject({
		id: segment.describe('The ID of the campaign'),
		date: segment.describe('From this date on, such as 2026-01-31'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listContactRoi': z.strictObject({
		campaignId: segment.describe('The ID of the campaign'),
		contactId: segment.describe('The ID of the contact'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listSocialViews': z.strictObject({
		id: segment.describe('The ID of the campaign'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listContactSocialViews': z.strictObject({
		campaignId: segment.describe('The ID of the campaign'),
		contactId: segment.describe('The ID of the contact'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.listHardBounces': z.strictObject({
		id: segment.describe('The ID of the campaign'),
		withFullData: z
			.boolean()
			.describe(
				"The withFullData parameter can be set to 'true' to retrieve the contacts along with their full contact data fields",
			)
			.optional(),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'campaigns.getRevenueSince': z.strictObject({
		campaignId: segment.describe(
			'The unique numeric campaign identifier you want data for',
		),
		date: segment.describe('From this date on, such as 2026-01-31'),
	}),
	'campaigns.getContactRevenue': z.strictObject({
		campaignId: segment.describe(
			'The unique numeric campaign identifier you want data for',
		),
		contactId: segment.describe(
			'The unique numeric identifier for the contact you want the data for',
		),
	}),
	'campaigns.listFromAddresses': z.strictObject({}),
	'templates.list': z.strictObject({
		select: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'templates.get': z.strictObject({
		id: segment.describe('The id of the email campaign template'),
	}),
	'templates.create': z.strictObject({
		name: z.string().describe('The name of the template being created'),
		subject: z.string().describe('The email subject line of the template'),
		fromName: z.string().describe('The from name of the template'),
		htmlContent: z.string().describe('The HTML content of the template'),
		plainTextContent: z
			.string()
			.describe('The plain text content of the template'),
	}),
	'templates.update': z.strictObject({
		id: segment.describe('The id of the template being updated'),
		name: z.string().describe('The name of the template being created'),
		subject: z.string().describe('The email subject line of the template'),
		fromName: z.string().describe('The from name of the template'),
		htmlContent: z.string().describe('The HTML content of the template'),
		plainTextContent: z
			.string()
			.describe('The plain text content of the template'),
	}),
	'documents.listFolders': z.strictObject({}),
	'documents.createFolder': z.strictObject({
		id: segment.describe('Folder ID. 0 is the top folder'),
		name: z
			.string()
			.describe(
				'The name of the folder being created, which can only be up to 20 characters in length and must consist of alphanumeric characters only, with hyphens and underscores if required',
			),
	}),
	'documents.list': z.strictObject({
		id: segment.describe('Folder ID. 0 is the top folder'),
	}),
	'documents.upload': z.strictObject({
		id: segment.describe('Folder ID. 0 is the top folder'),
		file: FileInputSchema.describe('The file, as a link, a file ID or base64'),
	}),
	'images.listFolders': z.strictObject({}),
	'images.getFolder': z.strictObject({
		id: segment.describe('Folder ID. 0 is the top folder'),
	}),
	'images.createFolder': z.strictObject({
		id: segment.describe('Folder ID. 0 is the top folder'),
		name: z
			.string()
			.max(20)
			.describe(
				'The name of the folder being created, which can only be up to 20 characters in length and must consist of alphanumeric characters only, with hyphens and underscores if required',
			),
	}),
	'images.upload': z.strictObject({
		id: segment.describe('Folder ID. 0 is the top folder'),
		file: FileInputSchema.describe('The file, as a link, a file ID or base64'),
	}),
	'forms.list': z.strictObject({
		assignedToAddressBookOnly: z
			.boolean()
			.describe(
				"Set to true to only get surveys assigned from a list. Set to false to only retrieve surveys that aren't assigned to a list.",
			)
			.optional(),
		select: z
			.number()
			.int()
			.min(1)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'forms.listActive': z.strictObject({
		date: segment.describe('From this date on, such as 2026-01-31'),
		assignedToAddressBookOnly: z
			.boolean()
			.describe(
				"Set to true to only get surveys assigned from a list. Set to false to only retrieve surveys that aren't assigned to a list.",
			)
			.optional(),
	}),
	'forms.get': z.strictObject({
		id: segment.describe(
			'The ID of the form, which needs to be included within the URL',
		),
	}),
	'forms.listFields': z.strictObject({
		id: segment.describe('The ID of the form you want to get the fields from.'),
	}),
	'forms.listResponses': z.strictObject({
		id: segment.describe('The ID of the form to get responses from.'),
	}),
	'forms.listResponsesSince': z.strictObject({
		id: segment.describe('The ID of the form to get responses from.'),
		date: segment.describe('From this date on, such as 2026-01-31'),
	}),
	'programs.list': z.strictObject({
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'programs.get': z.strictObject({
		id: segment.describe(
			'The numeric identifier of the program you want details for.',
		),
	}),
	'programs.enrol': z
		.strictObject({
			programId: z.number().int().describe('The ID of the program'),
			contacts: z
				.array(z.number().int())
				.min(1)
				.max(1000)
				.describe('The IDs of the contacts to be enrolled into the program')
				.optional(),
			addressBooks: z
				.array(z.number().int())
				.max(10)
				.describe('The IDs of the lists to be enrolled into the program')
				.optional(),
		})
		.refine((v) => !v.contacts?.length !== !v.addressBooks?.length, {
			message: 'Pass contacts or addressBooks, not both',
		}),
	'programs.getEnrolment': z.strictObject({
		enrolmentId: segment.describe('The unique identifier of the enrolment.'),
	}),
	'programs.listEnrolments': z.strictObject({
		status: z
			.enum(['NotAvailableInThisVersion', 'Processing', 'Finished'])
			.describe('The enrolment status to filter by.'),
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'programs.getEnrolmentFaults': z.strictObject({
		id: segment.describe('The enrolment ID in GUID format.'),
	}),
	'productRecommendations.list': z.strictObject({}),
	'smsCampaigns.list': z.strictObject({
		select: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.describe('Rows to return, up to 1000 on most lists')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'smsCampaigns.get': z.strictObject({
		campaignId: segment.describe('The ID of the campaign.'),
	}),
	'smsCampaigns.create': z.strictObject({
		name: z
			.string()
			.max(255)
			.describe(
				'The name of the SMS campaign that is being created. Maximum: 255 characters.',
			),
		message: z
			.string()
			.max(1600)
			.describe(
				'The message content of the SMS campaign that is being created.',
			),
		sendingIdentity: z
			.string()
			.max(15)
			.describe(
				"The sending identity (From name) to use in the SMS campaign. If a sending identity is specified, it must exist on your account as a sending identity (found in ''SMS from names'').",
			)
			.optional(),
		toggleShortLinks: z
			.boolean()
			.describe(
				'Defines whether or not the new campaign is going to shorten links within the SMS content. If specified as true, it validates all links in the SMS message to look for any formatting errors.',
			)
			.optional(),
	}),
	'smsCampaigns.copy': z.strictObject({
		campaignId: z
			.number()
			.int()
			.describe(
				"The ID of the SMS campaign to copy. Must be a valid campaign. Deleted campaigns can't be copied.",
			),
		copyName: z
			.string()
			.max(255)
			.describe(
				'The name of the new SMS campaign created from the copy. Maximum: 255 characters.',
			),
	}),
	'smsCampaigns.update': z.strictObject({
		campaignId: segment.describe('The ID of the campaign.'),
		name: z
			.string()
			.max(255)
			.describe(
				'The name of the SMS campaign that is being created. Maximum: 255 characters.',
			),
		message: z
			.string()
			.max(1600)
			.describe(
				'The message content of the SMS campaign that is being created.',
			),
		sendingIdentity: z
			.string()
			.max(15)
			.describe(
				"The sending identity (From name) to use in the SMS campaign. If a sending identity is specified, it must exist on your account as a sending identity (found in ''SMS from names'').",
			)
			.optional(),
		toggleShortLinks: z
			.boolean()
			.describe(
				'Defines whether or not the new campaign is going to shorten links within the SMS content. If specified as true, it validates all links in the SMS message to look for any formatting errors.',
			)
			.optional(),
	}),
	'smsCampaigns.delete': z.strictObject({
		campaignId: segment.describe('The ID of the campaign.'),
	}),
	'smsCampaigns.listMetrics': z.strictObject({
		startDate: z
			.string()
			.describe(
				"First calendar day of the range, in your account's time zone (yyyy-MM-dd), for example 2024-01-01. Do not include a time or UTC offset.",
			),
		endDate: z
			.string()
			.describe(
				"Last calendar day of the range, in your account's time zone (yyyy-MM-dd), for example 2024-01-31. Defaults to today.",
			)
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(5000)
			.describe('Maximum number of records to retrieve per page')
			.optional(),
		marker: z
			.string()
			.describe('The marker in the next link of the last reply')
			.optional(),
	}),
	'sms.send': z.strictObject({
		telephoneNumber: segment.describe(
			'The mobile number of the contact in E.164 format.',
		),
		message: z.string().max(1600).describe('The SMS message you want to send.'),
	}),
	'sms.listNumbers': z.strictObject({}),
	'sms.listShortcodes': z.strictObject({}),
	'sms.listKeywords': z.strictObject({}),
	'transactionalEmail.send': z
		.strictObject({
			toAddresses: z
				.array(z.string())
				.min(1)
				.max(100)
				.describe('The email address(es) to send to'),
			ccAddresses: z
				.array(z.string())
				.max(100)
				.describe('The CC email address or address to to send to')
				.optional(),
			bccAddresses: z
				.array(z.string())
				.max(100)
				.describe('The BCC email address or address to to send to')
				.optional(),
			subject: z.string().describe('The subject line for your email'),
			fromAddress: z
				.string()
				.describe(
					"The From address for your email. Note: The From address must already be added to your account. Otherwise, your account''s default From address is used",
				)
				.optional(),
			htmlContent: z
				.string()
				.describe('The HTML content for your email')
				.optional(),
			plainTextContent: z
				.string()
				.describe('The plain text content for your email')
				.optional(),
			metadata: settings
				.describe(
					'The metadata for your email. JSON object a max of 1500 characters',
				)
				.optional(),
			attachments: attachments
				.describe('Files as links, file IDs or base64')
				.optional(),
		})
		.refine((v) => v.htmlContent || v.plainTextContent, {
			message: 'Pass htmlContent or plainTextContent',
		}),
	'transactionalEmail.sendBatch': z.strictObject({
		emails: z
			.array(
				z.strictObject({
					toAddresses: z
						.array(z.string())
						.max(100)
						.describe('The email address(es) to send to'),
					ccAddresses: z
						.array(z.string())
						.max(100)
						.describe('The CC email address or address to to send to')
						.optional(),
					bccAddresses: z
						.array(z.string())
						.max(100)
						.describe('The BCC email address or address to to send to')
						.optional(),
					subject: z.string().describe('The subject line for your email'),
					fromAddress: z
						.string()
						.describe(
							"The From address for your email. Note: The From address must already be added to your account. Otherwise, your account''s default From address is used",
						)
						.optional(),
					htmlContent: z
						.string()
						.describe('The HTML content for your email')
						.optional(),
					plainTextContent: z
						.string()
						.describe('The plain text content for your email')
						.optional(),
					metadata: settings
						.describe(
							'The metadata for your email. JSON object a max of 1500 characters',
						)
						.optional(),
					attachments: attachments
						.describe('Files as links, file IDs or base64')
						.optional(),
				}),
			)
			.min(1)
			.describe('An array of transactional emails to send'),
	}),
	'transactionalEmail.sendCampaign': z.strictObject({
		toAddresses: z
			.array(z.string())
			.min(1)
			.max(100)
			.describe('The email address(es) to send to'),
		ccAddresses: z
			.array(z.string())
			.max(100)
			.describe('The CC email address or address to to send to')
			.optional(),
		bccAddresses: z
			.array(z.string())
			.max(100)
			.describe('The BCC email address or address to to send to')
			.optional(),
		fromAddress: z
			.string()
			.describe(
				"The From address for your email. Note: The From address must already be added to your account. Otherwise, your account''s default From address is used.",
			)
			.optional(),
		campaignId: z
			.number()
			.int()
			.describe(
				'The ID of the triggered campaign, which needs to be included within the request body.',
			),
		personalizationValues: z
			.array(
				z.strictObject({
					name: z.string().describe('Name of the data pair'),
					value: z.string().describe('Value of the pair'),
				}),
			)
			.describe(
				'Each personalisation value is a key-value pair; the placeholder name of the personalization value needs to be included in the request body.',
			)
			.optional(),
		metadata: settings
			.describe(
				'The metadata for your email. JSON object a max of 1500 characters',
			)
			.optional(),
		attachments: attachments
			.describe('Files as links, file IDs or base64')
			.optional(),
	}),
	'transactionalEmail.sendCampaignBatch': z.strictObject({
		emails: z
			.array(
				z
					.strictObject({
						toAddresses: z
							.array(z.string())
							.max(100)
							.describe('The email address(es) to send to'),
						ccAddresses: z
							.array(z.string())
							.max(100)
							.describe('The CC email address or address to to send to')
							.optional(),
						bccAddresses: z
							.array(z.string())
							.max(100)
							.describe('The BCC email address or address to to send to')
							.optional(),
						fromAddress: z
							.string()
							.describe(
								"The From address for your email. Note: The From address must already be added to your account. Otherwise, your account''s default From address is used.",
							)
							.optional(),
						campaignId: z
							.number()
							.int()
							.describe(
								'The ID of the triggered campaign, which needs to be included within the request body.',
							),
						personalizationValues: z
							.array(
								z.strictObject({
									name: z.string().describe('Name of the data pair'),
									value: z.string().describe('Value of the pair'),
								}),
							)
							.describe(
								'Each personalisation value is a key-value pair; the placeholder name of the personalization value needs to be included in the request body.',
							)
							.optional(),
						metadata: settings
							.describe(
								'The metadata for your email. JSON object a max of 1500 characters',
							)
							.optional(),
						attachments: attachments
							.describe('Files as links, file IDs or base64')
							.optional(),
					})
					.describe('Transactional Email Request'),
			)
			.min(1)
			.describe('Emails to Send'),
	}),
	'transactionalEmail.getStats': z.strictObject({
		date: segment.describe('From this date on, such as 2026-01-31'),
		endDate: z
			.string()
			.describe(
				'The UTC end date (yyyy-mm-dd) up to which transactional email reporting statistics will be returned (inclusive)',
			)
			.optional(),
		aggregatedBy: z
			.enum(['AllTime', 'Month', 'Week', 'Day'])
			.describe(
				'The data aggregation period for transactional email reporting statistics',
			)
			.optional(),
	}),
	'marketingEmail.send': z.strictObject({
		to: z.string().describe('The email address to send the email to.'),
		from: z
			.string()
			.describe(
				'The From address for your email. You can add an optional friendly name using the format: *{Friendly name}* e.g. `Acme ` Note: _The From address must already be added to your account.',
			)
			.optional(),
		content: z.union([
			z
				.strictObject({
					source: z
						.enum(['html'])
						.describe('The source the email content is created from.'),
					subject: z.string().describe('The subject line for the email.'),
					htmlContent: z.string().describe('The HTML content of the email.'),
				})
				.describe('Raw HTML content.'),
			z
				.strictObject({
					source: z
						.enum(['template'])
						.describe('The source the email content is created from.'),
					campaignId: z
						.number()
						.int()
						.describe(
							'The ID of the triggered campaign to use to create the content.',
						),
					personalizationValues: z
						.array(
							z
								.strictObject({
									name: z
										.string()
										.min(1)
										.max(20)
										.describe('The name of the personalization field.'),
									value: z.string().describe('The value of the field.'),
								})
								.describe('Name value pair'),
						)
						.min(1)
						.max(100)
						.describe(
							'Personalization values to be used with the campaign template.',
						)
						.optional(),
					tags: z
						.array(z.string().describe('Tag'))
						.min(1)
						.max(50)
						.describe('Any custom-defined tags to filter and report on data.')
						.optional(),
				})
				.describe('Content created from a triggered campaign.'),
		]),
		attachments: attachments
			.describe('Files as links, file IDs or base64')
			.optional(),
		metadata: settings
			.describe(
				'Any additional metadata to be associated with the email. This is included on any related webhooks for correlation purposes.',
			)
			.optional(),
	}),
	'marketingEmail.sendBatch': z.strictObject({
		emails: z
			.array(
				z.strictObject({
					to: z.string().describe('The email address to send the email to.'),
					from: z
						.string()
						.describe(
							'The From address for your email. You can add an optional friendly name using the format: *{Friendly name}* e.g. `Acme ` Note: _The From address must already be added to your account.',
						)
						.optional(),
					content: z.union([
						z
							.strictObject({
								source: z
									.enum(['html'])
									.describe('The source the email content is created from.'),
								subject: z.string().describe('The subject line for the email.'),
								htmlContent: z
									.string()
									.describe('The HTML content of the email.'),
							})
							.describe('Raw HTML content.'),
						z
							.strictObject({
								source: z
									.enum(['template'])
									.describe('The source the email content is created from.'),
								campaignId: z
									.number()
									.int()
									.describe(
										'The ID of the triggered campaign to use to create the content.',
									),
								personalizationValues: z
									.array(
										z
											.strictObject({
												name: z
													.string()
													.min(1)
													.max(20)
													.describe('The name of the personalization field.'),
												value: z.string().describe('The value of the field.'),
											})
											.describe('Name value pair'),
									)
									.min(1)
									.max(100)
									.describe(
										'Personalization values to be used with the campaign template.',
									)
									.optional(),
								tags: z
									.array(z.string().describe('Tag'))
									.min(1)
									.max(50)
									.describe(
										'Any custom-defined tags to filter and report on data.',
									)
									.optional(),
							})
							.describe('Content created from a triggered campaign.'),
					]),
					attachments: attachments
						.describe('Files as links, file IDs or base64')
						.optional(),
					metadata: settings
						.describe(
							'Any additional metadata to be associated with the email. This is included on any related webhooks for correlation purposes.',
						)
						.optional(),
				}),
			)
			.min(1)
			.describe('Emails to send.'),
	}),
	'messages.get': z.strictObject({
		messageId: segment.describe('The id of the message'),
	}),
	'messages.send': z
		.strictObject({
			metadata: settings
				.describe(
					'Custom metadata relating to the message. Profile data can be substituted anywhere by using the syntax {{profile.fieldName}} - example: {{profile.forename}}',
				)
				.optional(),
			to: z
				.looseObject({
					phoneNumber: z
						.string()
						.describe('Phone number, international format')
						.optional(),
					email: z.string().describe('Email address').optional(),
					profileId: identifier
						.describe(
							'Profile Id, used for App Messaging or to resolve other details from saved profiles.',
						)
						.optional(),
					fbMessengerId: identifier
						.describe('Facebook Messenger Id')
						.optional(),
				})
				.describe('Set of identifiers for the message recipient.'),
			title: z
				.string()
				.describe(
					'The title to use to describe the message (if supported by the channel). Profile data can be substituted anywhere by using the syntax {{profile.fieldName}} - example: Hello {{profile.forename}}',
				)
				.optional(),
			body: z
				.string()
				.describe(
					'This is the default text based body to be used, if no body override is declared for a channel. Profile data can be substituted anywhere by using the syntax {{profile.fieldName}} - example: Hello {{profile.forename}}',
				)
				.optional(),
			templateId: identifier
				.describe(
					'This is the template id to be used to generate messageParts for this message',
				)
				.optional(),
			customBody: z
				.looseObject({
					appMessaging: settings
						.describe('Configuration for the app messaging send.')
						.optional(),
					sms: settings
						.describe('Specific details for the SMS channel')
						.optional(),
					mms: settings
						.describe('Specific details for the MMS channel')
						.optional(),
					fbMessenger: settings
						.describe('Specific details for the Facebook Messenger channel')
						.optional(),
					nativePush: settings
						.describe('Specific details for the Native Push channel')
						.optional(),
					whatsApp: settings
						.describe("Specific details for the What's App channel")
						.optional(),
					rcs: settings
						.describe('Specific details for the RCS channel')
						.optional(),
				})
				.describe(
					'Custom body for specific channels. All values specified will be copied onto the payload at the point of sending.',
				)
				.optional(),
			overrides: z
				.strictObject({
					appMessaging: z
						.strictObject({
							conversation: settings
								.describe(
									'Overrides for any conversation created for the message send',
								)
								.optional(),
						})
						.describe('Overrides for the app messaging send.')
						.optional(),
				})
				.describe(
					'Details of any overrides allowed for the message send on any of the channels',
				)
				.optional(),
			channelOptions: z
				.looseObject({
					appMessaging: z
						.strictObject({
							from: z
								.strictObject({
									profileId: identifier
										.describe('The id of the profile to send from')
										.optional(),
									name: z.string().describe('Name to display').optional(),
									avatarUrl: z
										.string()
										.describe('URL for an avatar to display with this message')
										.optional(),
								})
								.describe('Set of identifiers for the message sender.')
								.optional(),
						})
						.describe('Options for the app messaging send.')
						.optional(),
					sms: z
						.strictObject({
							from: z
								.string()
								.min(3)
								.describe('An alpha or long number to send from')
								.optional(),
							allowUnicode: z
								.boolean()
								.describe('Allows unicode characters to be sent over SMS')
								.optional(),
							unicodeConversion: z
								.strictObject({
									convertUnicodeToGsm: z
										.boolean()
										.describe(
											'Enables automatic conversion of some Unicode characters to their GSM equivalents',
										)
										.optional(),
									customReplacements: z
										.array(
											z.strictObject({
												from: z
													.string()
													.describe('Character that should be replaced')
													.optional(),
												to: z
													.string()
													.describe('Character that will be replaced')
													.optional(),
											}),
										)
										.describe(
											'Describe custom unicode replacements for picked signs',
										)
										.optional(),
								})
								.describe('Unicode conversion settings')
								.optional(),
						})
						.describe('Options for the SMS channel')
						.optional(),
					mms: z
						.strictObject({
							from: z
								.string()
								.min(3)
								.describe('An alpha or long number to send from')
								.optional(),
							allowUnicode: z
								.boolean()
								.describe('Allows unicode characters to be sent over MMS')
								.optional(),
							unicodeConversion: z
								.strictObject({
									convertUnicodeToGsm: z
										.boolean()
										.describe(
											'Enables automatic conversion of some Unicode characters to their GSM equivalents',
										)
										.optional(),
									customReplacements: z
										.array(
											z.strictObject({
												from: z
													.string()
													.describe('Character that should be replaced')
													.optional(),
												to: z
													.string()
													.describe('Character that will be replaced')
													.optional(),
											}),
										)
										.describe(
											'Describe custom unicode replacements for picked signs',
										)
										.optional(),
								})
								.describe('Unicode conversion settings')
								.optional(),
						})
						.describe('Options for the MMS channel')
						.optional(),
					fbMessenger: z
						.strictObject({
							messageTag: z
								.string()
								.describe(
									'Send message with one of predefined tag specified by facebook',
								)
								.optional(),
							messagingType: z
								.string()
								.describe('The Facebook messaging_type value')
								.optional(),
						})
						.describe('Options for the Facebook Messenger channel')
						.optional(),
					whatsApp: z
						.strictObject({
							phoneNumber: z
								.string()
								.describe(
									'The phoneNumber to send the message from. Default from channel configuration will be used if not specified.',
								)
								.optional(),
							enableUrlPreview: z
								.boolean()
								.describe(
									'If set for true and url provided in message body, WhatsApp will display url preview',
								)
								.optional(),
						})
						.describe('Options for the WhatsApp channel')
						.optional(),
					rcs: z
						.strictObject({
							agentId: identifier
								.describe('The agentId for the RCS Channel.')
								.optional(),
						})
						.describe('Options for the RCS channel')
						.optional(),
					nativePush: z
						.strictObject({
							data: z
								.strictObject({
									fcm: settings
										.describe(
											'Json object that will be sent in the push message for the app to use',
										)
										.optional(),
									apns: settings
										.describe(
											'Json object that will be sent in the push message for the app to use',
										)
										.optional(),
									isSilent: z
										.boolean()
										.describe(
											'Should the push message trigger UI notification on the device. The default is true.',
										)
										.optional(),
								})
								.describe('Additional data passed to push message')
								.optional(),
							deepLink: z
								.strictObject({
									trackingLink: z
										.string()
										.describe(
											'URL to be called by the SDK to report push notification click.',
										)
										.optional(),
									fcm: z
										.strictObject({
											url: z
												.string()
												.describe(
													'Deep link URL that should be opened when the push notification is clicked',
												),
										})
										.optional(),
									apns: z
										.strictObject({
											url: z
												.string()
												.describe(
													'Deep link URL that should be opened when the push notification is clicked',
												),
										})
										.optional(),
								})
								.describe('Deep link details')
								.optional(),
						})
						.describe('Options for the native push channel')
						.optional(),
				})
				.describe(
					'Configuration switches for specific channels. If a channel has a customBody as well as values in here, it will return a validation failure.',
				)
				.optional(),
			conversationId: identifier
				.describe(
					'Optional conversationId, used to correlate messages within the platform and on any external channels, if supported.',
				)
				.optional(),
			expiresOn: z
				.string()
				.describe(
					'Date/Time (in UTC, ISO 8601 format) that the should expire (if supported by the selected channel).',
				)
				.optional(),
			rules: z
				.array(z.string())
				.min(1)
				.describe(
					'The channels to attempt for this message, in order of priority',
				),
			messageParts: z
				.array(
					z
						.strictObject({
							channels: z
								.array(z.string())
								.describe(
									'A list of channels to which this message part applies',
								)
								.optional(),
							name: z.string().describe('A name for the part').optional(),
							type: z
								.string()
								.describe('The mime type (if applicable) sof the part'),
							url: z
								.string()
								.describe('A url associated with the message part')
								.optional(),
							data: z.union([z.string(), settings]).optional(),
							size: z
								.number()
								.int()
								.describe('Size of the message part in bytes')
								.optional(),
						})
						.describe('Details of a single part that makes up a message'),
				)
				.describe(
					'(Additional) parts to be sent with the message, as native components where supported, or attachments / links.',
				)
				.optional(),
			requireOptIn: z
				.boolean()
				.describe(
					'If requireOptIn is set to true, the message will be rejected if the target profile has not opted-in to any of the specified channels',
				)
				.optional(),
		})
		.refine((v) => Object.values(v.to).some(Boolean), {
			message: 'Pass a recipient in to',
		}),
	'messages.sendBatch': z.strictObject({
		messages: z
			.array(
				z.strictObject({
					metadata: settings
						.describe(
							'Custom metadata relating to the message. Profile data can be substituted anywhere by using the syntax {{profile.fieldName}} - example: {{profile.forename}}',
						)
						.optional(),
					to: z
						.looseObject({
							phoneNumber: z
								.string()
								.describe('Phone number, international format')
								.optional(),
							email: z.string().describe('Email address').optional(),
							profileId: identifier
								.describe(
									'Profile Id, used for App Messaging or to resolve other details from saved profiles.',
								)
								.optional(),
							fbMessengerId: identifier
								.describe('Facebook Messenger Id')
								.optional(),
						})
						.describe('Set of identifiers for the message recipient.'),
					title: z
						.string()
						.describe(
							'The title to use to describe the message (if supported by the channel). Profile data can be substituted anywhere by using the syntax {{profile.fieldName}} - example: Hello {{profile.forename}}',
						)
						.optional(),
					body: z
						.string()
						.describe(
							'This is the default text based body to be used, if no body override is declared for a channel. Profile data can be substituted anywhere by using the syntax {{profile.fieldName}} - example: Hello {{profile.forename}}',
						)
						.optional(),
					templateId: identifier
						.describe(
							'This is the template id to be used to generate messageParts for this message',
						)
						.optional(),
					customBody: z
						.looseObject({
							appMessaging: settings
								.describe('Configuration for the app messaging send.')
								.optional(),
							sms: settings
								.describe('Specific details for the SMS channel')
								.optional(),
							mms: settings
								.describe('Specific details for the MMS channel')
								.optional(),
							fbMessenger: settings
								.describe('Specific details for the Facebook Messenger channel')
								.optional(),
							nativePush: settings
								.describe('Specific details for the Native Push channel')
								.optional(),
							whatsApp: settings
								.describe("Specific details for the What's App channel")
								.optional(),
							rcs: settings
								.describe('Specific details for the RCS channel')
								.optional(),
						})
						.describe(
							'Custom body for specific channels. All values specified will be copied onto the payload at the point of sending.',
						)
						.optional(),
					overrides: z
						.strictObject({
							appMessaging: z
								.strictObject({
									conversation: settings
										.describe(
											'Overrides for any conversation created for the message send',
										)
										.optional(),
								})
								.describe('Overrides for the app messaging send.')
								.optional(),
						})
						.describe(
							'Details of any overrides allowed for the message send on any of the channels',
						)
						.optional(),
					channelOptions: z
						.looseObject({
							appMessaging: z
								.strictObject({
									from: z
										.strictObject({
											profileId: identifier
												.describe('The id of the profile to send from')
												.optional(),
											name: z.string().describe('Name to display').optional(),
											avatarUrl: z
												.string()
												.describe(
													'URL for an avatar to display with this message',
												)
												.optional(),
										})
										.describe('Set of identifiers for the message sender.')
										.optional(),
								})
								.describe('Options for the app messaging send.')
								.optional(),
							sms: z
								.strictObject({
									from: z
										.string()
										.min(3)
										.describe('An alpha or long number to send from')
										.optional(),
									allowUnicode: z
										.boolean()
										.describe('Allows unicode characters to be sent over SMS')
										.optional(),
									unicodeConversion: z
										.strictObject({
											convertUnicodeToGsm: z
												.boolean()
												.describe(
													'Enables automatic conversion of some Unicode characters to their GSM equivalents',
												)
												.optional(),
											customReplacements: z
												.array(
													z.strictObject({
														from: z
															.string()
															.describe('Character that should be replaced')
															.optional(),
														to: z
															.string()
															.describe('Character that will be replaced')
															.optional(),
													}),
												)
												.describe(
													'Describe custom unicode replacements for picked signs',
												)
												.optional(),
										})
										.describe('Unicode conversion settings')
										.optional(),
								})
								.describe('Options for the SMS channel')
								.optional(),
							mms: z
								.strictObject({
									from: z
										.string()
										.min(3)
										.describe('An alpha or long number to send from')
										.optional(),
									allowUnicode: z
										.boolean()
										.describe('Allows unicode characters to be sent over MMS')
										.optional(),
									unicodeConversion: z
										.strictObject({
											convertUnicodeToGsm: z
												.boolean()
												.describe(
													'Enables automatic conversion of some Unicode characters to their GSM equivalents',
												)
												.optional(),
											customReplacements: z
												.array(
													z.strictObject({
														from: z
															.string()
															.describe('Character that should be replaced')
															.optional(),
														to: z
															.string()
															.describe('Character that will be replaced')
															.optional(),
													}),
												)
												.describe(
													'Describe custom unicode replacements for picked signs',
												)
												.optional(),
										})
										.describe('Unicode conversion settings')
										.optional(),
								})
								.describe('Options for the MMS channel')
								.optional(),
							fbMessenger: z
								.strictObject({
									messageTag: z
										.string()
										.describe(
											'Send message with one of predefined tag specified by facebook',
										)
										.optional(),
									messagingType: z
										.string()
										.describe('The Facebook messaging_type value')
										.optional(),
								})
								.describe('Options for the Facebook Messenger channel')
								.optional(),
							whatsApp: z
								.strictObject({
									phoneNumber: z
										.string()
										.describe(
											'The phoneNumber to send the message from. Default from channel configuration will be used if not specified.',
										)
										.optional(),
									enableUrlPreview: z
										.boolean()
										.describe(
											'If set for true and url provided in message body, WhatsApp will display url preview',
										)
										.optional(),
								})
								.describe('Options for the WhatsApp channel')
								.optional(),
							rcs: z
								.strictObject({
									agentId: identifier
										.describe('The agentId for the RCS Channel.')
										.optional(),
								})
								.describe('Options for the RCS channel')
								.optional(),
							nativePush: z
								.strictObject({
									data: z
										.strictObject({
											fcm: settings
												.describe(
													'Json object that will be sent in the push message for the app to use',
												)
												.optional(),
											apns: settings
												.describe(
													'Json object that will be sent in the push message for the app to use',
												)
												.optional(),
											isSilent: z
												.boolean()
												.describe(
													'Should the push message trigger UI notification on the device. The default is true.',
												)
												.optional(),
										})
										.describe('Additional data passed to push message')
										.optional(),
									deepLink: z
										.strictObject({
											trackingLink: z
												.string()
												.describe(
													'URL to be called by the SDK to report push notification click.',
												)
												.optional(),
											fcm: z
												.strictObject({
													url: z
														.string()
														.describe(
															'Deep link URL that should be opened when the push notification is clicked',
														),
												})
												.optional(),
											apns: z
												.strictObject({
													url: z
														.string()
														.describe(
															'Deep link URL that should be opened when the push notification is clicked',
														),
												})
												.optional(),
										})
										.describe('Deep link details')
										.optional(),
								})
								.describe('Options for the native push channel')
								.optional(),
						})
						.describe(
							'Configuration switches for specific channels. If a channel has a customBody as well as values in here, it will return a validation failure.',
						)
						.optional(),
					conversationId: identifier
						.describe(
							'Optional conversationId, used to correlate messages within the platform and on any external channels, if supported.',
						)
						.optional(),
					expiresOn: z
						.string()
						.describe(
							'Date/Time (in UTC, ISO 8601 format) that the should expire (if supported by the selected channel).',
						)
						.optional(),
					rules: z
						.array(z.string())
						.describe(
							'The channels to attempt for this message, in order of priority',
						),
					messageParts: z
						.array(
							z
								.strictObject({
									channels: z
										.array(z.string())
										.describe(
											'A list of channels to which this message part applies',
										)
										.optional(),
									name: z.string().describe('A name for the part').optional(),
									type: z
										.string()
										.describe('The mime type (if applicable) sof the part'),
									url: z
										.string()
										.describe('A url associated with the message part')
										.optional(),
									data: z.union([z.string(), settings]).optional(),
									size: z
										.number()
										.int()
										.describe('Size of the message part in bytes')
										.optional(),
								})
								.describe('Details of a single part that makes up a message'),
						)
						.describe(
							'(Additional) parts to be sent with the message, as native components where supported, or attachments / links.',
						)
						.optional(),
					requireOptIn: z
						.boolean()
						.describe(
							'If requireOptIn is set to true, the message will be rejected if the target profile has not opted-in to any of the specified channels',
						)
						.optional(),
				}),
			)
			.min(1),
	}),
	'messages.redact': z.strictObject({
		messageId: segment.describe('The id of the message'),
		redactSource: z
			.enum(['message', 'chat'])
			.describe('The source of the message redacting')
			.optional(),
	}),
	'messages.delete': z.strictObject({
		messageId: segment.describe('The id of the message'),
	}),
	'messageTemplates.list': z.strictObject({}),
	'messageTemplates.get': z.strictObject({
		templateId: segment.describe('The template id'),
		includeDeleted: z
			.boolean()
			.describe('Indicates whether deleted templates should be returned')
			.optional(),
	}),
	'messageTemplates.create': z.strictObject({
		id: identifier
			.describe(
				'The templates unique identifier, can only contain alpha numerics, hyphens and underscores',
			)
			.optional(),
		name: z
			.string()
			.describe(
				'The name of the template. In the absence of an id, the name will be stripped of invalid characters and used as the id',
			),
		description: z
			.string()
			.describe('The description of the template.')
			.optional(),
		messageParts: z.array(settings).min(1).describe('MessageParts'),
	}),
	'messageTemplates.update': z.strictObject({
		templateId: segment.describe('The template id'),
		name: z.string().describe('The name of the template'),
		description: z
			.string()
			.describe('The description of the template.')
			.optional(),
		messageParts: z.array(settings).min(1).describe('MessageParts'),
	}),
	'messageTemplates.delete': z.strictObject({
		templateId: segment.describe('The template id'),
	}),
	'profiles.list': z.strictObject({
		id: identifier.describe('The profile id to be retrieved').optional(),
		includeDevices: z
			.boolean()
			.describe(
				'Retrieves the device details associated with the profile, such as browsers and mobile devices',
			)
			.optional(),
		includeSessions: z
			.boolean()
			.describe(
				'Includes details of the App Messaging sessions that the profile has',
			)
			.optional(),
		fields: z
			.string()
			.describe(
				'Limits the fields returned by the query to one or more specific field names',
			)
			.optional(),
		includeDeleted: z
			.boolean()
			.describe('Includes deleted profiles in the result')
			.optional(),
		includeSystem: z
			.boolean()
			.describe('Includes system profiles in the result')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Limits the number of results returned')
			.optional(),
		skip: z.number().int().min(0).describe('Rows to skip').optional(),
	}),
	'profiles.get': z.strictObject({
		id: segment.describe('The id of the profile'),
		includeDeleted: z
			.boolean()
			.describe('Indicates whether deleted profiles should be returned')
			.optional(),
	}),
	'profiles.listMessages': z.strictObject({
		profileId: segment.describe('The id of the profile'),
		channelId: identifier
			.describe('The id of the channel the message was sent or received on')
			.optional(),
		direction: z
			.enum(['inbound', 'outbound'])
			.describe('The direction of the message')
			.optional(),
		from: z
			.string()
			.describe('The date (in UTC, ISO 8601 format) to query backwards from')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('Maximum number of results to return')
			.optional(),
	}),
	'profiles.export': z.strictObject({
		query: z
			.string()
			.describe(
				'See https://www.npmjs.com/package/mongo-querystring for export query syntax.',
			)
			.optional(),
		format: z
			.enum(['json', 'csv'])
			.describe('The format to export profile data in'),
		fields: z
			.array(z.string())
			.describe(
				'The list of fields to export, in order (only used for csv exports)',
			)
			.optional(),
		fieldSeparator: z
			.string()
			.describe(
				'The character to delimit each field (only used for csv exports)',
			)
			.optional(),
		includeHeaders: z
			.boolean()
			.describe(
				'Whether to include the field names as a header (only used for csv exports)',
			)
			.optional(),
	}),
	'profiles.create': z.strictObject({ profile: settings }),
	'profiles.update': z.strictObject({
		id: segment.describe('The id of the profile'),
		allowcreate: z
			.boolean()
			.describe(
				'Indicates whether this patch request create a new profile if there is no profile to patch',
			)
			.optional(),
		profile: settings,
	}),
	'profiles.updateMany': z.strictObject({ profiles: z.array(settings).min(1) }),
	'profiles.updateAndRemove': z.strictObject({
		id: segment.describe('The id of the profile'),
		deletes: z
			.array(z.string())
			.describe(
				'List of properties that should be deleted from profile during patch',
			),
		profile: settings,
	}),
	'profiles.restore': z.strictObject({
		id: segment.describe('The id of the profile'),
		undelete: z.boolean().optional(),
	}),
	'profiles.replace': z.strictObject({
		id: segment.describe('The id of the profile'),
		profile: settings,
	}),
	'profiles.delete': z.strictObject({
		id: segment.describe('The id of the profile'),
		forget: z
			.boolean()
			.describe(
				'Indicates whether this delete shoudl ripple out to all services to delete their data relating to the profile',
			)
			.optional(),
	}),
	'profiles.deleteMany': z.strictObject({
		id: z
			.array(identifier)
			.describe(
				'The ids of the profiles to delete, e.g. ?id=profile1&id=profile2',
			),
	}),
	'profiles.optIn': z.strictObject({
		id: segment.describe('The id of the profile'),
		channels: z.array(z.string()).min(1),
	}),
	'profiles.optOut': z.strictObject({
		id: segment.describe('The id of the profile'),
		channel: z.array(z.string()).describe('Channel to opt profile out'),
	}),
	'profiles.getDefaultOptIns': z.strictObject({}),
	'profiles.setPrimary': z.strictObject({
		id: segment.describe('The id of the profile'),
		linkedId: segment.describe('The id of the profile to link with'),
	}),
	'profiles.removePrimary': z.strictObject({
		id: segment.describe('The id of the profile'),
		linkedId: segment.describe('The id of the profile to link with'),
	}),
	'profiles.link': z.strictObject({
		id: segment.describe('The id of the profile'),
		linkedId: segment.describe('The id of the profile to link with'),
	}),
	'profiles.unlink': z.strictObject({
		id: segment.describe('The id of the profile'),
		linkedId: segment.describe('The id of the profile to link with'),
	}),
	'profiles.removeDevice': z.strictObject({
		apiSpaceId: segment.describe('The API space id'),
		id: segment.describe('The id of the profile'),
		deviceId: segment.describe('The id of the device'),
	}),
	'profiles.checkPush': z.strictObject({
		apiSpaceId: segment.describe('The API space id'),
		ids: z.array(z.string()).min(1),
	}),
	'sessions.get': z.strictObject({
		id: segment.describe('The id of the session to retrieve'),
	}),
	'sessions.end': z.strictObject({
		id: segment.describe('The ID of the session to delete'),
	}),
	'chats.list': z.strictObject({
		profileId: identifier
			.describe(
				'Indicates whether only chats the profile is a participant of should be returned',
			)
			.optional(),
		scope: z
			.enum(['profile', 'all'])
			.describe('The scope of the query.')
			.optional(),
		includeClosed: z
			.boolean()
			.describe('Indicates whether closed chats should be returned')
			.optional(),
		includeDeleted: z
			.boolean()
			.describe('Indicates whether deleted chats should be returned')
			.optional(),
		idsOnly: z
			.boolean()
			.describe('Indicates whether just the ids should be returned')
			.optional(),
	}),
	'chats.get': z.strictObject({
		chatId: segment.describe('The id of the chat'),
		includeDeleted: z
			.boolean()
			.describe('Indicates whether deleted chats should be returned')
			.optional(),
	}),
	'chats.listParticipants': z.strictObject({
		chatId: segment.describe('The id of the chat'),
	}),
	'chats.listMessages': z.strictObject({
		chatId: segment.describe('The id of the chat'),
		from: z
			.number()
			.int()
			.min(0)
			.describe('The event id to work backwards from')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('The number of messages to return'),
	}),
	'chats.listEvents': z.strictObject({
		chatId: segment.describe('The id of the chat'),
		from: z.number().int().min(0).describe('The event id to start from'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('The number of events to read forward'),
	}),
	'chats.create': z.strictObject({
		name: z.string().describe('The name of the chat'),
		description: z.string().describe('The description of the chat').optional(),
		teamId: identifier.describe('The id of the team owning this chat'),
		channelId: identifier.describe(
			'The id of the channel initiating this chat',
		),
		participants: z
			.array(
				z.strictObject({
					id: identifier.describe("The id of the chat participant's profile"),
					role: z
						.enum(['agent', 'participant'])
						.describe('The role of the chat participant')
						.optional(),
				}),
			)
			.optional(),
		context: z
			.strictObject({
				conversationId: identifier
					.describe(
						'Optional conversationId, used to correlated messages on the channel used for the chat',
					)
					.optional(),
			})
			.optional(),
	}),
	'chats.update': z
		.strictObject({
			chatId: segment.describe('The id of the chat'),
			name: z.string().describe('The name of the chat').optional(),
			description: z
				.string()
				.describe('The description of the chat')
				.optional(),
		})
		.refine((v) => v.name || v.description, {
			message: 'Pass a name or description',
		}),
	'chats.assign': z.strictObject({
		chatId: segment.describe('The id of the chat'),
		teamId: identifier.describe('The id of the team'),
		agentId: identifier
			.describe('The id of the agent to assign to (optional)')
			.optional(),
	}),
	'chats.setChannel': z.strictObject({
		chatId: segment.describe('The id of the chat'),
		channelId: identifier.describe(
			'Must be set to a configuration chat channel',
		),
	}),
	'chats.sendMessage': z.strictObject({
		chatId: segment.describe('The id of the chat'),
		from: z
			.strictObject({
				profileId: identifier.describe('The id of the profile to send from'),
				name: z.string().describe('Name to display').optional(),
			})
			.describe('Set of identifiers for the message sender.')
			.optional(),
		metadata: settings
			.describe('Custom metadata relating to the message')
			.optional(),
		parts: z
			.array(
				z
					.strictObject({
						name: z.string().describe('A name for the part').optional(),
						type: z
							.string()
							.describe('The mime type (if applicable) sof the part')
							.optional(),
						url: z
							.string()
							.describe('A url associated with the message part')
							.optional(),
						data: z
							.string()
							.describe(
								'String representation (e.g. base64) of the message part',
							)
							.optional(),
						size: z
							.number()
							.int()
							.describe('Size of the message part in bytes')
							.optional(),
					})
					.describe('Details of a single part that makes up the message'),
			)
			.min(1),
		alert: z
			.strictObject({
				title: z
					.string()
					.describe(
						'Title for the notification to send to all platforms. Note that this is ignored if any details are set in platforms',
					)
					.optional(),
				body: z
					.string()
					.describe(
						'Body for the notification to send to all platforms. Note that this is ignored if any details are set in platforms',
					)
					.optional(),
				platforms: z
					.strictObject({
						apns: z
							.strictObject({
								badge: z
									.number()
									.int()
									.describe('The value to display on the application badge')
									.optional(),
								sound: z
									.string()
									.describe(
										'The soundfile to play on the device when the notification arrived',
									)
									.optional(),
								alert: z
									.string()
									.describe(
										'The alert to display on the device when the notification arrives',
									)
									.optional(),
								payload: settings
									.describe('The payload to send to the device')
									.optional(),
							})
							.describe('The APNS details for the alert')
							.optional(),
						fcm: z
							.strictObject({
								collapse_key: z
									.string()
									.describe('The collapse key to send to FCM')
									.optional(),
								data: settings
									.describe('The payload to send to the device')
									.optional(),
								notification: z
									.strictObject({
										title: z
											.string()
											.describe('The title to display')
											.optional(),
										body: z.string().describe('The body to display').optional(),
										icon: z.string().describe('The icon to display').optional(),
									})
									.describe('Details of the notification to display')
									.optional(),
							})
							.describe('The FCM details for the alert')
							.optional(),
					})
					.describe(
						'The platform specific details for the alert. If specified, these are set verbatim and alert.title / alert.body values are ignored',
					)
					.optional(),
			})
			.describe(
				'Details of the alert to be displayed on receipt of the message',
			)
			.optional(),
		direction: z
			.enum(['inbound', 'outbound'])
			.describe('Indicates the direction of the message')
			.optional(),
		isAutomatedSend: z
			.boolean()
			.describe(
				'Indicates if a message was an automated send - will be ommitted from analytics',
			)
			.optional(),
	}),
	'chats.sendForm': z.strictObject({
		chatId: segment.describe('The id of the chat'),
		formTemplateId: identifier.describe(
			'The id of a template to base the form being sent on',
		),
	}),
	'chats.markMessages': z.strictObject({
		chatId: segment.describe('The id of the chat'),
		updates: z
			.array(
				z.strictObject({
					messageIds: z
						.array(identifier)
						.describe('A list of message ids being updated'),
					status: z
						.enum(['delivered', 'read'])
						.describe('The status to update each message to'),
					timestamp: z
						.string()
						.describe('The date of the status update in ISO 8601 format'),
				}),
			)
			.min(1),
	}),
	'chats.close': z.strictObject({
		chatId: segment.describe('The id of the chat'),
	}),
	'chats.closeWithMessage': z.strictObject({
		chatId: segment.describe('The id of the chat'),
	}),
	'chats.delete': z.strictObject({
		chatId: segment.describe('The id of the chat'),
	}),
	'chatSettings.get': z.strictObject({}),
	'chatSettings.getTeam': z.strictObject({
		teamId: segment.describe('The Team id'),
	}),
	'chatSettings.updateAppMessaging': z.strictObject({
		teamId: segment.describe('The Team id'),
		welcomeMessage: z
			.strictObject({
				timeout: z
					.number()
					.int()
					.describe('The welcome message timeout in seconds')
					.optional(),
				text: z.string().describe('The welcome message text').optional(),
			})
			.describe('The welcome message config')
			.optional(),
		replyAs: z
			.enum(['team', 'individual'])
			.describe('Indicates how replies should appear to the end user'),
	}),
	'chatSettings.updateTeam': z.strictObject({
		teamId: segment.describe('The Team id'),
		closeMessage: z
			.string()
			.describe('The chat close message assigned to the team')
			.optional(),
		avatarUrl: z
			.string()
			.describe('The avatar assigned to the team')
			.optional(),
		outOfHoursFormTemplateId: identifier
			.describe('The id of a form to send when out of hours')
			.optional(),
		outOfHoursMessage: z
			.string()
			.describe('The chat out of hours message assigned to the team')
			.optional(),
		outOfHoursMessageEnabled: z
			.boolean()
			.describe('define if out of hours message is enabled')
			.optional(),
	}),
	'chatSettings.deleteAppMessaging': z.strictObject({
		teamId: segment.describe('The Team ID'),
	}),
	'chatSettings.deleteTeamSettings': z.strictObject({
		teamId: segment.describe('The Team ID'),
	}),
	'chatSettings.deleteTeam': z.strictObject({
		teamId: segment.describe('The Team ID'),
	}),
	'presence.listAgents': z.strictObject({
		id: identifier.describe(
			'The id of a profile to retrieve presence settings for',
		),
		status: z
			.enum(['away', 'available', 'offline'])
			.describe('The current status of the profile')
			.optional(),
	}),
	'presence.listUsers': z.strictObject({
		id: identifier.describe(
			'The id of a profile to retrieve presence settings for',
		),
	}),
	'conversations.list': z.strictObject({
		scope: z
			.enum(['public', 'participant'])
			.describe(
				'Defines the scope of the conversations to be returned - either all public conversations,',
			)
			.optional(),
		profileId: identifier
			.describe(
				'Indicates whether only conversations the profile is a participant of should be returned',
			)
			.optional(),
		includeDeleted: z
			.boolean()
			.describe('Indicates whether deleted conversations should be returned')
			.optional(),
	}),
	'conversations.get': z.strictObject({
		conversationId: segment.describe('The id of the conversation'),
		includeDeleted: z
			.boolean()
			.describe('Indicates whether deleted conversations should be returned')
			.optional(),
	}),
	'conversations.listParticipants': z.strictObject({
		conversationId: segment.describe('The id of the conversation'),
	}),
	'conversations.listMessages': z.strictObject({
		conversationId: segment.describe('The id of the conversation'),
		from: z
			.number()
			.int()
			.min(0)
			.describe('The event id to work backwards from')
			.optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.describe('The number of messages to return'),
	}),
	'conversations.listEvents': z.strictObject({
		conversationId: segment.describe('The id of the conversation'),
		from: z.number().int().min(0).describe('The event id to start from'),
		limit: z
			.number()
			.int()
			.min(1)
			.describe('The number of events to read forward'),
	}),
	'conversations.create': z.strictObject({
		id: identifier.describe('The unique identifier of the conversation'),
		name: z.string().describe('The name of the conversation'),
		description: z
			.string()
			.describe('The description of the conversation')
			.optional(),
		roles: z
			.strictObject({
				owner: z.strictObject({
					canSend: z
						.boolean()
						.describe(
							'Determines whether the role assigned can send to the conversation',
						),
					canAddParticipants: z
						.boolean()
						.describe(
							'Determines whether the role assigned can add participants to the conversation',
						),
					canRemoveParticipants: z
						.boolean()
						.describe(
							'Determines whether the role assigned can remove participants from the conversation',
						),
				}),
				participant: z.strictObject({
					canSend: z
						.boolean()
						.describe(
							'Determines whether the role assigned can send to the conversation',
						),
					canAddParticipants: z
						.boolean()
						.describe(
							'Determines whether the role assigned can add participants to the conversation',
						),
					canRemoveParticipants: z
						.boolean()
						.describe(
							'Determines whether the role assigned can remove participants from the conversation',
						),
				}),
			})
			.describe('Describes the roles belonging to the conversation'),
		isPublic: z
			.boolean()
			.describe('Determines whether the conversation is publically visible'),
		participants: z
			.array(
				z.strictObject({
					id: identifier.describe(
						"The id of the conversation participant's profile",
					),
					role: z
						.enum(['owner', 'participant'])
						.describe('The role of the conversation participant')
						.optional(),
				}),
			)
			.optional(),
		messageScope: z
			.enum(['a2p', 'p2p'])
			.describe('Indicates if a conversation is A2P or P2P')
			.optional(),
	}),
	'conversations.update': z.strictObject({
		conversationId: segment.describe('The id of the conversation'),
		name: z.string().describe('The name of the conversation'),
		description: z
			.string()
			.describe('The description of the conversation')
			.optional(),
		roles: z
			.strictObject({
				owner: z.strictObject({
					canSend: z
						.boolean()
						.describe(
							'Determines whether the role assigned can send to the conversation',
						),
					canAddParticipants: z
						.boolean()
						.describe(
							'Determines whether the role assigned can add participants to the conversation',
						),
					canRemoveParticipants: z
						.boolean()
						.describe(
							'Determines whether the role assigned can remove participants from the conversation',
						),
				}),
				participant: z.strictObject({
					canSend: z
						.boolean()
						.describe(
							'Determines whether the role assigned can send to the conversation',
						),
					canAddParticipants: z
						.boolean()
						.describe(
							'Determines whether the role assigned can add participants to the conversation',
						),
					canRemoveParticipants: z
						.boolean()
						.describe(
							'Determines whether the role assigned can remove participants from the conversation',
						),
				}),
			})
			.describe('Describes the roles belonging to the conversation'),
	}),
	'conversations.delete': z.strictObject({
		conversationId: segment.describe('The id of the conversation'),
	}),
	'conversations.addParticipants': z.strictObject({
		conversationId: segment.describe('The id of the conversation'),
		participants: z
			.array(
				z.strictObject({
					id: identifier.describe(
						"The id of the conversation participant's profile",
					),
					role: z
						.enum(['owner', 'participant'])
						.describe('The role of the conversation participant')
						.optional(),
				}),
			)
			.min(1),
	}),
	'conversations.removeParticipants': z.strictObject({
		conversationId: segment.describe('The id of the conversation'),
		id: z
			.array(identifier)
			.describe(
				'The profile ids of participants to remove from the conversation',
			),
	}),
	'conversations.sendMessage': z.strictObject({
		conversationId: segment.describe('The id of the conversation'),
		from: z
			.strictObject({
				profileId: identifier.describe('The id of the profile to send from'),
				name: z.string().describe('Name to display').optional(),
			})
			.describe('Set of identifiers for the message sender.')
			.optional(),
		metadata: settings
			.describe('Custom metadata relating to the message')
			.optional(),
		parts: z
			.array(
				z
					.strictObject({
						name: z.string().describe('A name for the part').optional(),
						type: z
							.string()
							.describe('The mime type (if applicable) sof the part')
							.optional(),
						url: z
							.string()
							.describe('A url associated with the message part')
							.optional(),
						data: z
							.string()
							.describe(
								'String representation (e.g. base64) of the message part',
							)
							.optional(),
						size: z
							.number()
							.int()
							.describe('Size of the message part in bytes')
							.optional(),
					})
					.describe('Details of a single part that makes up the message'),
			)
			.min(1),
		alert: z
			.strictObject({
				title: z
					.string()
					.describe(
						'Title for the notification to send to all platforms. Note that this is ignored if any details are set in platforms',
					)
					.optional(),
				body: z
					.string()
					.describe(
						'Body for the notification to send to all platforms. Note that this is ignored if any details are set in platforms',
					)
					.optional(),
				platforms: z
					.strictObject({
						apns: z
							.strictObject({
								badge: z
									.number()
									.int()
									.describe('The value to display on the application badge')
									.optional(),
								sound: z
									.string()
									.describe(
										'The soundfile to play on the device when the notification arrived',
									)
									.optional(),
								alert: z
									.string()
									.describe(
										'The alert to display on the device when the notification arrives',
									)
									.optional(),
								payload: settings
									.describe('The payload to send to the device')
									.optional(),
							})
							.describe('The APNS details for the alert')
							.optional(),
						fcm: z
							.strictObject({
								collapse_key: z
									.string()
									.describe('The collapse key to send to FCM')
									.optional(),
								data: settings
									.describe('The payload to send to the device')
									.optional(),
								notification: z
									.strictObject({
										title: z
											.string()
											.describe('The title to display')
											.optional(),
										body: z.string().describe('The body to display').optional(),
										icon: z.string().describe('The icon to display').optional(),
									})
									.describe('Details of the notification to display')
									.optional(),
							})
							.describe('The FCM details for the alert')
							.optional(),
					})
					.describe(
						'The platform specific details for the alert. If specified, these are set verbatim and alert.title / alert.body values are ignored',
					)
					.optional(),
			})
			.describe(
				'Details of the alert to be displayed on receipt of the message',
			)
			.optional(),
		direction: z
			.enum(['inbound', 'outbound'])
			.describe(
				'Indicates the direction of the message (only applicable to a2p messages)',
			)
			.optional(),
	}),
	'conversations.markMessages': z.strictObject({
		conversationId: segment.describe('The id of the conversation'),
		updates: z
			.array(
				z.strictObject({
					messageIds: z
						.array(identifier)
						.describe('A list of message ids being updated'),
					status: z
						.enum(['delivered', 'read'])
						.describe('The status to update each message to'),
					timestamp: z
						.string()
						.describe('The date of the status update in ISO 8601 format'),
				}),
			)
			.min(1),
	}),
	'inboundRules.list': z.strictObject({}),
	'inboundRules.get': z.strictObject({
		messageRulesId: segment.describe('The message rule id'),
	}),
	'inboundRules.create': z.strictObject({
		channel: z
			.enum(['sms', 'fbMessenger', 'appMessaging', 'email', 'whatsApp', 'rcs'])
			.describe('Type of channel'),
		inbound: z
			.string()
			.describe(
				"Inbound message identifier - number, profile id, fb page name. Use a value of '*' for matching any",
			)
			.optional(),
		keyword: z
			.string()
			.describe(
				'Comma delimited keyword(s) that we are going to search for in the message',
			)
			.optional(),
		action: z
			.enum(['startChat', 'replyMessage', 'profileUpdate'])
			.describe('Type of action to take after successful match'),
		actionData: z
			.strictObject({
				chatTeamId: identifier
					.describe(
						'If action is startChat specify team id which should have this chat assigned',
					)
					.optional(),
				messageParts: z
					.array(
						z
							.strictObject({
								name: z.string().describe('A name for the part').optional(),
								type: z
									.string()
									.describe('The mime type (if applicable) sof the part'),
								url: z
									.string()
									.describe('A url associated with the message part')
									.optional(),
								data: z
									.string()
									.describe(
										'String representation (e.g. base64) of the message part',
									)
									.optional(),
								size: z
									.number()
									.int()
									.describe('Size of the message part in bytes')
									.optional(),
							})
							.describe('Details of a single part that makes up a message'),
					)
					.describe(
						'Additional message parts / attachments. If action is set to replayMessage',
					)
					.optional(),
				profileUpdate: z
					.array(
						z
							.strictObject({
								propertyName: z
									.string()
									.describe('A name of the property')
									.optional(),
								propertyValue: z
									.string()
									.describe('A value of the property after change')
									.optional(),
							})
							.describe('Single profile change'),
					)
					.describe(
						'If action is set to profileUpdate gives list of profile changes.',
					)
					.optional(),
			})
			.describe('Defines options for picked action')
			.optional(),
	}),
	'inboundRules.update': z.strictObject({
		messageRulesId: segment.describe('The message rule id'),
		channel: z
			.enum(['sms', 'fbMessenger', 'appMessaging', 'email', 'whatsApp', 'rcs'])
			.describe('Type of channel')
			.optional(),
		inbound: z
			.string()
			.describe(
				"Inbound message identifier - number, profile id, fb page name. Use a value of '*' for matching any",
			)
			.optional(),
		keyword: z
			.string()
			.describe(
				'Comma delimited keyword(s) that we are going to search for in the message',
			)
			.optional(),
		action: z
			.enum(['startChat', 'replyMessage', 'profileUpdate'])
			.describe('Type of action to take after successful match')
			.optional(),
		actionData: z
			.strictObject({
				chatTeamId: identifier
					.describe(
						'If action is startChat specify team id which should have this chat assigned',
					)
					.optional(),
				messageParts: z
					.array(
						z
							.strictObject({
								name: z.string().describe('A name for the part').optional(),
								type: z
									.string()
									.describe('The mime type (if applicable) sof the part'),
								url: z
									.string()
									.describe('A url associated with the message part')
									.optional(),
								data: z
									.string()
									.describe(
										'String representation (e.g. base64) of the message part',
									)
									.optional(),
								size: z
									.number()
									.int()
									.describe('Size of the message part in bytes')
									.optional(),
							})
							.describe('Details of a single part that makes up a message'),
					)
					.describe(
						'Additional message parts / attachments. If action is set to replayMessage',
					)
					.optional(),
				profileUpdate: z
					.array(
						z
							.strictObject({
								propertyName: z
									.string()
									.describe('A name of the property')
									.optional(),
								propertyValue: z
									.string()
									.describe('A value of the property after change')
									.optional(),
							})
							.describe('Single profile change'),
					)
					.describe(
						'If action is set to profileUpdate gives list of profile changes.',
					)
					.optional(),
			})
			.describe('Defines options for picked action')
			.optional(),
	}),
	'inboundRules.delete': z.strictObject({
		messageRulesId: segment.describe('The message rule id'),
	}),
	'content.upload': z.strictObject({
		file: FileInputSchema.describe('The file, as a link, a file ID or base64'),
	}),
	'content.get': z.strictObject({
		fileId: segment.describe('The id of the file'),
	}),
	'content.delete': z.strictObject({
		fileId: segment.describe('The id of the file'),
	}),
	'whatsapp.listNumbers': z.strictObject({
		includeDeleted: z
			.boolean()
			.describe('Indicates whether deleted channels should be returned.')
			.optional(),
		configurationStatus: z
			.string()
			.describe(
				'Indicates the current configuration status of the configurations to be returned.',
			)
			.optional(),
		wabaIds: z
			.array(identifier)
			.describe('The list of wabaIds to filter by')
			.optional(),
		phoneNumbers: z
			.array(z.string())
			.describe(
				'An array of phone numbers for which to to filter by. If not provided, all phone numbers added to the WABA are included',
			)
			.optional(),
	}),
	'whatsapp.getNumber': z.strictObject({
		phoneNumber: segment.describe(
			'A WhatsApp-registered number in E164 format associated with a WhatsApp Business Messaging account.',
		),
	}),
	'whatsapp.addNumber': z.strictObject({
		phoneNumberId: identifier.describe('Originator phone number id.'),
		wabaId: identifier.describe('WhatsApp Business account id.'),
	}),
	'whatsapp.registerNumber': z.strictObject({
		phoneNumber: segment.describe(
			'A WhatsApp-registered number in E164 format associated with a WhatsApp Business Messaging account.',
		),
	}),
	'whatsapp.removeNumber': z.strictObject({
		phoneNumber: segment.describe(
			'A WhatsApp-registered number in E164 format associated with a WhatsApp Business Messaging account.',
		),
	}),
	'whatsapp.listTemplates': z.strictObject({
		wabaId: segment.describe(
			'The unique WhatsApp Business Account (WABA) identifier.',
		),
	}),
	'whatsapp.getTemplate': z.strictObject({
		wabaId: segment.describe(
			'The unique WhatsApp Business Account (WABA) identifier.',
		),
		templateId: segment.describe('The unique WhatsApp template identifier.'),
	}),
	'phoneValidation.check': z.strictObject({
		phoneNumber: z
			.string()
			.describe(
				"Number of phone to validate. This can be in local format if the 'country' parameter is also supplied.",
			),
		countryCode: z
			.string()
			.describe(
				'Optional ISO 3166-1 alpha-2 or aplha-3 country code in CAPITALS. You must provide this if the number is in local format.',
			)
			.optional(),
	}),
	'phoneValidation.list': z.strictObject({}),
	'phoneValidation.start': z.strictObject({
		file: FileInputSchema.describe('CSV file with the phone numbers'),
		separator: z
			.enum(['comma', 'semicolon', 'tab'])
			.describe('The separator used between fields in the CSV.'),
		country: z
			.string()
			.describe(
				'The country for the bulk validation in ISO 3166-1 alpha-3 format.',
			),
		isHeader: z.boolean().describe('`true` if the CSV file has a header row.'),
		isInternational: z
			.boolean()
			.describe(
				'`true` if all numbers in the file are in international format.',
			),
		phoneField: z
			.string()
			.describe(
				'The name of the field that contains the mobile number to be validated.',
			),
	}),
	'phoneValidation.get': z.strictObject({
		jobId: segment.describe(
			'The unqiue job identifier for the async bulk phone number validation',
		),
	}),
	'phoneValidation.getResult': z.strictObject({
		jobId: segment.describe(
			'The unqiue job identifier for the async bulk phone number validation',
		),
	}),
	'analytics.getChats': z.strictObject({
		from: z
			.string()
			.describe('The date time to query from in ISO 8601 format UTC'),
		to: z
			.string()
			.describe(
				'The date time to query up to (but not including) in ISO 8601 format UTC',
			),
		by: z
			.array(
				z.enum(['hour', 'day', 'month', 'year', 'alltime', 'team', 'agent']),
			)
			.describe(
				'The aggregation criteria. Can be one time based value and any combination of non time values',
			)
			.optional(),
		timezone: z
			.string()
			.describe(
				'The localtimezone to report the data out for if not specified, UTC is defaulted',
			)
			.optional(),
		teamId: identifier
			.describe('The id of the team to retrieve analytics for')
			.optional(),
		agentId: identifier
			.describe('The id of the agent to retrieve analytics for')
			.optional(),
	}),
	'analytics.getLiveChats': z.strictObject({
		teamId: identifier
			.describe('The id of the team to retrieve analytics for')
			.optional(),
		by: z
			.array(z.enum(['team', 'agent']))
			.describe('The aggregation criteria')
			.optional(),
	}),
	'analytics.getConversationMessages': z.strictObject({
		from: z
			.string()
			.describe('The date time to query from in ISO 8601 format UTC'),
		to: z
			.string()
			.describe(
				'The date time to query up to (but not including) in ISO 8601 format UTC',
			),
		by: z
			.enum(['hour', 'day', 'month', 'year'])
			.describe('The time period to aggregate by')
			.optional(),
		timezone: z
			.string()
			.describe(
				'The localtimezone to report the data out for if not specified, UTC is defaulted',
			)
			.optional(),
	}),
	'analytics.getMessages': z.strictObject({
		from: z
			.string()
			.describe('The date time to query from in ISO 8601 format UTC'),
		to: z
			.string()
			.describe(
				'The date time to query up to (but not including) in ISO 8601 format UTC',
			),
		by: z
			.array(
				z.enum([
					'hour',
					'day',
					'month',
					'year',
					'alltime',
					'system',
					'recipientCountryCode',
				]),
			)
			.describe('The time period to aggregate by')
			.optional(),
		system: z
			.array(z.enum(['api', 'broadcast', 'chat']))
			.describe('The system that triggered an analytical event')
			.optional(),
		timezone: z
			.string()
			.describe(
				'The localtimezone to report the data out for if not specified, UTC is defaulted',
			)
			.optional(),
	}),
	'analytics.getDeliveryTimes': z.strictObject({
		from: z
			.string()
			.describe('The date time to query from in ISO 8601 format UTC'),
		to: z
			.string()
			.describe(
				'The date time to query up to (but not including) in ISO 8601 format UTC',
			),
		by: z
			.array(
				z.enum([
					'hour',
					'day',
					'month',
					'year',
					'alltime',
					'system',
					'recipientCountryCode',
				]),
			)
			.describe('The time period to aggregate by')
			.optional(),
		system: z
			.array(z.enum(['api', 'broadcast', 'chat']))
			.describe('The system that triggered an analytical event')
			.optional(),
		timezone: z
			.string()
			.describe(
				'The localtimezone to report the data out for if not specified, UTC is defaulted',
			)
			.optional(),
	}),
	'analytics.getSessions': z.strictObject({
		from: z
			.string()
			.describe('The date time to query from in ISO 8601 format UTC'),
		to: z
			.string()
			.describe(
				'The date time to query up to (but not including) in ISO 8601 format UTC',
			),
		by: z
			.enum(['hour', 'day', 'month', 'year'])
			.describe('The time period to aggregate by')
			.optional(),
		timezone: z
			.string()
			.describe(
				'The localtimezone to report the data out for if not specified, UTC is defaulted',
			)
			.optional(),
	}),
	'analytics.getInboundSms': z.strictObject({
		from: z
			.string()
			.describe('The date time to query from in ISO 8601 format UTC'),
		to: z
			.string()
			.describe(
				'The date time to query up to (but not including) in ISO 8601 format UTC',
			),
		by: z
			.enum(['hour', 'day', 'month', 'year'])
			.describe('The time period to aggregate by')
			.optional(),
	}),
	'analytics.getOutboundSms': z.strictObject({
		from: z
			.string()
			.describe('The date time to query from in ISO 8601 format UTC'),
		to: z
			.string()
			.describe(
				'The date time to query up to (but not including) in ISO 8601 format UTC',
			),
		by: z
			.enum(['hour', 'day', 'month', 'year'])
			.describe('The time period to aggregate by')
			.optional(),
	}),
	'analytics.getSmsClicks': z.strictObject({
		from: z
			.string()
			.describe('The date time to query from in ISO 8601 format UTC'),
		to: z
			.string()
			.describe(
				'The date time to query up to (but not including) in ISO 8601 format UTC',
			),
		by: z
			.enum(['hour', 'day', 'month', 'year'])
			.describe('The time period to aggregate by')
			.optional(),
	}),
	'analytics.getSmsVerifications': z.strictObject({
		from: z
			.string()
			.describe('The date time to query from in ISO 8601 format UTC'),
		to: z
			.string()
			.describe(
				'The date time to query up to (but not including) in ISO 8601 format UTC',
			),
		by: z
			.enum(['hour', 'day', 'month', 'year'])
			.describe('The time period to aggregate by')
			.optional(),
	}),
	'analytics.getWhatsappConversations': z.strictObject({
		wabaIds: z
			.array(identifier)
			.describe(
				'The ids of the WhatsApp Business Account to get conversation analytics for',
			)
			.optional(),
		to: z
			.string()
			.describe(
				'The date time to query up to (but not including) in ISO 8601 format UTC',
			),
		from: z
			.string()
			.describe('The date time to query from in ISO 8601 format UTC'),
		by: z
			.enum(['half_hour', 'daily', 'monthly'])
			.describe('The time period to aggregate by')
			.optional(),
		phoneNumbers: z
			.array(z.string())
			.describe(
				'An array of phone numbers for which to retrieve analytics. If not provided, all phone numbers added to the WABA are included',
			)
			.optional(),
		conversationCategories: z
			.array(z.enum(['marketing', 'utility', 'authentication', 'service']))
			.describe(
				'A list of conversation categories. If not provided, results for all conversation categories are retrieved.',
			)
			.optional(),
		dimensions: z
			.array(
				z.enum([
					'conversation_category',
					'conversation_direction',
					'conversation_type',
					'country',
					'phone',
				]),
			)
			.describe(
				'A list of breakdowns to apply to metrics. If not provided, results are retrieved without any breakdowns',
			)
			.optional(),
	}),
	'analytics.getWhatsappUsage': z.strictObject({
		wabaIds: z
			.array(identifier)
			.describe(
				'The ids of the WhatsApp Business Account to get conversation analytics for',
			)
			.optional(),
	}),
	'webhooks.list': z.strictObject({
		includeDeleted: z
			.boolean()
			.describe(
				'Indicates whether deleted webhooks should be returned, default is `false` only active webhook configurations.',
			)
			.optional(),
	}),
	'webhooks.get': z.strictObject({
		webhookId: segment.describe('The webhook id'),
		includeDeleted: z
			.boolean()
			.describe('Indicates whether deleted webhooks should be returned')
			.optional(),
	}),
	'webhooks.listEvents': z.strictObject({
		includeSchemas: z
			.boolean()
			.describe(
				'When set to true, schema information for each event will also be returned',
			)
			.optional(),
	}),
	'webhooks.listEventGroups': z.strictObject({}),
	'webhooks.create': z.strictObject({
		name: z.string().describe('The name of the webhook configuration'),
		url: z.string().describe('The target url of the webhook'),
		secret: z
			.string()
			.describe('The secret used to create HMAC secure hash')
			.optional(),
		subscriptions: z
			.array(
				z.strictObject({
					type: z.string().describe('type of event').optional(),
					filters: z
						.array(
							z.strictObject({
								name: z.string().describe('name of filter').optional(),
								value: z.string().describe('value to watch').optional(),
							}),
						)
						.describe('Array of used filters')
						.optional(),
				}),
			)
			.min(1)
			.describe('Events for webhook'),
		batch: z
			.boolean()
			.describe('Whether to use event batching, or send single events')
			.optional(),
		maxBatchSize: z
			.number()
			.min(1)
			.max(500)
			.describe('Maximum number of events to batch before it is sent')
			.optional(),
		batchTimeout: z
			.number()
			.min(1)
			.max(60)
			.describe('Maximum duration in seconds to wait before a batch is sent')
			.optional(),
	}),
	'webhooks.update': z.strictObject({
		webhookId: segment.describe('The webhook id'),
		name: z.string().describe('The name of the webhook configuration'),
		url: z.string().describe('The target url of the webhook'),
		secret: z
			.string()
			.describe('The secret used to create HMAC secure hash')
			.optional(),
		subscriptions: z
			.array(
				z.strictObject({
					type: z.string().describe('type of event').optional(),
					filters: z
						.array(
							z.strictObject({
								name: z.string().describe('name of filter').optional(),
								value: z.string().describe('value to watch').optional(),
							}),
						)
						.describe('Array of used filters')
						.optional(),
				}),
			)
			.min(1)
			.describe('Events for webhook'),
		batch: z
			.boolean()
			.describe('Whether to use event batching, or send single events')
			.optional(),
		maxBatchSize: z
			.number()
			.min(1)
			.max(500)
			.describe('Maximum number of events to batch before it is sent')
			.optional(),
		batchTimeout: z
			.number()
			.min(1)
			.max(60)
			.describe('Maximum duration in seconds to wait before a batch is sent')
			.optional(),
	}),
	'webhooks.delete': z.strictObject({
		webhookId: segment.describe('The webhook id'),
	}),
} as const;

export const dotdigitalEndpointOutputSchemas = {
	'account.get': z.looseObject({
		id: value,
		properties: z
			.array(
				z.looseObject({
					name: text.nullish(),
					type: text.nullish(),
					value: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'account.getServerTime': z.string(),
	'account.emptyRecycleBin': z.null(),
	'contacts.list': z.looseObject({
		_links: PaginationLinks.nullish(),
		_items: z.array(Contact),
	}),
	'contacts.get': ContactReply,
	'contacts.create': ContactReply,
	'contacts.createWithSubscriptions': ContactReply,
	'contacts.update': ContactReply,
	'contacts.updateSubscriptions': ContactReply,
	'contacts.replace': ContactReply,
	'contacts.delete': z.looseObject({ contactId: ContactId }),
	'contacts.deleteMany': z.looseObject({ deleteId: value }),
	'contacts.getDeletion': z.looseObject({
		deleteId: value,
		status: text.nullish(),
		summary: z
			.looseObject({
				requestedContacts: numeric.nullish(),
				deletedContacts: numeric.nullish(),
				unknownContacts: numeric.nullish(),
				invalidEntries: numeric.nullish(),
			})
			.nullish(),
		deleted: z.array(ContactIdentifier).nullish(),
		failures: z
			.array(
				z.looseObject({
					identifier: ContactIdentifier.nullish(),
					failures: z
						.array(
							z.looseObject({
								failureCode: text.nullish(),
								description: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.import': z.looseObject({ importId: value }),
	'contacts.getImport': z.looseObject({
		importId: value,
		status: text.nullish(),
		summary: z
			.looseObject({
				newContacts: numeric.nullish(),
				updatedContacts: numeric.nullish(),
				globallySuppressed: numeric.nullish(),
				invalidEntries: numeric.nullish(),
				duplicateIdentifiers: numeric.nullish(),
			})
			.nullish(),
		created: z.array(ContactReference).nullish(),
		updated: z.array(ContactReference).nullish(),
		failures: z
			.array(
				z.looseObject({
					contactId: ContactId.nullish(),
					matchIdentifier: text.nullish(),
					identifiers: Identifiers.nullish(),
					failures: z
						.array(
							z.looseObject({
								failureCode: text.nullish(),
								description: text.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.getImportFaults': FileOutputSchema,
	'contacts.unsubscribe': z.looseObject({
		suppressedContact: z
			.looseObject({
				id: value.nullish(),
				email: text.nullish(),
				optInType: text.nullish(),
				emailType: text.nullish(),
				dataFields: z.unknown().nullish(),
				status: text.nullish(),
			})
			.nullish(),
		dateRemoved: text.nullish(),
		reason: text.nullish(),
	}),
	'contacts.suppress': z.looseObject({
		suppressed: z
			.array(z.looseObject({ id: value.nullish(), email: text.nullish() }))
			.nullish(),
		notFound: z
			.array(z.looseObject({ id: value.nullish(), email: text.nullish() }))
			.nullish(),
	}),
	'contacts.resubscribe': z.looseObject({
		contact: z
			.looseObject({
				id: value.nullish(),
				email: text.nullish(),
				optInType: text.nullish(),
				emailType: text.nullish(),
				dataFields: z.unknown().nullish(),
				status: text.nullish(),
			})
			.nullish(),
		status: text.nullish(),
	}),
	'contacts.resubscribeWithoutConfirmation': z.looseObject({
		contact: z
			.looseObject({
				id: value.nullish(),
				email: text.nullish(),
				optInType: text.nullish(),
				emailType: text.nullish(),
				dataFields: z.unknown().nullish(),
				status: text.nullish(),
			})
			.nullish(),
		status: text.nullish(),
	}),
	'contacts.listSuppressed': z.array(
		z.looseObject({
			suppressedContact: z
				.looseObject({
					id: value.nullish(),
					email: text.nullish(),
					optInType: text.nullish(),
					emailType: text.nullish(),
					dataFields: z.unknown().nullish(),
					status: text.nullish(),
				})
				.nullish(),
			dateRemoved: text.nullish(),
			reason: text.nullish(),
		}),
	),
	'contacts.listUnsubscribed': z.array(
		z.looseObject({
			suppressedContact: z
				.looseObject({
					id: value.nullish(),
					email: text.nullish(),
					optInType: text.nullish(),
					emailType: text.nullish(),
					dataFields: z.unknown().nullish(),
					status: text.nullish(),
				})
				.nullish(),
			dateRemoved: text.nullish(),
			reason: text.nullish(),
		}),
	),
	'contacts.getSubscriptions': z.looseObject({
		contact: z
			.looseObject({
				id: value.nullish(),
				email: text.nullish(),
				optInType: text.nullish(),
				emailType: text.nullish(),
				dataFields: z.unknown().nullish(),
				status: text.nullish(),
			})
			.nullish(),
		marketingPreferenceOptIns: z
			.array(
				z.looseObject({
					marketingPreferenceId: value.nullish(),
					addressBookId: value.nullish(),
					isOptedIn: flag.nullish(),
					dateModifed: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'contacts.listPreferences': z.array(
		z.looseObject({
			id: value.nullish(),
			publicName: text.nullish(),
			privateName: text.nullish(),
			isPreference: flag.nullish(),
			order: text.nullish(),
			isPublic: flag.nullish(),
			categoryId: value.nullish(),
			preferenceCount: numeric.nullish(),
			created: text.nullish(),
			lastModified: text.nullish(),
			preferences: z
				.array(
					z.looseObject({
						id: value.nullish(),
						publicName: text.nullish(),
						privateName: text.nullish(),
						isPreference: flag.nullish(),
						order: text.nullish(),
						isPublic: flag.nullish(),
						categoryId: value.nullish(),
						preferenceCount: numeric.nullish(),
						created: text.nullish(),
						lastModified: text.nullish(),
						isOptedIn: flag.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'contacts.setPreferences': z.looseObject({ value: text.nullish() }),
	'contacts.listByPreference': z.array(
		z.looseObject({ id: value.nullish(), email: text.nullish() }),
	),
	'contacts.listPreferenceChanges': z.array(
		z.looseObject({
			contact: z
				.looseObject({
					id: value.nullish(),
					email: text.nullish(),
					optInType: text.nullish(),
					emailType: text.nullish(),
					dataFields: z.unknown().nullish(),
					status: text.nullish(),
				})
				.nullish(),
			marketingPreferenceOptIns: z
				.array(
					z.looseObject({
						marketingPreferenceId: value.nullish(),
						addressBookId: value.nullish(),
						isOptedIn: flag.nullish(),
						dateModifed: text.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'contacts.listScores': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			dateModified: text.nullish(),
			scoreLabel: text.nullish(),
			score: numeric.nullish(),
			engagement: numeric.nullish(),
			suitability: numeric.nullish(),
		}),
	),
	'contacts.listScoreChanges': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			dateModified: text.nullish(),
			scoreLabel: text.nullish(),
			score: numeric.nullish(),
			engagement: numeric.nullish(),
			suitability: numeric.nullish(),
		}),
	),
	'contacts.getScore': z.looseObject({
		contactId: value,
		email: text.nullish(),
		dateModified: text.nullish(),
		scoreLabel: text.nullish(),
		score: numeric.nullish(),
		engagement: numeric.nullish(),
		suitability: numeric.nullish(),
	}),
	'customIdentifiers.list': z.array(CustomIdentifier),
	'customIdentifiers.create': CustomIdentifier,
	'customIdentifiers.delete': z.null(),
	'dataFields.list': z.array(
		z.looseObject({
			name: text.nullish(),
			type: text.nullish(),
			visibility: text.nullish(),
			defaultValue: flag.nullish(),
		}),
	),
	'dataFields.create': z.looseObject({
		name: text.nullish(),
		type: text.nullish(),
		visibility: text.nullish(),
		defaultValue: z.unknown().nullish(),
	}),
	'dataFields.createPublic': z.looseObject({
		name: text.nullish(),
		type: text.nullish(),
		visibility: text.nullish(),
		defaultValue: z.unknown().nullish(),
	}),
	'dataFields.delete': z.looseObject({
		dependencies: z.array(text).nullish(),
		result: flag.nullish(),
	}),
	'lists.list': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			visibility: text.nullish(),
			contacts: numeric.nullish(),
		}),
	),
	'lists.listPublic': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			visibility: text.nullish(),
			contacts: numeric.nullish(),
		}),
	),
	'lists.listPrivate': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			visibility: text.nullish(),
			contacts: numeric.nullish(),
		}),
	),
	'lists.get': z.looseObject({
		id: value,
		name: text.nullish(),
		visibility: text.nullish(),
		contacts: numeric.nullish(),
	}),
	'lists.create': z.looseObject({
		id: value,
		name: text.nullish(),
		visibility: text.nullish(),
		contacts: numeric.nullish(),
	}),
	'lists.update': z.looseObject({
		id: value,
		name: text.nullish(),
		visibility: text.nullish(),
		contacts: numeric.nullish(),
	}),
	'lists.setVisibility': z.looseObject({
		id: value,
		name: text.nullish(),
		visibility: text.nullish(),
		contacts: numeric.nullish(),
	}),
	'lists.delete': z.null(),
	'lists.listCampaigns': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			subject: text.nullish(),
			fromName: text.nullish(),
			fromAddress: z
				.looseObject({ id: value.nullish(), email: text.nullish() })
				.nullish(),
			htmlContent: z.unknown().nullish(),
			plainTextContent: z.unknown().nullish(),
			replyAction: text.nullish(),
			replyToAddress: text.nullish(),
			isSplitTest: flag.nullish(),
			status: text.nullish(),
		}),
	),
	'lists.listUnsubscribed': z.array(
		z.looseObject({
			suppressedContact: z
				.looseObject({
					id: value.nullish(),
					email: text.nullish(),
					optInType: text.nullish(),
					emailType: text.nullish(),
					dataFields: z.unknown().nullish(),
					status: text.nullish(),
				})
				.nullish(),
			dateRemoved: text.nullish(),
			reason: text.nullish(),
		}),
	),
	'lists.unsubscribeContact': z.looseObject({
		suppressedContact: z
			.looseObject({
				id: value.nullish(),
				email: text.nullish(),
				optInType: text.nullish(),
				emailType: text.nullish(),
				dataFields: z.unknown().nullish(),
				status: text.nullish(),
			})
			.nullish(),
		dateRemoved: text.nullish(),
		reason: text.nullish(),
	}),
	'lists.resubscribeContact': z.looseObject({
		contact: z
			.looseObject({
				id: value.nullish(),
				email: text.nullish(),
				optInType: text.nullish(),
				emailType: text.nullish(),
				dataFields: z.unknown().nullish(),
				status: text.nullish(),
			})
			.nullish(),
		status: text.nullish(),
	}),
	'lists.resubscribeContactWithoutConfirmation': z.looseObject({
		contact: z
			.looseObject({
				id: value.nullish(),
				email: text.nullish(),
				optInType: text.nullish(),
				emailType: text.nullish(),
				dataFields: z.unknown().nullish(),
				status: text.nullish(),
			})
			.nullish(),
		status: text.nullish(),
	}),
	'lists.removeContact': z.null(),
	'lists.removeContacts': z.looseObject({ id: value, status: text.nullish() }),
	'lists.removeAllContacts': z.looseObject({
		id: value,
		status: text.nullish(),
	}),
	'lists.listContactsByPreference': z.array(
		z.looseObject({ id: value.nullish(), email: text.nullish() }),
	),
	'lists.listPreferenceChanges': z.array(
		z.looseObject({
			contact: z
				.looseObject({
					id: value.nullish(),
					email: text.nullish(),
					optInType: text.nullish(),
					emailType: text.nullish(),
					dataFields: z.unknown().nullish(),
					status: text.nullish(),
				})
				.nullish(),
			marketingPreferenceOptIns: z
				.array(
					z.looseObject({
						marketingPreferenceId: value.nullish(),
						addressBookId: value.nullish(),
						isOptedIn: flag.nullish(),
						dateModifed: text.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'lists.listScores': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			dateModified: text.nullish(),
			scoreLabel: text.nullish(),
			score: numeric.nullish(),
			engagement: numeric.nullish(),
			suitability: numeric.nullish(),
		}),
	),
	'segments.list': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			contacts: numeric.nullish(),
		}),
	),
	'segments.refresh': z.looseObject({ id: value, status: text.nullish() }),
	'segments.getRefresh': z.looseObject({ id: value, status: text.nullish() }),
	'preferences.list': z.array(
		z.looseObject({
			id: value.nullish(),
			publicName: text.nullish(),
			privateName: text.nullish(),
			isPreference: flag.nullish(),
			order: text.nullish(),
			isPublic: flag.nullish(),
			categoryId: value.nullish(),
			preferenceCount: numeric.nullish(),
			created: text.nullish(),
			lastModified: text.nullish(),
			preferences: z
				.array(
					z.looseObject({
						id: value.nullish(),
						publicName: text.nullish(),
						privateName: text.nullish(),
						isPreference: flag.nullish(),
						order: text.nullish(),
						isPublic: flag.nullish(),
						categoryId: value.nullish(),
						preferenceCount: numeric.nullish(),
						created: text.nullish(),
						lastModified: text.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'preferences.listChanges': z.array(
		z.looseObject({
			id: value.nullish(),
			publicName: text.nullish(),
			privateName: text.nullish(),
			isPreference2: flag.nullish(),
			order: text.nullish(),
			isPublic: flag.nullish(),
			categoryId: value.nullish(),
			preferenceCount: numeric.nullish(),
			created: text.nullish(),
			lastModified: text.nullish(),
			preferences: z
				.array(
					z.looseObject({
						id: value.nullish(),
						publicName: text.nullish(),
						privateName: text.nullish(),
						isPreference: flag.nullish(),
						order: text.nullish(),
						isPublic: flag.nullish(),
						categoryId: value.nullish(),
						preferenceCount: numeric.nullish(),
						created: text.nullish(),
						lastModified: text.nullish(),
					}),
				)
				.nullish(),
			isPreference: flag.nullish(),
		}),
	),
	'preferences.create': z.looseObject({
		id: value,
		publicName: text.nullish(),
		privateName: text.nullish(),
		isPreference: flag.nullish(),
		order: text.nullish(),
		isPublic: flag.nullish(),
		categoryId: value.nullish(),
		preferenceCount: numeric.nullish(),
		created: text.nullish(),
		lastModified: text.nullish(),
		preferences: z
			.array(
				z.looseObject({
					id: value.nullish(),
					publicName: text.nullish(),
					privateName: text.nullish(),
					isPreference: flag.nullish(),
					order: text.nullish(),
					isPublic: flag.nullish(),
					categoryId: value.nullish(),
					preferenceCount: numeric.nullish(),
					created: text.nullish(),
					lastModified: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'preferences.update': z.looseObject({
		id: value,
		publicName: text.nullish(),
		privateName: text.nullish(),
		isPreference: flag.nullish(),
		order: text.nullish(),
		isPublic: flag.nullish(),
		categoryId: value.nullish(),
		preferenceCount: numeric.nullish(),
		created: text.nullish(),
		lastModified: text.nullish(),
		preferences: z
			.array(
				z.looseObject({
					id: value.nullish(),
					publicName: text.nullish(),
					privateName: text.nullish(),
					isPreference: flag.nullish(),
					order: text.nullish(),
					isPublic: flag.nullish(),
					categoryId: value.nullish(),
					preferenceCount: numeric.nullish(),
					created: text.nullish(),
					lastModified: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'preferences.createCategory': z.record(z.string(), z.unknown()),
	'preferences.setVisibility': z.record(z.string(), z.unknown()),
	'preferences.delete': z.string(),
	'insightData.listCollections': z.array(CollectionSummary),
	'insightData.listAccountCollections': z.array(CollectionSummary),
	'insightData.listContactCollections': z.array(CollectionSummary),
	'insightData.getSchema': z.looseObject({
		collectionName: text,
		collectionType: text.nullish(),
		schema: z.union([settings, z.array(settings)]).nullish(),
	}),
	'insightData.createCollection': z.null(),
	'insightData.deleteCollection': AsyncJobIdReply,
	'insightData.emptyCollection': AsyncJobIdReply,
	'insightData.import': z.looseObject({ importId: value }),
	'insightData.getImport': z.looseObject({
		importId: value,
		status: text.nullish(),
		collectionName: CollectionName.nullish(),
		summary: z
			.looseObject({
				totalRecords: numeric.nullish(),
				totalImported: numeric.nullish(),
				totalRejected: numeric.nullish(),
			})
			.nullish(),
		failures: z
			.array(
				z.looseObject({
					collectionOwner: CollectionOwner.nullish(),
					failureReason: text.nullish(),
					details: z.array(text).nullish(),
					key: text.nullish(),
					json: z.record(z.string(), z.unknown()).nullish(),
				}),
			)
			.nullish(),
	}),
	'insightData.getJob': z.looseObject({
		jobId: value,
		status: text.nullish(),
		summary: z
			.looseObject({
				totalRecords: numeric.nullish(),
				totalProcessed: numeric.nullish(),
				totalFailed: numeric.nullish(),
			})
			.nullish(),
		failures: z.array(ErrorResponseInsightDataService).nullish(),
	}),
	'insightData.listAccountRecords': z.looseObject({
		_links: PaginationLinksInsightDataService.nullish(),
		_items: z.array(ReturnedInsightRecord),
	}),
	'insightData.getAccountRecord': ReturnedInsightRecordReply,
	'insightData.saveAccountRecord': z.null(),
	'insightData.deleteAccountRecord': z.null(),
	'insightData.deleteAccountRecords': z.looseObject({
		summary: z
			.looseObject({
				totalRecords: numeric.nullish(),
				totalDeleted: numeric.nullish(),
				totalNotFound: numeric.nullish(),
			})
			.nullish(),
		notFound: z.array(text).nullish(),
	}),
	'insightData.listAllContactRecords': z.looseObject({
		_links: PaginationLinksInsightDataService.nullish(),
		_items: z.array(ReturnedInsightRecord),
	}),
	'insightData.listContactRecords': z.looseObject({
		_links: PaginationLinksInsightDataService.nullish(),
		_items: z.array(ReturnedInsightRecord),
	}),
	'insightData.getContactRecord': ReturnedInsightRecordReply,
	'insightData.saveContactRecord': z.null(),
	'insightData.deleteContactRecord': z.null(),
	'insightData.deleteContactRecords': z.looseObject({
		summary: z
			.looseObject({
				totalRecords: numeric.nullish(),
				totalDeleted: numeric.nullish(),
				totalNotFound: numeric.nullish(),
			})
			.nullish(),
		notFound: z.array(text).nullish(),
	}),
	'insightData.emptyContactRecords': AsyncJobIdReply,
	'events.import': z.null(),
	'events.export': Inline_response_200EventsReply,
	'events.exportNext': Inline_response_200Events,
	'events.getLargeObject': FileOutputSchema,
	'eventSubscriptions.list': Inline_response_200_1Reply,
	'eventSubscriptions.get': SubscriptionReply,
	'eventSubscriptions.create': SubscriptionReply,
	'eventSubscriptions.update': SubscriptionReply,
	'eventSubscriptions.delete': z.null(),
	'dataFirehose.get': FirehoseReply,
	'dataFirehose.create': FirehoseReply,
	'dataFirehose.update': FirehoseReply,
	'dataFirehose.setStatus': z.null(),
	'dataFirehose.delete': z.null(),
	'campaigns.list': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			subject: text.nullish(),
			fromName: text.nullish(),
			fromAddress: z
				.looseObject({ id: value.nullish(), email: text.nullish() })
				.nullish(),
			htmlContent: z.unknown().nullish(),
			plainTextContent: z.unknown().nullish(),
			replyAction: text.nullish(),
			replyToAddress: text.nullish(),
			isSplitTest: flag.nullish(),
			status: text.nullish(),
			type: text.nullish(),
			tags: z.array(text).nullish(),
			sentDate: text.nullish(),
			scheduledDate: text.nullish(),
		}),
	),
	'campaigns.get': z.looseObject({
		id: value,
		name: text.nullish(),
		subject: text.nullish(),
		fromName: text.nullish(),
		fromAddress: z
			.looseObject({ id: value.nullish(), email: text.nullish() })
			.nullish(),
		htmlContent: text.nullish(),
		plainTextContent: text.nullish(),
		replyAction: text.nullish(),
		replyToAddress: text.nullish(),
		isSplitTest: flag.nullish(),
		status: text.nullish(),
		type: text.nullish(),
		tags: z.array(z.looseObject({ name: text.nullish() })).nullish(),
		splitTestOptions: z.array(text).nullish(),
		sentDate: text.nullish(),
	}),
	'campaigns.create': z.record(z.string(), z.unknown()),
	'campaigns.createSplitTest': z.looseObject({
		id: value,
		name: text.nullish(),
		subjects: z.array(text).nullish(),
		fromNames: z.array(text).nullish(),
		fromAddresses: z
			.array(z.looseObject({ id: value.nullish(), email: text.nullish() }))
			.nullish(),
		htmlContents: z.array(text).nullish(),
		plainTextContents: z.array(text).nullish(),
		replyAction: text.nullish(),
		replyToAddress: text.nullish(),
		customReplyToAddress: text.nullish(),
		status: text.nullish(),
	}),
	'campaigns.copy': z.looseObject({
		id: value,
		name: text.nullish(),
		subject: text.nullish(),
		fromName: text.nullish(),
		fromAddress: z
			.looseObject({ id: value.nullish(), email: text.nullish() })
			.nullish(),
		htmlContent: text.nullish(),
		plainTextContent: text.nullish(),
		replyAction: text.nullish(),
		replyToAddress: text.nullish(),
		isSplitTest: flag.nullish(),
		status: text.nullish(),
	}),
	'campaigns.update': z.looseObject({
		id: value,
		name: text.nullish(),
		subject: text.nullish(),
		fromName: text.nullish(),
		fromAddress: z
			.looseObject({ id: value.nullish(), email: text.nullish() })
			.nullish(),
		htmlContent: text.nullish(),
		plainTextContent: text.nullish(),
		replyAction: text.nullish(),
		replyToAddress: text.nullish(),
		isSplitTest: flag.nullish(),
		status: text.nullish(),
	}),
	'campaigns.delete': z.null(),
	'campaigns.send': z.looseObject({
		id: value,
		campaignId: value.nullish(),
		addressBookIds: z.unknown().nullish(),
		contactIds: value.nullish(),
		sendDate: text.nullish(),
		splitTestOptions: z
			.looseObject({
				TestMetric: text.nullish(),
				TestPercentage: numeric.nullish(),
				TestPeriodHours: numeric.nullish(),
			})
			.nullish(),
		status: text.nullish(),
	}),
	'campaigns.sendTimeOptimised': z.looseObject({
		id: value,
		campaignId: value.nullish(),
		addressBookIds: z.unknown().nullish(),
		contactIds: z.unknown().nullish(),
		sendDate: text.nullish(),
		splitTestOptions: z.unknown().nullish(),
		status: text.nullish(),
	}),
	'campaigns.getSend': z.looseObject({
		id: value,
		campaignId: value.nullish(),
		addressBookIds: z.unknown().nullish(),
		contactIds: z.unknown().nullish(),
		sendDate: text.nullish(),
		splitTestOptions: z.unknown().nullish(),
		status: text.nullish(),
	}),
	'campaigns.listAttachments': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			fileName: text.nullish(),
			fileSize: numeric.nullish(),
			dateCreated: text.nullish(),
			dateModified: text.nullish(),
		}),
	),
	'campaigns.addAttachment': z.looseObject({
		id: value,
		name: text.nullish(),
		fileName: text.nullish(),
		fileSize: numeric.nullish(),
		dateCreated: text.nullish(),
		dateModified: text.nullish(),
	}),
	'campaigns.removeAttachment': z.null(),
	'campaigns.listLists': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			visibility: text.nullish(),
			contacts: numeric.nullish(),
		}),
	),
	'campaigns.listActive': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			subject: text.nullish(),
			fromName: text.nullish(),
			fromAddress: z
				.looseObject({ id: value.nullish(), email: text.nullish() })
				.nullish(),
			htmlContent: z.unknown().nullish(),
			plainTextContent: z.unknown().nullish(),
			replyAction: text.nullish(),
			replyToAddress: text.nullish(),
			isSplitTest: flag.nullish(),
			status: text.nullish(),
		}),
	),
	'campaigns.listMetrics': z.array(
		z.looseObject({
			campaignId: value.nullish(),
			campaignName: text.nullish(),
			campaignType: text.nullish(),
			tags: z.array(text).nullish(),
			subjectLine: text.nullish(),
			dateSent: text.nullish(),
			lastDateSent: text.nullish(),
			sent: numeric.nullish(),
			delivered: numeric.nullish(),
			uniqueOpens: numeric.nullish(),
			clicks: numeric.nullish(),
			uniqueClicks: numeric.nullish(),
			replies: numeric.nullish(),
			hardBounces: numeric.nullish(),
			softBounces: numeric.nullish(),
			unsubscribes: numeric.nullish(),
			forwards: numeric.nullish(),
			orders: numeric.nullish(),
			assistedOrders: numeric.nullish(),
			sendStatusFails: numeric.nullish(),
			mailBlocks: numeric.nullish(),
			opens: numeric.nullish(),
			complaints: numeric.nullish(),
			pageViews: numeric.nullish(),
			percentageDelivered: numeric.nullish(),
			percentageUniqueOpens: numeric.nullish(),
			percentageHardBounces: numeric.nullish(),
			percentageSoftBounces: numeric.nullish(),
			percentageReplies: numeric.nullish(),
			percentageUnsubscribes: numeric.nullish(),
			percentageUniqueClicks: numeric.nullish(),
			percentageUniqueClicksToOpens: numeric.nullish(),
			revenue: numeric.nullish(),
			assistedRevenue: numeric.nullish(),
			conversionRate: numeric.nullish(),
			fromName: text.nullish(),
			fromAddress: text.nullish(),
			isSplitTest: flag.nullish(),
		}),
	),
	'campaigns.getSummary': z.looseObject({
		dateSent: text.nullish(),
		numUniqueOpens: numeric.nullish(),
		numUniqueTextOpens: numeric.nullish(),
		numTotalUniqueOpens: numeric.nullish(),
		numOpens: numeric.nullish(),
		numTextOpens: numeric.nullish(),
		numTotalOpens: numeric.nullish(),
		numClicks: numeric.nullish(),
		numTextClicks: numeric.nullish(),
		numTotalClicks: numeric.nullish(),
		numPageViews: numeric.nullish(),
		numTotalPageViews: numeric.nullish(),
		numTextPageViews: numeric.nullish(),
		numForwards: numeric.nullish(),
		numTextForwards: numeric.nullish(),
		numEstimatedForwards: numeric.nullish(),
		numTextEstimatedForwards: numeric.nullish(),
		numTotalEstimatedForwards: numeric.nullish(),
		numReplies: numeric.nullish(),
		numTextReplies: numeric.nullish(),
		numTotalReplies: numeric.nullish(),
		numHardBounces: numeric.nullish(),
		numTextHardBounces: numeric.nullish(),
		numTotalHardBounces: numeric.nullish(),
		numSoftBounces: numeric.nullish(),
		numTextSoftBounces: numeric.nullish(),
		numTotalSoftBounces: numeric.nullish(),
		numUnsubscribes: numeric.nullish(),
		numTextUnsubscribes: numeric.nullish(),
		numTotalUnsubscribes: numeric.nullish(),
		numIspComplaints: numeric.nullish(),
		numTextIspComplaints: numeric.nullish(),
		numTotalIspComplaints: numeric.nullish(),
		numMailBlocks: numeric.nullish(),
		numTextMailBlocks: numeric.nullish(),
		numTotalMailBlocks: numeric.nullish(),
		numSent: numeric.nullish(),
		numTextSent: numeric.nullish(),
		numTotalSent: numeric.nullish(),
		numRecipientsClicked: numeric.nullish(),
		numDelivered: numeric.nullish(),
		numTextDelivered: numeric.nullish(),
		numTotalDelivered: numeric.nullish(),
		percentageDelivered: numeric.nullish(),
		percentageUniqueOpens: numeric.nullish(),
		percentageOpens: numeric.nullish(),
		percentageUnsubscribes: numeric.nullish(),
		percentageReplies: numeric.nullish(),
		percentageHardBounces: numeric.nullish(),
		percentageSoftBounces: numeric.nullish(),
		percentageUsersClicked: numeric.nullish(),
		percentageClicksToOpens: numeric.nullish(),
		revenue: text.nullish(),
		conversionRate: numeric.nullish(),
		assistedRevenue: text.nullish(),
		numOrders: numeric.nullish(),
	}),
	'campaigns.getSplitTest': z.looseObject({
		versions: z
			.array(
				z.looseObject({
					subjectLine: text.nullish(),
					fromName: text.nullish(),
					fromAddress: text.nullish(),
					htmlContent: text.nullish(),
					plainTextContent: text.nullish(),
					version: text.nullish(),
					winningVersion: flag.nullish(),
					resultsActual: numeric.nullish(),
					resultsPercentage: numeric.nullish(),
				}),
			)
			.nullish(),
		splitTestWinnerMetric: text.nullish(),
	}),
	'campaigns.listActivity': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			numOpens: numeric.nullish(),
			numPageViews: numeric.nullish(),
			numClicks: numeric.nullish(),
			numForwards: numeric.nullish(),
			numEstimatedForwards: numeric.nullish(),
			numReplies: numeric.nullish(),
			dateSent: text.nullish(),
			dateFirstOpened: text.nullish(),
			dateLastOpened: text.nullish(),
			firstOpenIp: text.nullish(),
			unsubscribed: flag.nullish(),
			softBounced: flag.nullish(),
			hardBounced: flag.nullish(),
		}),
	),
	'campaigns.listActivitySince': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			numOpens: numeric.nullish(),
			numPageViews: numeric.nullish(),
			numClicks: numeric.nullish(),
			numForwards: numeric.nullish(),
			numEstimatedForwards: numeric.nullish(),
			numReplies: numeric.nullish(),
			dateSent: text.nullish(),
			dateFirstOpened: text.nullish(),
			dateLastOpened: text.nullish(),
			firstOpenIp: text.nullish(),
			unsubscribed: flag.nullish(),
			softBounced: flag.nullish(),
			hardBounced: flag.nullish(),
		}),
	),
	'campaigns.getContactActivity': z.looseObject({
		contactId: value,
		email: text.nullish(),
		numOpens: numeric.nullish(),
		numPageViews: numeric.nullish(),
		numClicks: numeric.nullish(),
		numForwards: numeric.nullish(),
		numEstimatedForwards: numeric.nullish(),
		numReplies: numeric.nullish(),
		dateSent: text.nullish(),
		dateFirstOpened: text.nullish(),
		dateLastOpened: text.nullish(),
		firstOpenIp: text.nullish(),
		unsubscribed: flag.nullish(),
		softBounced: flag.nullish(),
		hardBounced: flag.nullish(),
	}),
	'campaigns.listOpens': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			mailClient: text.nullish(),
			mailClientVersion: text.nullish(),
			ipAddress: text.nullish(),
			userAgent: text.nullish(),
			isHtml: flag.nullish(),
			isForward: flag.nullish(),
			dateOpened: text.nullish(),
		}),
	),
	'campaigns.listOpensSince': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			mailClient: text.nullish(),
			mailClientVersion: text.nullish(),
			ipAddress: text.nullish(),
			userAgent: text.nullish(),
			isHtml: flag.nullish(),
			isForward: flag.nullish(),
			dateOpened: text.nullish(),
		}),
	),
	'campaigns.listContactOpens': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			mailClient: text.nullish(),
			mailClientVersion: text.nullish(),
			ipAddress: text.nullish(),
			userAgent: text.nullish(),
			isHtml: flag.nullish(),
			isForward: flag.nullish(),
			dateOpened: text.nullish(),
		}),
	),
	'campaigns.listClicks': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			url: text.nullish(),
			ipAddress: text.nullish(),
			userAgent: text.nullish(),
			dateClicked: text.nullish(),
			keyword: text.nullish(),
		}),
	),
	'campaigns.listClicksWithGroups': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			url: text.nullish(),
			ipAddress: text.nullish(),
			userAgent: text.nullish(),
			dateClicked: text.nullish(),
			keyword: text.nullish(),
			groups: z
				.array(
					z.looseObject({ name: text.nullish(), dateCreated: text.nullish() }),
				)
				.nullish(),
		}),
	),
	'campaigns.listClicksSince': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			url: text.nullish(),
			ipAddress: text.nullish(),
			userAgent: text.nullish(),
			dateClicked: text.nullish(),
			keyword: text.nullish(),
		}),
	),
	'campaigns.listClicksWithGroupsSince': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			url: text.nullish(),
			ipAddress: text.nullish(),
			userAgent: text.nullish(),
			dateClicked: text.nullish(),
			keyword: text.nullish(),
			groups: z
				.array(
					z.looseObject({ name: text.nullish(), dateCreated: text.nullish() }),
				)
				.nullish(),
		}),
	),
	'campaigns.listContactClicks': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			url: text.nullish(),
			ipAddress: text.nullish(),
			userAgent: text.nullish(),
			dateClicked: text.nullish(),
			keyword: text.nullish(),
		}),
	),
	'campaigns.listContactClicksWithGroups': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			url: text.nullish(),
			ipAddress: text.nullish(),
			userAgent: text.nullish(),
			dateClicked: text.nullish(),
			keyword: text.nullish(),
			groups: z
				.array(
					z.looseObject({ name: text.nullish(), dateCreated: text.nullish() }),
				)
				.nullish(),
		}),
	),
	'campaigns.listPageViewsSince': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			url: text.nullish(),
			dateViewed: text.nullish(),
		}),
	),
	'campaigns.listContactPageViews': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			url: text.nullish(),
			dateViewed: text.nullish(),
		}),
	),
	'campaigns.listContactReplies': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			fromAddress: text.nullish(),
			toAddress: text.nullish(),
			subject: text.nullish(),
			message: text.nullish(),
			isHtml: flag.nullish(),
			dateReplied: text.nullish(),
			replyType: text.nullish(),
		}),
	),
	'campaigns.listRoiSince': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			markerName: text.nullish(),
			dataType: text.nullish(),
			value: text.nullish(),
			dateEntered: text.nullish(),
		}),
	),
	'campaigns.listContactRoi': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			markerName: text.nullish(),
			dataType: text.nullish(),
			value: text.nullish(),
			dateEntered: text.nullish(),
		}),
	),
	'campaigns.listSocialViews': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			bookmarkName: text.nullish(),
			numViews: numeric.nullish(),
		}),
	),
	'campaigns.listContactSocialViews': z.array(
		z.looseObject({
			contactId: value.nullish(),
			email: text.nullish(),
			bookmarkName: text.nullish(),
			numViews: numeric.nullish(),
		}),
	),
	'campaigns.listHardBounces': z.array(
		z.looseObject({
			id: value.nullish(),
			email: text.nullish(),
			optInType: text.nullish(),
			emailType: text.nullish(),
			dataFields: z.unknown().nullish(),
			status: text.nullish(),
		}),
	),
	'campaigns.getRevenueSince': z.looseObject({
		campaignID: value.nullish(),
		dateSent: text.nullish(),
		currency: text.nullish(),
		revenue: numeric.nullish(),
		numOrders: numeric.nullish(),
		conversionRate: numeric.nullish(),
	}),
	'campaigns.getContactRevenue': z.looseObject({
		campaignID: value.nullish(),
		dateSent: text.nullish(),
		currency: text.nullish(),
		revenue: numeric.nullish(),
		numOrders: numeric.nullish(),
		conversionRate: numeric.nullish(),
	}),
	'campaigns.listFromAddresses': z.array(
		z.looseObject({ id: value.nullish(), email: text.nullish() }),
	),
	'templates.list': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			subject: text.nullish(),
			fromName: text.nullish(),
			htmlContent: z.unknown().nullish(),
			plainTextContent: z.unknown().nullish(),
			replyAction: text.nullish(),
			replyToAddress: text.nullish(),
		}),
	),
	'templates.get': z.looseObject({
		id: value,
		name: text.nullish(),
		subject: text.nullish(),
		fromName: text.nullish(),
		htmlContent: text.nullish(),
		plainTextContent: text.nullish(),
		replyAction: text.nullish(),
		replyToAddress: text.nullish(),
	}),
	'templates.create': z.looseObject({
		id: value,
		name: text.nullish(),
		subject: text.nullish(),
		fromName: text.nullish(),
		htmlContent: text.nullish(),
		plainTextContent: text.nullish(),
		replyAction: text.nullish(),
		replyToAddress: text.nullish(),
	}),
	'templates.update': z.looseObject({
		id: value,
		name: text.nullish(),
		subject: text.nullish(),
		fromName: text.nullish(),
		htmlContent: text.nullish(),
		plainTextContent: text.nullish(),
		replyAction: text.nullish(),
		replyToAddress: text.nullish(),
	}),
	'documents.listFolders': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			childFolders: z
				.array(
					z.looseObject({
						id: value.nullish(),
						name: text.nullish(),
						childFolders: z
							.array(
								z.looseObject({
									id: value.nullish(),
									name: text.nullish(),
									childFolders: z.unknown().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'documents.createFolder': z.looseObject({
		id: value,
		name: text.nullish(),
		childFolders: z.unknown().nullish(),
	}),
	'documents.list': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			fileName: text.nullish(),
			fileSize: numeric.nullish(),
			dateCreated: text.nullish(),
			dateModified: text.nullish(),
		}),
	),
	'documents.upload': z.looseObject({
		id: value,
		name: text.nullish(),
		childFolders: z.unknown().nullish(),
	}),
	'images.listFolders': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			childFolders: z
				.array(
					z.looseObject({
						id: value.nullish(),
						name: text.nullish(),
						childFolders: z
							.array(
								z.looseObject({
									id: value.nullish(),
									name: text.nullish(),
									childFolders: z
										.array(
											z.looseObject({
												id: value.nullish(),
												name: text.nullish(),
												childFolders: z.unknown().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'images.getFolder': z.looseObject({
		id: value,
		name: text.nullish(),
		childFolders: z
			.array(
				z.looseObject({
					id: value.nullish(),
					name: text.nullish(),
					childFolders: z.unknown().nullish(),
				}),
			)
			.nullish(),
	}),
	'images.createFolder': z.looseObject({
		id: value,
		name: text.nullish(),
		childFolders: z.unknown().nullish(),
	}),
	'images.upload': z.looseObject({
		id: value,
		name: text.nullish(),
		path: text.nullish(),
	}),
	'forms.list': z.array(
		z.looseObject({
			id: value,
			name: text.nullish(),
			url: text.nullish(),
			dateSurveyCreated: text.nullish(),
			dateSurveyModified: text.nullish(),
			state: text.nullish(),
			firstActiveDate: text.nullish(),
			lastInactiveDate: z.unknown().nullish(),
			scheduledStartDate: z.unknown().nullish(),
			scheduledEndDate: z.unknown().nullish(),
			confirmationMode: text.nullish(),
			submissionMode: text.nullish(),
			fieldCount: numeric.nullish(),
			notifyCreatorOnResponse: flag.nullish(),
			respondentNotificationType: text.nullish(),
			respondentNotificationCampaignId: z.unknown().nullish(),
			isAssignedToAddressBook: flag.nullish(),
			assignedAddressBookTarget: text.nullish(),
			assignedSpecificAddressBookId: z.unknown().nullish(),
			firstResponseDate: text.nullish(),
			lastResponseDate: text.nullish(),
			totalCompleteResponses: numeric.nullish(),
			totalCompleteResponsesInLastDay: numeric.nullish(),
			totalCompleteResponsesInLastWeek: numeric.nullish(),
			totalIncompleteResponses: numeric.nullish(),
			totalViews: numeric.nullish(),
			totalBounces: numeric.nullish(),
			timeToCompleteMax: numeric.nullish(),
			timeToCompleteMin: numeric.nullish(),
			timeToCompleteTotal: numeric.nullish(),
			sourceDirectTotal: numeric.nullish(),
			sourceEmailTotal: numeric.nullish(),
			sourceEmbeddedTotal: numeric.nullish(),
			sourcePopoverTotal: numeric.nullish(),
			sourceFacebookTotal: numeric.nullish(),
			sourceTwitterTotal: numeric.nullish(),
			sourceGooglePlusTotal: numeric.nullish(),
			sourceOtherTotal: numeric.nullish(),
		}),
	),
	'forms.listActive': z.array(
		z.looseObject({
			id: value,
			name: text.nullish(),
			url: text.nullish(),
			dateSurveyCreated: text.nullish(),
			dateSurveyModified: text.nullish(),
			state: text.nullish(),
			firstActiveDate: text.nullish(),
			lastInactiveDate: z.unknown().nullish(),
			scheduledStartDate: z.unknown().nullish(),
			scheduledEndDate: z.unknown().nullish(),
			confirmationMode: text.nullish(),
			submissionMode: text.nullish(),
			fieldCount: numeric.nullish(),
			notifyCreatorOnResponse: flag.nullish(),
			respondentNotificationType: text.nullish(),
			respondentNotificationCampaignId: z.unknown().nullish(),
			isAssignedToAddressBook: flag.nullish(),
			assignedAddressBookTarget: text.nullish(),
			assignedSpecificAddressBookId: z.unknown().nullish(),
			firstResponseDate: text.nullish(),
			lastResponseDate: text.nullish(),
			totalCompleteResponses: numeric.nullish(),
			totalCompleteResponsesInLastDay: numeric.nullish(),
			totalCompleteResponsesInLastWeek: numeric.nullish(),
			totalIncompleteResponses: numeric.nullish(),
			totalViews: numeric.nullish(),
			totalBounces: numeric.nullish(),
			timeToCompleteMax: numeric.nullish(),
			timeToCompleteMin: numeric.nullish(),
			timeToCompleteTotal: numeric.nullish(),
			sourceDirectTotal: numeric.nullish(),
			sourceEmailTotal: numeric.nullish(),
			sourceEmbeddedTotal: numeric.nullish(),
			sourcePopoverTotal: numeric.nullish(),
			sourceFacebookTotal: numeric.nullish(),
			sourceTwitterTotal: numeric.nullish(),
			sourceGooglePlusTotal: numeric.nullish(),
			sourceOtherTotal: numeric.nullish(),
		}),
	),
	'forms.get': z.looseObject({
		id: value,
		name: text.nullish(),
		url: text.nullish(),
		dateSurveyCreated: text.nullish(),
		dateSurveyModified: text.nullish(),
		state: text.nullish(),
		firstActiveDate: text.nullish(),
		lastInactiveDate: z.unknown().nullish(),
		scheduledStartDate: z.unknown().nullish(),
		scheduledEndDate: z.unknown().nullish(),
		confirmationMode: text.nullish(),
		submissionMode: text.nullish(),
		fieldCount: numeric.nullish(),
		notifyCreatorOnResponse: flag.nullish(),
		respondentNotificationType: text.nullish(),
		respondentNotificationCampaignId: z.unknown().nullish(),
		isAssignedToAddressBook: flag.nullish(),
		assignedAddressBookTarget: text.nullish(),
		assignedSpecificAddressBookId: z.unknown().nullish(),
		firstResponseDate: text.nullish(),
		lastResponseDate: text.nullish(),
		totalCompleteResponses: numeric.nullish(),
		totalCompleteResponsesInLastDay: numeric.nullish(),
		totalCompleteResponsesInLastWeek: numeric.nullish(),
		totalIncompleteResponses: numeric.nullish(),
		totalViews: numeric.nullish(),
		totalBounces: numeric.nullish(),
		timeToCompleteMax: numeric.nullish(),
		timeToCompleteMin: numeric.nullish(),
		timeToCompleteTotal: numeric.nullish(),
		sourceDirectTotal: numeric.nullish(),
		sourceEmailTotal: numeric.nullish(),
		sourceEmbeddedTotal: numeric.nullish(),
		sourcePopoverTotal: numeric.nullish(),
		sourceFacebookTotal: numeric.nullish(),
		sourceTwitterTotal: numeric.nullish(),
		sourceGooglePlusTotal: numeric.nullish(),
		sourceOtherTotal: numeric.nullish(),
	}),
	'forms.listFields': z.array(
		z.looseObject({
			id: value.nullish(),
			name: z.unknown().nullish(),
			fields: z
				.array(
					z.looseObject({
						id: value.nullish(),
						type: text.nullish(),
						text: text.nullish(),
						isRequired: flag.nullish(),
						defaultValue: z.unknown().nullish(),
						mode: text.nullish(),
						choices: z
							.array(
								z.looseObject({ id: value.nullish(), text: text.nullish() }),
							)
							.nullish(),
						subFields: z.array(text).nullish(),
						hasOtherOption: flag.nullish(),
						otherOptionChoiceId: value.nullish(),
						otherOptionSubFieldId: value.nullish(),
						otherOptionTextFieldId: value.nullish(),
						isAssignedToContactDataField: flag.nullish(),
						assignedContactDataFieldName: text.nullish(),
						assignedContactDataExistsAction: text.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'forms.listResponses': z.array(
		z.looseObject({
			id: value.nullish(),
			email: text.nullish(),
			started: flag.nullish(),
			dateStarted: text.nullish(),
			complete: flag.nullish(),
			dateCompleted: text.nullish(),
			givenAnswers: z
				.array(
					z.looseObject({
						fieldId: value.nullish(),
						subFieldId: z.unknown().nullish(),
						value: text.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'forms.listResponsesSince': z.array(
		z.looseObject({
			id: value,
			email: text.nullish(),
			started: flag.nullish(),
			dateStarted: text.nullish(),
			complete: flag.nullish(),
			dateCompleted: text.nullish(),
			givenAnswers: z
				.array(
					z.looseObject({
						fieldId: value.nullish(),
						subFieldId: z.unknown().nullish(),
						value: text.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'programs.list': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			status: text.nullish(),
			dateCreated: text.nullish(),
		}),
	),
	'programs.get': z.looseObject({
		id: value,
		name: text.nullish(),
		status: text.nullish(),
		dateCreated: text.nullish(),
	}),
	'programs.enrol': z.looseObject({
		id: value,
		programId: value.nullish(),
		status: text.nullish(),
		dateCreated: text.nullish(),
		contacts: z.array(numeric).nullish(),
		addressBooks: z.array(numeric).nullish(),
	}),
	'programs.getEnrolment': z.looseObject({
		id: value,
		programId: value.nullish(),
		status: text.nullish(),
		dateCreated: text.nullish(),
		contacts: z.array(numeric).nullish(),
		addressBooks: z.array(numeric).nullish(),
	}),
	'programs.listEnrolments': z.array(
		z.looseObject({
			id: value.nullish(),
			programId: value.nullish(),
			status: text.nullish(),
			dateCreated: text.nullish(),
			contacts: z.array(numeric).nullish(),
			addressBooks: z.array(numeric).nullish(),
		}),
	),
	'programs.getEnrolmentFaults': FileOutputSchema,
	'productRecommendations.list': z.array(
		z.looseObject({
			id: value.nullish(),
			dateLastRefreshed: text.nullish(),
			dateModified: text.nullish(),
			dateLastUsed: text.nullish(),
			name: text.nullish(),
			type: text.nullish(),
			status: text.nullish(),
			fallbackRecommendationId: value.nullish(),
			revenue: numeric.nullish(),
		}),
	),
	'smsCampaigns.list': z.array(
		z.looseObject({
			id: value.nullish(),
			name: text.nullish(),
			message: text.nullish(),
			sendingIdentity: text.nullish(),
			sendingIdentityId: value.nullish(),
			toggleShortLinks: flag.nullish(),
			status: text.nullish(),
		}),
	),
	'smsCampaigns.get': z.looseObject({
		id: value,
		name: text.nullish(),
		message: text.nullish(),
		sendingIdentity: text.nullish(),
		sendingIdentityId: value.nullish(),
		toggleShortLinks: flag.nullish(),
		status: text.nullish(),
	}),
	'smsCampaigns.create': z.looseObject({
		id: value,
		name: text.nullish(),
		message: text.nullish(),
		sendingIdentity: text.nullish(),
		sendingIdentityId: value.nullish(),
		toggleShortLinks: flag.nullish(),
		status: text.nullish(),
	}),
	'smsCampaigns.copy': z.looseObject({
		id: value,
		name: text.nullish(),
		message: text.nullish(),
		sendingIdentity: text.nullish(),
		sendingIdentityId: value.nullish(),
		toggleShortLinks: flag.nullish(),
		status: text.nullish(),
	}),
	'smsCampaigns.update': z.looseObject({
		id: value,
		name: text.nullish(),
		message: text.nullish(),
		sendingIdentity: text.nullish(),
		sendingIdentityId: value.nullish(),
		toggleShortLinks: flag.nullish(),
		status: text.nullish(),
	}),
	'smsCampaigns.delete': z.null(),
	'smsCampaigns.listMetrics': SmsCampaignMetricsGetDtoReply,
	'sms.send': z.null(),
	'sms.listNumbers': z.array(
		z.looseObject({ number: text.nullish(), countryIsoCode: text.nullish() }),
	),
	'sms.listShortcodes': z.array(
		z.looseObject({
			number: text.nullish(),
			keyword: text.nullish(),
			countryIsoCode: text.nullish(),
		}),
	),
	'sms.listKeywords': z.array(
		z.looseObject({
			number: text.nullish(),
			keyword: text.nullish(),
			countryIsoCode: text.nullish(),
		}),
	),
	'transactionalEmail.send': z.null(),
	'transactionalEmail.sendBatch': z.array(
		z.looseObject({
			index: numeric.nullish(),
			failureCode: text.nullish(),
			failureReason: text.nullish(),
		}),
	),
	'transactionalEmail.sendCampaign': z.null(),
	'transactionalEmail.sendCampaignBatch': z.array(
		z.looseObject({
			index: numeric.nullish(),
			failureCode: text.nullish(),
			failureReason: text.nullish(),
		}),
	),
	'transactionalEmail.getStats': z.array(
		z.looseObject({
			startDate: text.nullish(),
			endDate: text.nullish(),
			numSent: numeric.nullish(),
			numDelivered: numeric.nullish(),
			numOpens: numeric.nullish(),
			numClicks: numeric.nullish(),
			numIspComplaints: numeric.nullish(),
			numBounces: numeric.nullish(),
		}),
	),
	'marketingEmail.send': z.null(),
	'marketingEmail.sendBatch': Inline_response_201,
	'messages.get': MessageReply,
	'messages.send': MessageReply,
	'messages.sendBatch': z.array(Inline_response_202),
	'messages.redact': z.null(),
	'messages.delete': z.null(),
	'messageTemplates.list': z.array(TemplateFull),
	'messageTemplates.get': TemplateFullReply,
	'messageTemplates.create': TemplateFullReply,
	'messageTemplates.update': TemplateFullReply,
	'messageTemplates.delete': z.null(),
	'profiles.list': z.array(ProfileFull),
	'profiles.get': ProfileFullReply,
	'profiles.listMessages': z.array(MessageHistoryEntry),
	'profiles.export': FileOutputSchema,
	'profiles.create': ProfileFullReply,
	'profiles.update': ProfileFullReply,
	'profiles.updateMany': z.null(),
	'profiles.updateAndRemove': ProfileFullReply,
	'profiles.restore': ProfileFullReply,
	'profiles.replace': ProfileFullReply,
	'profiles.delete': z.null(),
	'profiles.deleteMany': z.null(),
	'profiles.optIn': ProfileFullReply,
	'profiles.optOut': ProfileFullReply,
	'profiles.getDefaultOptIns': z.union([settings, z.array(z.unknown())]),
	'profiles.setPrimary': ProfileFullReply,
	'profiles.removePrimary': ProfileFullReply,
	'profiles.link': ProfileFullReply,
	'profiles.unlink': ProfileFullReply,
	'profiles.removeDevice': z.null(),
	'profiles.checkPush': PushCapabilitiesSummary,
	'sessions.get': SessionFullReply,
	'sessions.end': z.null(),
	'chats.list': z.array(z.union([Chat, text])),
	'chats.get': ChatReply,
	'chats.listParticipants': z.array(Participant),
	'chats.listMessages': MessageResultReply,
	'chats.listEvents': z.array(MessageEvent),
	'chats.create': ChatReply,
	'chats.update': ChatReply,
	'chats.assign': ChatReply,
	'chats.setChannel': ChatReply,
	'chats.sendMessage': MessagePostResultReply,
	'chats.sendForm': z.null(),
	'chats.markMessages': z.null(),
	'chats.close': ChatReply,
	'chats.closeWithMessage': ChatReply,
	'chats.delete': z.null(),
	'chatSettings.get': ConfigFullReply,
	'chatSettings.getTeam': TeamMembersReply,
	'chatSettings.updateAppMessaging': AppMessagingConfig,
	'chatSettings.updateTeam': Settings,
	'chatSettings.deleteAppMessaging': z.null(),
	'chatSettings.deleteTeamSettings': z.null(),
	'chatSettings.deleteTeam': z.null(),
	'presence.listAgents': Presence,
	'presence.listUsers': AppMsgPresence,
	'conversations.list': z.array(ConversationQueryResult),
	'conversations.get': ConversationReply,
	'conversations.listParticipants': z.array(ParticipantConversationApi),
	'conversations.listMessages': MessageResultConversationMessageApiReply,
	'conversations.listEvents': z.array(MessageEventConversationMessageApi),
	'conversations.create': ConversationReply,
	'conversations.update': ConversationReply,
	'conversations.delete': z.null(),
	'conversations.addParticipants': z.null(),
	'conversations.removeParticipants': z.null(),
	'conversations.sendMessage': MessagePostResultConversationMessageApiReply,
	'conversations.markMessages': z.null(),
	'inboundRules.list': z.array(InboundRuleConfiguration),
	'inboundRules.get': InboundRuleConfigurationReply,
	'inboundRules.create': InboundRuleConfigurationReply,
	'inboundRules.update': InboundRuleConfigurationReply,
	'inboundRules.delete': z.null(),
	'content.upload': UploadedFileReply,
	'content.get': FileOutputSchema,
	'content.delete': z.null(),
	'whatsapp.listNumbers': z.array(WhatsAppCloudConfiguration),
	'whatsapp.getNumber': WhatsAppCloudConfigurationReply,
	'whatsapp.addNumber': z.null(),
	'whatsapp.registerNumber': z.boolean(),
	'whatsapp.removeNumber': z.null(),
	'whatsapp.listTemplates': Inline_response_200Reply,
	'whatsapp.getTemplate': WhatsAppTemplateReply,
	'phoneValidation.check': SingleValidationReply,
	'phoneValidation.list': z.array(JobDetails),
	'phoneValidation.start': value,
	'phoneValidation.get': JobDetailsReply,
	'phoneValidation.getResult': FileOutputSchema,
	'analytics.getChats': z.array(ChatAnalytics),
	'analytics.getLiveChats': z.array(LiveChatAnalytics),
	'analytics.getConversationMessages': z.array(ConversationMessageAnalytics),
	'analytics.getMessages': z.array(MessageAnalytics),
	'analytics.getDeliveryTimes': z.array(ApiProfilingAnalytics),
	'analytics.getSessions': z.array(SessionAnalytics),
	'analytics.getInboundSms': z.array(SmsInboundAnalytics),
	'analytics.getOutboundSms': z.array(SmsOutboundAnalytics),
	'analytics.getSmsClicks': z.array(SmsTrackingAnalytics),
	'analytics.getSmsVerifications': z.array(SmsVerifyAnalytics),
	'analytics.getWhatsappConversations': z.array(WhatsAppConversationAnalytics),
	'analytics.getWhatsappUsage': z.array(WhatsAppDailyMessagingUsage),
	'webhooks.list': z.array(WebhookRecord),
	'webhooks.get': WebhookReply,
	'webhooks.listEvents': AvailbleEvents,
	'webhooks.listEventGroups': z.array(Inline_response_200WebhookApi),
	'webhooks.create': WebhookReply,
	'webhooks.update': WebhookReply,
	'webhooks.delete': z.null(),
} as const;
