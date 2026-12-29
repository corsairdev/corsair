// Typed contracts for Streak. Manage CRM pipelines and boxes, fields, contacts, organizations, tasks, teammates, comments and webhook subscriptions.
import { z } from 'zod';

const outputUserBrief = z.object({
	userKey: z.string(),
	email: z.string().nullable().optional(),
	displayName: z.string().nullable().optional(),
	fullName: z.string().nullable().optional(),
	givenName: z.string().nullable().optional(),
	avatarUrl: z.string().nullable().optional(),
});
const outputBoxContactsItems = z.object({
	key: z.string(),
	isStarred: z.boolean().optional(),
	isAutoboxed: z.boolean().optional(),
	autoboxerKey: z.string().nullable().optional(),
	autoboxingTimestamp: z.int().nullable().optional(),
	autoboxingSource: z.string().nullable().optional(),
});
const outputCALCULATIONSTATUS = z.enum([
	'NOT_ATTEMPTED',
	'SUCCESS',
	'PENDING_WAITING_ON_DEPENDENCY',
	'FAILURE_SYNTAX',
	'FAILURE_RUNTIME',
	'FAILURE_BAD_REFERENCE',
	'FAILURE_CIRCULAR',
	'FAILURE_TIMEOUT',
	'FAILURE_DEPENDENT_ON_FAILED_FORMULA',
	'FAILURE_UNKNOWN_REASON',
	'FAILURE_NOT_SUPPORTED_RETURN_VALUE',
]);
// Streak's legacy PERSON fields store an array of user references.
const personField = z.array(
	z.object({
		email: z.string().min(1),
		userKey: z.string().optional(),
		name: z.string().optional(),
	}),
);
const outputBoxFormulaField = z.object({
	calculationValue: z.json().optional(),
	errorDetails: z.string().nullable().optional(),
	calculationValueType: z.string().nullable().optional(),
	formula: z.string().nullable().optional(),
	creationTimestamp: z.int().nullable().optional(),
	lastUpdatedTimestamp: z.int().nullable().optional(),
	lastCalculatedTimestamp: z.int().nullable().optional(),
	calculationStatus: outputCALCULATIONSTATUS,
});
const outputBoxAutofillStatus = z.object({
	status: z.string().nullable().optional(),
	failureMessage: z.string().nullable().optional(),
	wasPopulated: z.boolean().nullable().optional(),
});
const outputBoxStageHistoryEntry = z.object({
	stageKey: z.string().nullable().optional(),
	lastEntryToStageTs: z.int().nullable().optional(),
	timeInStageMs: z.int(),
});
const outputBoxViolation = z.object({
	boxKey: z.string(),
	pipelineKey: z.string(),
	boxValidatorKey: z.string(),
	type: z.enum([
		'DENY_EDIT',
		'FIELD_SET',
		'FIELD_NOT_SET',
		'FORMULA_ERROR',
		'FORMULA',
	]),
	invalidationType: z.enum(['REJECT', 'WARN']),
	errorMessage: z.string().nullable().optional(),
	fieldKey: z.string().nullable().optional(),
	error: z.json().optional(),
});
const outputBox = z.object({
	lastSavedTimestamp: z.int().nullable().optional(),
	pipelineKey: z.string().nullable().optional(),
	creatorKey: z.string().nullable().optional(),
	creationTimestamp: z.int().nullable().optional(),
	lastUpdatedTimestamp: z.int().nullable().optional(),
	lastEmailUpdatedTimestamp: z.int().nullable().optional(),
	lastStageChangeTimestamp: z.int().nullable().optional(),
	lastCommentTimestamp: z.int().nullable().optional(),
	lastEmailFrom: z.string().nullable().optional(),
	firstEmailFrom: z.string().nullable().optional(),
	totalNumberOfEmails: z.int(),
	totalNumberOfSentEmails: z.int(),
	totalNumberOfLastSentEmailViews: z.int(),
	totalNumberOfLastSentEmailLinksClicks: z.int(),
	totalNumberOfSentEmailsViews: z.int(),
	totalNumberOfReceivedEmails: z.int(),
	firstEmailTimestamp: z.int().nullable().optional(),
	firstEmailSentTimestamp: z.int().nullable().optional(),
	firstEmailReceivedTimestamp: z.int().nullable().optional(),
	lastEmailSentTimestamp: z.int().nullable().optional(),
	lastEmailReceivedTimestamp: z.int().nullable().optional(),
	name: z.string().nullable().optional(),
	notes: z.string().nullable().optional(),
	summarySnippet: z.string().nullable().optional(),
	assignedToSharingEntries: z.array(outputUserBrief),
	creatorSharingEntry: outputUserBrief.nullable().optional(),
	followerSharingEntries: z.array(outputUserBrief),
	stageKey: z.string().nullable().optional(),
	followerKeys: z.array(z.string()).nullable().optional(),
	linkedBoxKeys: z.array(z.string()).nullable().optional(),
	contacts: z.array(outputBoxContactsItems).nullable().optional(),
	organizations: z.array(outputBoxContactsItems).nullable().optional(),
	emailAddressesAutoExtracted: z.array(z.string()).nullable().optional(),
	emailAddressesBlacklist: z.array(z.string()).nullable().optional(),
	emailAddresses: z.array(z.string()),
	taskCompleteCount: z.int(),
	taskIncompleteCount: z.int(),
	taskOverdueCount: z.int(),
	taskAssigneeKeySet: z.array(z.string()).nullable().optional(),
	soonestTaskDueDate: z.int().nullable().optional(),
	earliestOverdueTaskDueDate: z.int().nullable().optional(),
	overdueTaskAssigneeKeySet: z.array(z.string()).nullable().optional(),
	incompleteTaskAssigneeKeySet: z.array(z.string()).nullable().optional(),
	taskAssigneeSharingEntrySet: z.array(outputUserBrief),
	overdueTaskAssigneeSharingEntrySet: z.array(outputUserBrief),
	incompleteTaskAssigneeSharingEntrySet: z.array(outputUserBrief),
	taskPercentageComplete: z.number(),
	taskTotal: z.int(),
	creationSourceType: z.string().nullable().optional(),
	callLogCount: z.int(),
	meetingNotesCount: z.int(),
	mostRecentCallLogTimestamp: z.int().nullable().optional(),
	mostRecentMeetingNotesTimestamp: z.int().nullable().optional(),
	eventCount: z.int(),
	firstEventTimestamp: z.int().nullable().optional(),
	lastEventTimestamp: z.int().nullable().optional(),
	nextEventTimestamp: z.int().nullable().optional(),
	mostRecentLastSentEmailViewsTimestamp: z.int().nullable().optional(),
	mostRecentLastSentEmailLinkClickedTimestamp: z.int().nullable().optional(),
	mostRecentSentEmailsViewsTimestamp: z.int().nullable().optional(),
	firstCallLogTimestamp: z.int().nullable().optional(),
	firstMeetingNotesTimestamp: z.int().nullable().optional(),
	totalCallLogDuration: z.int(),
	totalMeetingNotesDuration: z.int(),
	lastTouchpointTimestamp: z.int().nullable().optional(),
	lastTouchpointType: z.string().nullable().optional(),
	followerCount: z.int(),
	commentCount: z.int(),
	gmailThreadCount: z.int(),
	fileCount: z.int(),
	fields: z.record(
		z.string(),
		z.union([
			z.string(),
			z.boolean(),
			z.int(),
			z.array(z.string()),
			personField,
			outputBoxFormulaField,
		]),
	),
	fieldsAutofillStatus: z
		.record(z.string(), outputBoxAutofillStatus)
		.nullable()
		.optional(),
	stageHistoryEntries: z
		.array(outputBoxStageHistoryEntry)
		.nullable()
		.optional(),
	key: z.string(),
	freshness: z.number(),
	violations: z.array(outputBoxViolation).nullable().optional(),
});
const inputBoxFormulaInput = z.strictObject({
	formula: z.string().nullable().optional(),
});
const inputAssigneeInput = z.strictObject({
	userKey: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
});
const inputBoxContactLinkBody = z.strictObject({
	key: z.string(),
	isStarred: z.boolean().optional(),
	isAutoboxed: z.boolean().optional(),
});
const inputBoxUpdateBody = z.strictObject({
	notes: z.string().nullable().optional(),
	stageKey: z.string().nullable().optional(),
	fields: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.string()),
				personField,
				inputBoxFormulaInput,
			]),
		)
		.nullable()
		.optional(),
	assignedToSharingEntries: z.array(inputAssigneeInput).nullable().optional(),
	linkedBoxKeys: z.array(z.string()).nullable().optional(),
	followerKeys: z.array(z.string()).nullable().optional(),
	contacts: z.array(inputBoxContactLinkBody).nullable().optional(),
	organizations: z.array(inputBoxContactLinkBody).nullable().optional(),
	name: z.string().nullable().optional(),
	pipelineKey: z.string().nullable().optional(),
});
const outputOperationResponse = z
	.object({
		success: z.boolean().optional(),
		message: z.string().nullable().optional(),
	})
	.refine((item) => Object.keys(item).length > 0);
const outputBoxField = z.object({
	key: z.string(),
	value: z
		.union([
			z.string(),
			z.boolean(),
			z.int(),
			z.array(z.string()),
			personField,
			outputBoxFormulaField,
		])
		.nullable()
		.optional(),
});
const inputBoxFieldBatchUpdateBody = z.strictObject({
	key: z.string(),
	value: z
		.union([
			z.string(),
			z.boolean(),
			z.number(),
			z.array(z.string()),
			personField,
			inputBoxFormulaInput,
		])
		.nullable()
		.optional(),
});
const inputBoxFieldUpdateBody = z.strictObject({
	value: z
		.union([
			z.string(),
			z.boolean(),
			z.number(),
			z.array(z.string()),
			personField,
			inputBoxFormulaInput,
		])
		.nullable()
		.optional(),
});
const outputBoxListResponse = z.object({ results: z.array(outputBox) });
const outputTrendingBox = z.object({
	box: outputBox,
	viewerCount: z.int(),
	viewers: z.array(outputUserBrief),
});
const outputTrendingBoxListResponse = z.object({
	results: z.array(outputTrendingBox),
});
const outputMeeting = z.object({
	key: z.string(),
	boxKey: z.string(),
	pipelineKey: z.string(),
	creatorKey: z.string(),
	isDraft: z.boolean(),
	taskKeys: z.array(z.string()),
	creationDate: z.int(),
	meetingType: z.enum(['CALL_LOG', 'MEETING_NOTES']),
	startTimestamp: z.int(),
	duration: z.int(),
	notes: z.string(),
	lastSavedTimestamp: z.int(),
});
const outputBoxTimelineEntryOption1 = z.object({
	type: z.enum(['MEETING']),
	key: z.string(),
	timelineDate: z.int(),
	obj: outputMeeting,
	children: z.array(z.json()),
});
const outputCalendarEventConferenceSolutionKey = z.object({
	type: z.string().nullable().optional(),
});
const outputCalendarEventConferenceSolution = z.object({
	name: z.string().nullable().optional(),
	iconUri: z.string().nullable().optional(),
	key: outputCalendarEventConferenceSolutionKey,
});
const outputCalendarEventConferenceEntryPoint = z.object({
	entryPointType: z.string().nullable().optional(),
	uri: z.string().nullable().optional(),
	label: z.string().nullable().optional(),
	meetingCode: z.string().nullable().optional(),
	accessCode: z.string().nullable().optional(),
	passcode: z.string().nullable().optional(),
	pin: z.string().nullable().optional(),
});
const outputCalendarEventConferenceData = z.object({
	conferenceId: z.string().nullable().optional(),
	conferenceSolution: outputCalendarEventConferenceSolution
		.nullable()
		.optional(),
	entryPoints: z.array(outputCalendarEventConferenceEntryPoint),
	notes: z.string().nullable().optional(),
});
const outputCalendarEventTime = z.object({
	date: z.string().nullable().optional(),
	dateTime: z.string().nullable().optional(),
});
const outputCalendarEventAttendee = z.object({
	email: z.string().nullable().optional(),
	displayName: z.string().nullable().optional(),
	organizer: z.boolean().nullable().optional(),
	optional: z.boolean().nullable().optional(),
	responseStatus: z.string().nullable().optional(),
});
const outputCalendarEventAttachment = z.object({
	fileId: z.string().nullable().optional(),
	fileUrl: z.string().nullable().optional(),
	iconLink: z.string().nullable().optional(),
	mimeType: z.string().nullable().optional(),
	title: z.string().nullable().optional(),
});
const outputGoogleCalendarEvent = z.object({
	id: z.string(),
	iCalUID: z.string().nullable().optional(),
	summary: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	location: z.string().nullable().optional(),
	status: z.string().nullable().optional(),
	htmlLink: z.string().nullable().optional(),
	hangoutLink: z.string().nullable().optional(),
	conferenceData: outputCalendarEventConferenceData.nullable().optional(),
	recurrence: z.array(z.string()).nullable().optional(),
	recurringEventId: z.string().nullable().optional(),
	start: outputCalendarEventTime.nullable().optional(),
	end: outputCalendarEventTime.nullable().optional(),
	attendees: z.array(outputCalendarEventAttendee),
	organizer: outputCalendarEventAttendee.nullable().optional(),
	attachments: z.array(outputCalendarEventAttachment),
	updated: z.string().nullable().optional(),
});
const outputCalendarEventTimeline = z.object({
	key: z.string(),
	boxKey: z.string(),
	creatorKey: z.string(),
	isNoShow: z.boolean(),
	geminiNotesSummary: z.string().nullable().optional(),
	googleCalendarEvent: outputGoogleCalendarEvent,
});
const outputBoxTimelineEntryOption2 = z.object({
	type: z.enum(['CALENDAR_EVENT']),
	key: z.string(),
	timelineDate: z.int(),
	obj: outputCalendarEventTimeline,
	children: z.array(z.json()),
});
const outputCommentMention = z.object({
	userKey: z.string(),
	offset: z.int(),
	length: z.int(),
});
const outputCommentReaction = z.object({
	emoji: z.string(),
	timestamp: z.int(),
	userKey: z.string(),
});
const outputCommentReactionSummary = z.object({
	emoji: z.string(),
	count: z.int(),
	users: z.array(outputUserBrief),
});
const outputComment = z.object({
	key: z.string(),
	boxKey: z.string(),
	pipelineKey: z.string(),
	creatorKey: z.string(),
	newsfeedEntryKey: z.string().nullable().optional(),
	timestamp: z.int().nullable().optional(),
	message: z.string().nullable().optional(),
	mentions: z.array(outputCommentMention),
	parent: z.string().nullable().optional(),
	children: z.array(z.string()),
	reactions: z.array(outputCommentReaction),
	reactionSummary: z.array(outputCommentReactionSummary),
	lastSavedTimestamp: z.int().nullable().optional(),
});
const outputBoxTimelineEntryOption3 = z.object({
	type: z.enum(['COMMENT']),
	key: z.string(),
	timelineDate: z.int(),
	obj: outputComment,
	children: z.array(z.json()),
});
const outputFile = z.object({
	fileType: z.string().nullable().optional(),
	fileOwner: z.string().nullable().optional(),
	creationTimestamp: z.int().nullable().optional(),
	lastUpdatedTimestamp: z.int().nullable().optional(),
	size: z.string().nullable().optional(),
	mimeType: z.string().nullable().optional(),
	fileName: z.string().nullable().optional(),
	mainFileName: z.string().nullable().optional(),
	directUrl: z.string().nullable().optional(),
	driveUrl: z.string().nullable().optional(),
	driveFileId: z.string().nullable().optional(),
	driveIconUrl: z.string().nullable().optional(),
	driveOwnerId: z.string().nullable().optional(),
	driveBoxKey: z.string().nullable().optional(),
	isCurrentUserOwnerInDrive: z.boolean(),
	key: z.string(),
	boxKey: z.string(),
	gmailAPIFileId: z.string().nullable().optional(),
	gmailMessageId: z.string().nullable().optional(),
});
const outputBoxTimelineEntryOption4 = z.object({
	type: z.enum(['FILE']),
	key: z.string(),
	timelineDate: z.int(),
	obj: outputFile,
	children: z.array(z.json()),
});
const outputThreadAutobox = z.object({
	threadGmailId: z.string().nullable().optional(),
	autoboxType: z.string().nullable().optional(),
	senderEmailOrDomain: z.string().nullable().optional(),
	creatorKey: z.string().nullable().optional(),
});
const outputThreadSenderTimestamp = z.object({
	email: z.string().nullable().optional(),
	sendTimestamp: z.int().nullable().optional(),
});
const outputThreadMessageSource = z.object({
	userKey: z.string().nullable().optional(),
	messageId: z.string().nullable().optional(),
	threadId: z.string().nullable().optional(),
	hasOauth: z.boolean().nullable().optional(),
	visibility: z.string().nullable().optional(),
	gid: z.string().nullable().optional(),
});
const outputUnifiedThreadSummary = z.object({
	creatorKey: z.string().nullable().optional(),
	boxKey: z.string().nullable().optional(),
	boxKeys: z.array(z.string()),
	threadGmailId: z.string().nullable().optional(),
	pipelineKey: z.string().nullable().optional(),
	creationTimestamp: z.int().nullable().optional(),
	lastUpdatedTimestamp: z.int().nullable().optional(),
	key: z.string().nullable().optional(),
	isRequestingUserOwner: z.boolean(),
	doesRequestingUserHaveThread: z.boolean(),
	requestingUserThreadGmailId: z.string().nullable().optional(),
	lastEmailTimestamp: z.int().nullable().optional(),
	numberOfEmails: z.int(),
	subject: z.string().nullable().optional(),
	fileKeys: z.array(z.string()),
	autoboxLinks: z.array(outputThreadAutobox),
	emailAddresses: z.array(z.string()),
	lastEmailFrom: z.string().nullable().optional(),
	names: z.array(z.string()),
	lastSavedTimestamp: z.int().nullable().optional(),
	senderEmailSendTimestampPairs: z
		.array(outputThreadSenderTimestamp)
		.nullable()
		.optional(),
	sources: z.array(outputThreadMessageSource),
});
const outputBoxTimelineEntryOption5 = z.object({
	type: z.enum(['THREAD']),
	key: z.string(),
	timelineDate: z.int(),
	obj: outputUnifiedThreadSummary,
	children: z.array(z.json()),
});
const outputHangoutsChatConversation = z.object({
	key: z.string(),
	spaceName: z.string(),
	conversationName: z.string(),
	creationTimestamp: z.int(),
	creatorKey: z.string(),
	boxKey: z.string(),
	openUrl: z.string(),
	lastSavedTimestamp: z.int().nullable().optional(),
	lastMessageTimestamp: z.int().nullable().optional(),
	numMessages: z.int(),
	summaryText: z.string().nullable().optional(),
	googleProfileIdsParticipating: z.array(z.string()).nullable().optional(),
});
const outputBoxTimelineEntryOption6 = z.object({
	type: z.enum(['HANGOUTS_CHAT']),
	key: z.string(),
	timelineDate: z.int(),
	obj: outputHangoutsChatConversation,
	children: z.array(z.json()),
});
const outputNewsfeedEntry = z.object({
	key: z.string(),
	creatorKey: z.string().nullable().optional(),
	timestamp: z.int().nullable().optional(),
	newsfeedEntryScope: z.string().nullable().optional(),
	newsfeedEntryOperation: z.string().nullable().optional(),
	newsfeedEntrySpecific: z.string().nullable().optional(),
	specificVariables: z.record(z.string(), z.string()),
	boxKey: z.string().nullable().optional(),
	pipelineKey: z.string().nullable().optional(),
	moved: z.boolean(),
	storyTextGlobal: z.string().nullable().optional(),
	storyTextPipeline: z.string().nullable().optional(),
	storyTextBox: z.string().nullable().optional(),
	userText: z.string().nullable().optional(),
	expandedUserText: z.string().nullable().optional(),
	detailText: z.string().nullable().optional(),
	userImageUrl: z.string().nullable().optional(),
	collapsedEntries: z.array(z.string()),
	lastSavedTimestamp: z.int().nullable().optional(),
});
const outputBoxTimelineEntryOption7 = z.object({
	type: z.enum(['NEWSFEED_ENTRY']),
	key: z.string(),
	timelineDate: z.int(),
	obj: outputNewsfeedEntry,
	children: z.array(z.json()),
});
const outputAgentRunOutput = z.object({
	summary: z.string().nullable().optional(),
	shortSummary: z.string().nullable().optional(),
	didMutation: z.boolean(),
	mutations: z.array(z.string()),
});
const outputAgentRunBrief = z.object({
	id: z.string(),
	agentUserKey: z.string(),
	boxKey: z.string(),
	state: z.string(),
	durationSeconds: z.int(),
	output: outputAgentRunOutput.nullable().optional(),
});
const outputBoxTimelineEntryOption8 = z.object({
	type: z.enum(['AGENT_RUN']),
	key: z.string(),
	timelineDate: z.int(),
	obj: outputAgentRunBrief,
	children: z.array(z.json()),
});
const outputThreadParticipant = z.object({
	sentTimestamp: z.int().nullable().optional(),
	role: z.string().nullable().optional(),
	emailAddress: z.string().nullable().optional(),
	name: z.string().nullable().optional(),
});
const outputSharedDraft = z.object({
	key: z.string(),
	draftId: z.string(),
	threadId: z.string(),
	boxKey: z.string(),
	agentUserKey: z.string(),
	forUserKey: z.string(),
	isReply: z.boolean(),
	status: z.enum(['DRAFT', 'SENT', 'REJECTED', 'RESOLVED_UNKNOWN']),
	subject: z.string().nullable().optional(),
	snippet: z.string().nullable().optional(),
	participants: z.array(outputThreadParticipant),
	creationTimestamp: z.int(),
	lastUpdatedTimestamp: z.int().nullable().optional(),
});
const outputBoxTimelineEntryOption9 = z.object({
	type: z.enum(['SHARED_DRAFT']),
	key: z.string(),
	timelineDate: z.int(),
	obj: outputSharedDraft,
	children: z.array(z.json()),
});
const outputSharedCalendarEvent = z.object({
	key: z.string(),
	lastUpdatedTimestamp: z.int(),
	eventId: z.string(),
	calendarId: z.string(),
	boxKey: z.string(),
	agentUserKey: z.string(),
	forUserKey: z.string(),
	contactEmail: z.string(),
	creationTimestamp: z.int(),
});
const outputBoxTimelineEntryOption10 = z.object({
	type: z.enum(['SHARED_CALENDAR_EVENT']),
	key: z.string(),
	timelineDate: z.int(),
	obj: outputSharedCalendarEvent,
	children: z.array(z.json()),
});
const outputBoxTimelineEntry = z.union([
	outputBoxTimelineEntryOption1,
	outputBoxTimelineEntryOption2,
	outputBoxTimelineEntryOption3,
	outputBoxTimelineEntryOption4,
	outputBoxTimelineEntryOption5,
	outputBoxTimelineEntryOption6,
	outputBoxTimelineEntryOption7,
	outputBoxTimelineEntryOption8,
	outputBoxTimelineEntryOption9,
	outputBoxTimelineEntryOption10,
]);
const outputBoxTimeline = z.object({
	nextPage: z.string().nullable().optional(),
	entries: z.array(outputBoxTimelineEntry),
});
const outputBoxListResponseWithPaging = z.object({
	hasNextPage: z.boolean().optional(),
	results: z.array(outputBox),
	cursor: z.string().nullable().optional(),
});
const inputBoxCreateBody = z.strictObject({
	notes: z.string().nullable().optional(),
	stageKey: z.string().nullable().optional(),
	fields: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.string()),
				personField,
				inputBoxFormulaInput,
			]),
		)
		.nullable()
		.optional(),
	assignedToSharingEntries: z.array(inputAssigneeInput).nullable().optional(),
	linkedBoxKeys: z.array(z.string()).nullable().optional(),
	followerKeys: z.array(z.string()).nullable().optional(),
	contacts: z.array(inputBoxContactLinkBody).nullable().optional(),
	organizations: z.array(inputBoxContactLinkBody).nullable().optional(),
	name: z.string(),
});
const inputBoxBatchUpdateBody = z.strictObject({
	notes: z.string().nullable().optional(),
	stageKey: z.string().nullable().optional(),
	fields: z
		.record(
			z.string(),
			z.union([
				z.string(),
				z.boolean(),
				z.number(),
				z.array(z.string()),
				personField,
				inputBoxFormulaInput,
			]),
		)
		.nullable()
		.optional(),
	assignedToSharingEntries: z.array(inputAssigneeInput).nullable().optional(),
	linkedBoxKeys: z.array(z.string()).nullable().optional(),
	followerKeys: z.array(z.string()).nullable().optional(),
	contacts: z.array(inputBoxContactLinkBody).nullable().optional(),
	organizations: z.array(inputBoxContactLinkBody).nullable().optional(),
	name: z.string().nullable().optional(),
	pipelineKey: z.string().nullable().optional(),
	boxKey: z.string(),
});
const outputPipelineDropdownItem = z.object({
	key: z.string().nullable().optional(),
	name: z.string(),
});
const outputPipelineDropdownSettings = z.object({
	items: z.array(outputPipelineDropdownItem),
});
const outputPipelineTagItem = z.object({ key: z.string(), tag: z.string() });
const outputPipelineTagSettings = z.object({
	tags: z.array(outputPipelineTagItem),
});
const outputPipelineAiSettings = z.object({
	prompt: z.string(),
	source: z.enum(['BOX_TIMELINE', 'WEB_CRAWLING']),
});
const outputPipelineField = z.object({
	key: z.string(),
	name: z.string(),
	type: z.enum([
		'TEXT_INPUT',
		'DROPDOWN',
		'CHECKBOX',
		'DATE',
		'PERSON',
		'FORMULA',
		'TAG',
		'TEAM_CONTACT',
		'TEAM_ORGANIZATION',
	]),
	defaultValue: z.json().optional(),
	lastDefaultValueUpdatedTimestamp: z.int().nullable().optional(),
	lastUpdatedTimestamp: z.int().nullable().optional(),
	dropdownSettings: outputPipelineDropdownSettings.nullable().optional(),
	tagSettings: outputPipelineTagSettings.nullable().optional(),
	aiSettings: outputPipelineAiSettings,
});
const outputPipelineStageColor = z.object({
	foregroundColor: z.string(),
	backgroundColor: z.string(),
});
const outputPipelineStage = z.object({
	key: z.string(),
	name: z.string(),
	color: outputPipelineStageColor,
	isColorFromTheme: z.boolean(),
	boxCount: z.int(),
});
const outputWorkflowTheme = z.enum([
	'DEFAULT',
	'STREAK',
	'RAINBOW_SATURATED',
	'RAINBOW_FADED',
	'TRAFFIC_LIGHT_SATURATED',
	'TRAFFIC_LIGHT_FADED',
	'LAKESIDE_SATURATED',
	'LAKESIDE_FADED',
	'SUNSET_SATURATED',
	'SUNSET_FADED',
	'SUMMER_SATURATED',
	'SUMMER_FADED',
	'HALLOWEEN_SATURATED',
	'HALLOWEEN_FADED',
	'GREYSCALE',
	'BLUEGREY',
	'RED',
	'YELLOWORANGE',
	'GREEN',
	'TEAL',
	'CYAN',
	'BLUE',
	'INDIGO',
	'DEEPPURPLE',
	'VIOLET',
	'PINK',
]);
const outputAction = z.enum([
	'GET',
	'UPDATE',
	'DELETE',
	'CREATE',
	'CHANGE_PERMISSIONS',
	'CHANGE_ADMINS',
	'SET_TEAM',
	'RESTRICT_SHARING',
	'OVERRIDE_SHARING_RESTRICTION',
	'OVERRIDE_VALIDATOR',
	'RESIZE',
	'HIDE',
	'FREEZE',
	'OPTIONS',
	'FORMAT',
	'ORDER',
	'SUMMARY',
	'EXPORT',
	'FLOW_PAUSE_RESUME',
	'FLOW_VIEW_LOGS',
	'GET_BOXES',
]);
const outputPipelinePermission = z.object({
	entityType: z.string(),
	action: outputAction,
	conditionalCheck: z.enum([
		'NONE',
		'ASSIGNED_TO',
		'FIELD_COMPARISON',
		'STAGE',
		'CREATOR',
		'BOX_UPDATE',
		'BOX_VIEW',
		'UNARCHIVED',
	]),
	params: z.record(z.string(), z.string()).nullable().optional(),
});
const outputPipelinePermissionSet = z.object({
	permissions: z.array(outputPipelinePermission),
	userAssignable: z.boolean(),
});
const outputPipelineSharingEntry = z.object({
	userKey: z.string(),
	permissionSetName: z.string(),
	email: z.string().nullable().optional(),
	displayName: z.string().nullable().optional(),
	fullName: z.string().nullable().optional(),
	givenName: z.string().nullable().optional(),
	image: z.string().nullable().optional(),
	userType: z.string().nullable().optional(),
	isReadOnly: z.boolean().nullable().optional(),
});
const outputPipeline = z.object({
	key: z.string(),
	teamKey: z.string().nullable().optional(),
	creatorKey: z.string(),
	name: z.string(),
	icon: z.string(),
	description: z.string().nullable().optional(),
	sharingRestrictedToTeam: z.boolean().nullable().optional(),
	fields: z.array(outputPipelineField),
	stages: z.record(z.string(), outputPipelineStage),
	stageOrder: z.array(z.string()),
	stageColorTheme: outputWorkflowTheme,
	creationTimestamp: z.int(),
	lastUpdatedTimestamp: z.int(),
	formulasLastUpdatedTimestamp: z.int().nullable().optional(),
	customPermissionSets: z.record(z.string(), outputPipelinePermissionSet),
	defaultPermissionSetName: z.string(),
	aclEntries: z.array(outputPipelineSharingEntry),
	creationSourceType: z.enum([
		'HUMAN',
		'SYSTEM_ONBOARDING',
		'AI_PIPELINE_CREATOR',
		'TEMPLATE',
		'EMAIL_AI',
	]),
	boxCount: z.int(),
	lastSavedTimestamp: z.int(),
});
const outputPipelineListResponseWithPaging = z.object({
	hasNextPage: z.boolean().optional(),
	results: z.array(outputPipeline),
	cursor: z.string().nullable().optional(),
});
const inputPipelineFieldCreate = z.strictObject({
	name: z.string(),
	type: z.enum([
		'TEXT_INPUT',
		'DROPDOWN',
		'CHECKBOX',
		'DATE',
		'PERSON',
		'FORMULA',
		'TAG',
		'TEAM_CONTACT',
		'TEAM_ORGANIZATION',
	]),
	defaultValue: z.string().nullable().optional(),
});
const inputPipelineCreate = z.strictObject({
	name: z.string(),
	teamKey: z.string(),
	stages: z.array(z.string()),
	icon: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	templateType: z.string().nullable().optional(),
	fields: z.array(inputPipelineFieldCreate).nullable().optional(),
	defaultPermissionSetName: z.string().nullable().optional(),
	sharingRestrictedToTeam: z.boolean().nullable().optional(),
});
const inputPipelinePermissionInput = z.strictObject({
	entityType: z.string(),
	action: outputAction,
	conditionalCheck: z.enum([
		'NONE',
		'ASSIGNED_TO',
		'FIELD_COMPARISON',
		'STAGE',
		'CREATOR',
		'BOX_UPDATE',
		'BOX_VIEW',
		'UNARCHIVED',
	]),
	params: z.record(z.string(), z.string()).nullable().optional(),
});
const inputPipelinePermissionSetInput = z.strictObject({
	permissions: z.array(inputPipelinePermissionInput),
	userAssignable: z.boolean().optional(),
});
const inputPipelineSharingEntryInput = z.strictObject({
	userKey: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
	permissionSetName: z.string(),
});
const inputPipelineUpdate = z.strictObject({
	teamKey: z.string().nullable().optional(),
	icon: z.string().nullable().optional(),
	name: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	sharingRestrictedToTeam: z.boolean().nullable().optional(),
	stageOrder: z.array(z.string()).nullable().optional(),
	stageColorTheme: z.string().nullable().optional(),
	customPermissionSets: z
		.record(z.string(), inputPipelinePermissionSetInput)
		.nullable()
		.optional(),
	defaultPermissionSetName: z.string().nullable().optional(),
	aclEntries: z.array(inputPipelineSharingEntryInput).nullable().optional(),
});
const inputPipelineFieldDropdownItemUpdate = z.strictObject({
	key: z.string().nullable().optional(),
	name: z.string().nullable().optional(),
});
const inputPipelineFieldDropdownSettingsUpdate = z.strictObject({
	items: z.array(inputPipelineFieldDropdownItemUpdate).nullable().optional(),
});
const inputPipelineFieldTagItemUpdate = z.strictObject({
	key: z.string().nullable().optional(),
	tag: z.string().nullable().optional(),
});
const inputPipelineFieldTagSettingsUpdate = z.strictObject({
	tags: z.array(inputPipelineFieldTagItemUpdate).nullable().optional(),
});
const inputPipelineFieldAiSettingsUpdate = z.strictObject({
	prompt: z.string().nullable().optional(),
	source: z.string().nullable().optional(),
});
const inputPipelineFieldUpdate = z.strictObject({
	name: z.string().nullable().optional(),
	defaultValue: z.string().nullable().optional(),
	dropdownSettings: inputPipelineFieldDropdownSettingsUpdate
		.nullable()
		.optional(),
	tagSettings: inputPipelineFieldTagSettingsUpdate.nullable().optional(),
	aiSettings: inputPipelineFieldAiSettingsUpdate.nullable().optional(),
});
const inputPipelineStageColor = z.strictObject({
	foregroundColor: z.string(),
	backgroundColor: z.string(),
});
const inputPipelineStageCreate = z.strictObject({
	name: z.string(),
	color: inputPipelineStageColor.nullable().optional(),
});
const inputPipelineStageUpdate = z.strictObject({
	name: z.string().nullable().optional(),
	color: inputPipelineStageColor.nullable().optional(),
});
const outputContactLink = z.object({
	key: z.string(),
	isMagicLinked: z.boolean(),
	creationTimestamp: z.int().nullable().optional(),
});
const outputContact = z.object({
	key: z.string(),
	teamKey: z.string(),
	givenName: z.string().nullable().optional(),
	familyName: z.string().nullable().optional(),
	other: z.string().nullable().optional(),
	title: z.string().nullable().optional(),
	emailAddresses: z.array(z.string()),
	phoneNumbers: z.array(z.string()),
	addresses: z.array(z.string()),
	domains: z.array(z.string()),
	normalizedDomains: z.array(z.string()),
	twitterHandle: z.string().nullable().optional(),
	facebookHandle: z.string().nullable().optional(),
	linkedinHandle: z.string().nullable().optional(),
	instagramHandle: z.string().nullable().optional(),
	photoUrl: z.string().nullable().optional(),
	lastSavedUserKey: z.string().nullable().optional(),
	creatorKey: z.string().nullable().optional(),
	creationDate: z.int().nullable().optional(),
	versionTimestamp: z.int().nullable().optional(),
	lastSavedTimestamp: z.int().nullable().optional(),
	lastEnrichmentTimestamp: z.int().nullable().optional(),
	contactLinks: z.array(outputContactLink),
	orgLinks: z.array(outputContactLink),
	fields: z.record(z.string(), z.string()),
});
const outputTaskAction = z.object({
	type: z.enum(['EMAIL', 'SCHEDULE', 'CALL', 'FOLLOW_UP']),
	value: z.string(),
	contact: outputContact,
});
const outputTask = z.object({
	sortOrder: z.string().nullish(),
	key: z.string(),
	boxKey: z.string(),
	pipelineKey: z.string(),
	creatorKey: z.string(),
	creator: outputUserBrief,
	assignedTo: z.array(outputUserBrief),
	creationDate: z.int(),
	lastSavedTimestamp: z.int(),
	lastStatusChangeDate: z.int(),
	dueDate: z.int().nullable().optional(),
	text: z.string(),
	actions: z.array(outputTaskAction).nullable().optional(),
	status: z.enum(['NOT_DONE', 'DONE']),
	reminderStatus: z.enum([
		'NONE',
		'SCHEDULED',
		'REMINDED',
		'ERROR_ON_REMINDER',
		'NOT_REMINDED_BECAUSE_TASK_DONE',
	]),
	meetingKey: z.string().nullable().optional(),
});
const outputTaskListResponseWithPaging = z.object({
	hasNextPage: z.boolean().optional(),
	results: z.array(outputTask),
	cursor: z.string().nullable().optional(),
});
const inputTaskCreateBody = z.strictObject({
	text: z.string(),
	dueDate: z.int().nullable().optional(),
	assignedTo: z.array(inputAssigneeInput).nullable().optional(),
	meetingKey: z.string().nullable().optional(),
	isDraft: z.boolean().nullable().optional(),
	teamContactKey: z.string().nullable().optional(),
	draft: z.boolean().optional(),
});
const inputTaskUpdateBody = z.strictObject({
	text: z.string().nullable().optional(),
	dueDate: z.int().nullable().optional(),
	status: z.string().nullable().optional(),
	assignedTo: z.array(inputAssigneeInput).nullable().optional(),
	meetingKey: z.string().nullable().optional(),
	isDraft: z.boolean().nullable().optional(),
	draft: z.boolean().optional(),
});
const outputSearchBoxResult = z.object({
	boxKey: z.string(),
	name: z.string().nullable().optional(),
	lastUpdatedTimestamp: z.int(),
	assignedToKeys: z.array(z.string()).nullable().optional(),
	stageKey: z.string().nullable().optional(),
	pipelineKey: z.string().nullable().optional(),
});
const outputSearchContactResult = z.object({
	givenName: z.string().nullable().optional(),
	familyName: z.string().nullable().optional(),
	other: z.string().nullable().optional(),
	key: z.string().nullable().optional(),
	title: z.string().nullable().optional(),
	addresses: z.array(z.string()).nullable().optional(),
	emailAddresses: z.array(z.string()).nullable().optional(),
	phoneNumbers: z.array(z.string()).nullable().optional(),
});
const outputSearchOrganizationResult = z.object({
	name: z.string().nullable().optional(),
	other: z.string().nullable().optional(),
	key: z.string().nullable().optional(),
	industry: z.string().nullable().optional(),
	employeeCount: z.string().nullable().optional(),
	logoURL: z.string().nullable().optional(),
	normalizedDomains: z.array(z.string()).nullable().optional(),
	domains: z.array(z.string()).nullable().optional(),
	addresses: z.array(z.string()).nullable().optional(),
});
const outputSearchResults = z.object({
	boxes: z.array(outputSearchBoxResult),
	contacts: z.array(outputSearchContactResult),
	orgs: z.array(outputSearchOrganizationResult),
});
const outputSearchResponse = z.object({
	results: outputSearchResults,
	query: z.string().nullable().optional(),
	page: z.int(),
});
const outputColoredIconName = z.enum([
	'smart_toy',
	'family_star',
	'headset_mic',
	'support_agent',
	'person_search',
	'document_search',
	'stethoscope',
	'insert_chart',
	'code_xml',
	'frame_bug',
	'build',
	'sell',
	'attach_money',
	'money_bag',
	'delivery_truck_speed',
	'package_2',
	'notifications',
	'handshake',
]);
const outputColoredIcon = z.object({
	icon: outputColoredIconName,
	foregroundColor: z.string(),
	backgroundColor: z.string(),
});
const outputUser = z.object({
	email: z.string(),
	creationTimestamp: z.int(),
	lastUpdatedTimestamp: z.int(),
	lastSavedTimestamp: z.int(),
	lastSeenTimestamp: z.int().nullable().optional(),
	googleProfileId: z.string().nullable().optional(),
	googleProfilePhotoUrl: z.string().nullable().optional(),
	avatarIcon: outputColoredIcon.nullable().optional(),
	googleProfileLink: z.string().nullable().optional(),
	googleProfileFullName: z.string().nullable().optional(),
	googleProfileFirstName: z.string().nullable().optional(),
	googleProfileLastName: z.string().nullable().optional(),
	timezoneId: z.string().nullable().optional(),
	userType: z.enum(['HUMAN', 'AGENT']),
	securityReportOnTeamsPipelines: z.boolean(),
	externalSharingRestrictionOnTeamsPipelines: z.boolean(),
	automaticallySendInvoiceEmails: z.boolean(),
	emailsToSendInvoiceTo: z.array(z.string()).nullable().optional(),
	customerSpecifiedInvoiceData: z.string().nullable().optional(),
	firstOauthTimestamp: z.int().nullable().optional(),
	wantsTaskDigestEmail: z.boolean(),
	displayName: z.string(),
	key: z.string(),
});
const inputColoredIconBody = z.strictObject({
	icon: outputColoredIconName,
	foregroundColor: z.string(),
	backgroundColor: z.string(),
});
const inputUserUpdateBody = z.strictObject({
	timezoneId: z.string().nullable().optional(),
	firstName: z.string().nullable().optional(),
	lastName: z.string().nullable().optional(),
	avatarIcon: inputColoredIconBody.nullable().optional(),
	automaticallySendInvoiceEmails: z.boolean().nullable().optional(),
	emailsToSendInvoiceTo: z.array(z.string()).nullable().optional(),
	customerSpecifiedInvoiceData: z.string().nullable().optional(),
});
const outputUserListResponseWithPaging = z.object({
	hasNextPage: z.boolean().optional(),
	results: z.array(outputUser),
	cursor: z.string().nullable().optional(),
});
const outputUserSettings = z.object({
	streakIt: z.boolean(),
	listIndicatorType: z.array(
		z.enum(['pipeline', 'box', 'stage', 'assignedTo']),
	),
	pixelTrackingDefaultOn: z.boolean(),
	snippetAutoComplete: z.boolean(),
	pipelineShared: z.array(z.enum(['email', 'desktopNotification'])),
	followedBox: z.boolean(),
	followedBoxStageChange: z.array(z.enum(['email', 'desktopNotification'])),
	followedBoxNewComment: z.array(z.enum(['email', 'desktopNotification'])),
	followedAssignedToMe: z.array(z.enum(['email', 'desktopNotification'])),
	followedAssignedToSelf: z.array(z.enum(['email', 'desktopNotification'])),
	followedBoxDataChange: z.array(z.enum(['email', 'desktopNotification'])),
	anyBox: z.boolean(),
	anyBoxStageChange: z.array(z.enum(['email', 'desktopNotification'])),
	anyBoxNewComment: z.array(z.enum(['email', 'desktopNotification'])),
	anyBoxDataChange: z.array(z.enum(['email', 'desktopNotification'])),
	newBox: z.array(z.enum(['email', 'desktopNotification'])),
	tasks: z.array(z.enum(['email', 'desktopNotification'])),
	tasksCompleted: z.array(z.enum(['email', 'desktopNotification'])),
	meetings: z.array(z.enum(['email', 'desktopNotification'])),
	importJobStatus: z.array(z.enum(['email', 'desktopNotification'])),
	firstTrackedThreadRead: z.array(z.enum(['email', 'desktopNotification'])),
	firstTrackedThreadClick: z.array(z.enum(['email', 'desktopNotification'])),
});
const inputUserSettingsV2Body = z.strictObject({
	streakIt: z.boolean().nullable().optional(),
	listIndicatorType: z
		.array(z.enum(['pipeline', 'box', 'stage', 'assignedTo']))
		.nullable()
		.optional(),
	pixelTrackingDefaultOn: z.boolean().nullable().optional(),
	snippetAutoComplete: z.boolean().nullable().optional(),
	pipelineShared: z
		.array(z.enum(['email', 'desktopNotification']))
		.nullable()
		.optional(),
	followedBox: z.boolean().nullable().optional(),
	followedBoxStageChange: z
		.array(z.enum(['email', 'desktopNotification']))
		.nullable()
		.optional(),
	followedBoxNewComment: z
		.array(z.enum(['email', 'desktopNotification']))
		.nullable()
		.optional(),
	followedAssignedToMe: z
		.array(z.enum(['email', 'desktopNotification']))
		.nullable()
		.optional(),
	followedAssignedToSelf: z
		.array(z.enum(['email', 'desktopNotification']))
		.nullable()
		.optional(),
	followedBoxDataChange: z
		.array(z.enum(['email', 'desktopNotification']))
		.nullable()
		.optional(),
	anyBox: z.boolean().nullable().optional(),
	anyBoxStageChange: z
		.array(z.enum(['email', 'desktopNotification']))
		.nullable()
		.optional(),
	anyBoxNewComment: z
		.array(z.enum(['email', 'desktopNotification']))
		.nullable()
		.optional(),
	anyBoxDataChange: z
		.array(z.enum(['email', 'desktopNotification']))
		.nullable()
		.optional(),
	newBox: z
		.array(z.enum(['email', 'desktopNotification']))
		.nullable()
		.optional(),
	tasks: z
		.array(z.enum(['email', 'desktopNotification']))
		.nullable()
		.optional(),
	tasksCompleted: z
		.array(z.enum(['email', 'desktopNotification']))
		.nullable()
		.optional(),
	meetings: z
		.array(z.enum(['email', 'desktopNotification']))
		.nullable()
		.optional(),
	importJobStatus: z
		.array(z.enum(['email', 'desktopNotification']))
		.nullable()
		.optional(),
	firstTrackedThreadRead: z
		.array(z.enum(['email', 'desktopNotification']))
		.nullable()
		.optional(),
	firstTrackedThreadClick: z
		.array(z.enum(['email', 'desktopNotification']))
		.nullable()
		.optional(),
});
const outputCommentListResponseWithPaging = z.object({
	hasNextPage: z.boolean().optional(),
	results: z.array(outputComment),
	cursor: z.string().nullable().optional(),
});
const inputCommentMentionBody = z.strictObject({
	userKey: z.string(),
	offset: z.int().optional(),
	length: z.int().optional(),
});
const inputCommentCreateBody = z.strictObject({
	message: z.string(),
	mentions: z.array(inputCommentMentionBody).nullable().optional(),
	parent: z.string().nullable().optional(),
	searchForAtMentions: z.boolean().nullable().optional(),
	disableNotifications: z.boolean().optional(),
});
const inputCommentUpdateBody = z.strictObject({
	message: z.string().nullable().optional(),
	mentions: z.array(inputCommentMentionBody).nullable().optional(),
});
const inputCommentReactionBody = z.strictObject({ emoji: z.string() });
const outputMeetingListResponseWithPaging = z.object({
	hasNextPage: z.boolean().optional(),
	results: z.array(outputMeeting),
	cursor: z.string().nullable().optional(),
});
const inputMeetingCreateBody = z.strictObject({
	meetingType: z.enum(['CALL_LOG', 'MEETING_NOTES']),
	startTimestamp: z.int(),
	duration: z.int().optional(),
	notes: z.string().nullable().optional(),
	taskKeys: z.array(z.string()).nullable().optional(),
	isDraft: z.boolean().optional(),
});
const inputMeetingUpdateBody = z.strictObject({
	meetingType: z.string().nullable().optional(),
	startTimestamp: z.int().nullable().optional(),
	duration: z.int().nullable().optional(),
	notes: z.string().nullable().optional(),
	isDraft: z.boolean().nullable().optional(),
	taskKeys: z.array(z.string()).nullable().optional(),
});
const inputContactLinkInput = z.strictObject({
	key: z.string(),
	isMagicLinked: z.boolean().optional(),
	creationTimestamp: z.int().nullable().optional(),
});
const inputContactUpdate = z.strictObject({
	givenName: z.string().nullable().optional(),
	familyName: z.string().nullable().optional(),
	title: z.string().nullable().optional(),
	other: z.string().nullable().optional(),
	emailAddresses: z.array(z.string()).nullable().optional(),
	phoneNumbers: z.array(z.string()).nullable().optional(),
	addresses: z.array(z.string()).nullable().optional(),
	domains: z.array(z.string()).nullable().optional(),
	twitterHandle: z.string().nullable().optional(),
	facebookHandle: z.string().nullable().optional(),
	linkedinHandle: z.string().nullable().optional(),
	instagramHandle: z.string().nullable().optional(),
	photoUrl: z.string().nullable().optional(),
	fields: z.record(z.string(), z.string()).nullable().optional(),
	contactLinks: z.array(inputContactLinkInput).nullable().optional(),
	orgLinks: z.array(inputContactLinkInput).nullable().optional(),
});
const outputContactPage = z.object({
	results: z.array(outputContact),
	cursor: z.string().nullable().optional(),
});
const inputContactCreate = z.strictObject({
	givenName: z.string().nullable().optional(),
	familyName: z.string().nullable().optional(),
	title: z.string().nullable().optional(),
	other: z.string().nullable().optional(),
	emailAddresses: z.array(z.string()).nullable().optional(),
	phoneNumbers: z.array(z.string()).nullable().optional(),
	addresses: z.array(z.string()).nullable().optional(),
	domains: z.array(z.string()).nullable().optional(),
	twitterHandle: z.string().nullable().optional(),
	facebookHandle: z.string().nullable().optional(),
	linkedinHandle: z.string().nullable().optional(),
	instagramHandle: z.string().nullable().optional(),
	photoUrl: z.string().nullable().optional(),
});
const outputTeamDropdownItem = z.object({ key: z.string(), name: z.string() });
const outputTeamDropdownSettings = z.object({
	items: z.array(outputTeamDropdownItem),
});
const outputTeamField = z.object({
	name: z.string(),
	key: z.string(),
	type: z.enum([
		'TEXT_INPUT',
		'DROPDOWN',
		'CHECKBOX',
		'DATE',
		'PERSON',
		'FORMULA',
		'TAG',
		'TEAM_CONTACT',
		'TEAM_ORGANIZATION',
	]),
	defaultValue: z.string().nullable().optional(),
	lastDefaultValueUpdatedTimestamp: z.int().nullable().optional(),
	lastUpdatedTimestamp: z.int().nullable().optional(),
	dropdownSettings: outputTeamDropdownSettings.nullable().optional(),
	tagSettings: outputPipelineTagSettings.nullable().optional(),
});
const inputTeamDropdownItem = z.strictObject({
	key: z.string(),
	name: z.string(),
});
const inputTeamDropdownSettingsUpdate = z.strictObject({
	items: z.array(inputTeamDropdownItem),
});
const inputTeamTagItem = z.strictObject({ key: z.string(), tag: z.string() });
const inputTeamTagSettingsUpdate = z.strictObject({
	tags: z.array(inputTeamTagItem),
});
const inputDirectoryFieldBody = z.strictObject({
	name: z.string(),
	type: z.enum([
		'TEXT_INPUT',
		'DROPDOWN',
		'CHECKBOX',
		'DATE',
		'PERSON',
		'FORMULA',
		'TAG',
		'TEAM_CONTACT',
		'TEAM_ORGANIZATION',
	]),
	defaultValue: z.string().nullable().optional(),
	dropdownSettings: inputTeamDropdownSettingsUpdate.nullable().optional(),
	tagSettings: inputTeamTagSettingsUpdate.nullable().optional(),
});
const inputDirectoryFieldValueUpdateBody = z.strictObject({
	value: z.string(),
});
const outputOrganization = z.object({
	key: z.string(),
	teamKey: z.string(),
	name: z.string().nullable().optional(),
	other: z.string().nullable().optional(),
	domains: z.array(z.string()),
	normalizedDomains: z.array(z.string()),
	industry: z.string().nullable().optional(),
	phoneNumbers: z.array(z.string()),
	addresses: z.array(z.string()),
	employeeCount: z.string().nullable().optional(),
	logoURL: z.string().nullable().optional(),
	twitterHandle: z.string().nullable().optional(),
	facebookHandle: z.string().nullable().optional(),
	linkedinHandle: z.string().nullable().optional(),
	instagramHandle: z.string().nullable().optional(),
	lastSavedUserKey: z.string().nullable().optional(),
	creatorKey: z.string().nullable().optional(),
	creationDate: z.int().nullable().optional(),
	versionTimestamp: z.int().nullable().optional(),
	lastSavedTimestamp: z.int().nullable().optional(),
	lastEnrichmentTimestamp: z.int().nullable().optional(),
	contactLinks: z.array(outputContactLink),
	orgLinks: z.array(outputContactLink),
	fields: z.record(z.string(), z.string()),
});
const inputOrganizationUpdateBody = z.strictObject({
	name: z.string().nullable().optional(),
	other: z.string().nullable().optional(),
	domains: z.array(z.string()).nullable().optional(),
	industry: z.string().nullable().optional(),
	phoneNumbers: z.array(z.string()).nullable().optional(),
	addresses: z.array(z.string()).nullable().optional(),
	employeeCount: z.string().nullable().optional(),
	logoURL: z.string().nullable().optional(),
	twitterHandle: z.string().nullable().optional(),
	facebookHandle: z.string().nullable().optional(),
	linkedinHandle: z.string().nullable().optional(),
	instagramHandle: z.string().nullable().optional(),
	contactLinks: z.array(inputContactLinkInput).nullable().optional(),
	orgLinks: z.array(inputContactLinkInput).nullable().optional(),
	fields: z.record(z.string(), z.string()).nullable().optional(),
});
const outputOrganizationPage = z.object({
	results: z.array(outputOrganization),
	cursor: z.string().nullable().optional(),
});
const inputOrganizationCreateBody = z.strictObject({
	name: z.string().nullable().optional(),
	other: z.string().nullable().optional(),
	domains: z.array(z.string()).nullable().optional(),
	industry: z.string().nullable().optional(),
	phoneNumbers: z.array(z.string()).nullable().optional(),
	addresses: z.array(z.string()).nullable().optional(),
	employeeCount: z.string().nullable().optional(),
	logoURL: z.string().nullable().optional(),
	twitterHandle: z.string().nullable().optional(),
	facebookHandle: z.string().nullable().optional(),
	linkedinHandle: z.string().nullable().optional(),
	instagramHandle: z.string().nullable().optional(),
});
const outputSnippetTemplate = z.object({
	subject: z.string().nullable().optional(),
	bodyHtml: z.string(),
	bodyText: z.string(),
	variables: z.array(z.string()),
});
const outputSnippet = z.object({
	key: z.string(),
	snippetName: z.string().nullable().optional(),
	snippetText: z.string().nullable().optional(),
	snippetType: z.enum(['HTML', 'TEXT']),
	subject: z.string().nullable().optional(),
	template: outputSnippetTemplate.nullable().optional(),
	snippetKeyShortcut: z.string().nullable().optional(),
	userKey: z.string().nullable().optional(),
	pipelineKey: z.string().nullable().optional(),
	partOfPipeline: z.boolean().nullable().optional(),
	creationDate: z.int().nullable().optional(),
	lastSavedTimestamp: z.int(),
});
const outputSnippetListResponseWithPaging = z.object({
	hasNextPage: z.boolean().optional(),
	results: z.array(outputSnippet),
	cursor: z.string().nullable().optional(),
});
const inputSnippetCreateBody = z.strictObject({
	snippetName: z.string(),
	snippetText: z.string().nullable().optional(),
	snippetType: z.string().nullable().optional(),
	subject: z.string().nullable().optional(),
	snippetKeyShortcut: z.string().nullable().optional(),
	pipelineKey: z.string().nullable().optional(),
});
const inputSnippetUpdateBody = z.strictObject({
	snippetName: z.string().nullable().optional(),
	snippetText: z.string().nullable().optional(),
	subject: z.string().nullable().optional(),
	snippetKeyShortcut: z.string().nullable().optional(),
	pipelineKey: z.string().nullable().optional(),
	partOfPipeline: z.boolean().nullable().optional(),
});
const outputWebHookEvent = z.enum([
	'BOX_CREATE',
	'BOX_PRESENCE_CHANGED',
	'STAGE_CREATE',
	'BOX_NEW_EMAIL_ADDRESS',
	'BOX_EDIT',
	'BOX_CHANGE_STAGE',
	'BOX_CHANGE_PIPELINE',
	'BOX_DELETE',
	'COMMENT_CREATE',
	'TASK_CREATE',
	'TASK_COMPLETE',
	'TASK_DUE',
	'TASK_UPDATED',
	'BOX_NEW_EMAIL_RECEIVED',
	'CONTACT_CREATE',
	'ORG_CREATE',
	'CONTACT_UPDATE',
	'ORG_UPDATE',
	'CONTACT_DELETE',
	'ORG_DELETE',
	'MEETING_CREATE',
	'MEETING_UPDATE',
	'THREAD_ADDED_TO_BOX',
	'THREAD_REMOVED_FROM_BOX',
]);
const outputWebHook = z.object({
	key: z.string(),
	event: outputWebHookEvent,
	targetUrl: z.string(),
	pipelineKey: z.string().nullable().optional(),
	teamKey: z.string().nullable().optional(),
	userKey: z.string(),
	creationDate: z.int().nullable().optional(),
	lastSavedTimestamp: z.int(),
});
const outputWebHookListResponse = z.object({ results: z.array(outputWebHook) });
const inputWebHookCreateBody = z.strictObject({
	event: outputWebHookEvent,
	targetUrl: z
		.string()
		.min(1)
		.refine((value) => z.url({ protocol: /^https$/ }).safeParse(value).success),
	pipelineKey: z.string().nullable().optional(),
	teamKey: z.string().nullable().optional(),
	token: z.string().nullable().optional(),
});
const inputWebHookUpdateBody = z.strictObject({
	event: z.string().nullable().optional(),
	targetUrl: z
		.string()
		.min(1)
		.refine((value) => z.url({ protocol: /^https$/ }).safeParse(value).success)
		.nullable()
		.optional(),
	token: z.string().nullable().optional(),
});
const inputTeamCreateBody = z.strictObject({
	name: z.string(),
	members: z.array(inputAssigneeInput),
});
const outputTeamMember = z.object({
	userKey: z.string(),
	role: z.enum(['Member', 'Owner', 'PayerOnly', 'ArchiveOnly']),
	inviteDate: z.int(),
	inviteStatus: z.enum(['Pending', 'Accepted']),
	displayName: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
	fullName: z.string().nullable().optional(),
	givenName: z.string().nullable().optional(),
	image: z.string().nullable().optional(),
	userType: z.string().nullable().optional(),
	emailSharing: z.enum(['None', 'Existence']),
});
const outputTeamAclEntry = z.object({
	userKey: z.string(),
	permissionSetName: z.string(),
	isReadOnly: z.boolean(),
});
const outputTeamBasedPermissions = z.object({
	defaultPermissionSetName: z.string().nullable().optional(),
	aclEntries: z.array(outputTeamAclEntry),
});
const outputTeamFieldSettings = z.object({
	fields: z.record(z.string(), outputTeamField),
});
const outputTeam = z.object({
	key: z.string(),
	creationDate: z.int(),
	creator: z.string(),
	members: z.array(outputTeamMember),
	name: z.string(),
	sharingRestrictedToTeam: z.boolean(),
	apiKeyCreationRestrictedToOwners: z.boolean(),
	mcpAccessRestrictedToOwners: z.boolean(),
	automaticallyApproveJoinRequests: z.boolean(),
	automaticallySendInvoiceEmails: z.boolean(),
	emailsToSendInvoiceTo: z.array(z.string()),
	billingAdmin: z.string().nullable().optional(),
	lastSavedTimestamp: z.int(),
	contactOrgListPermissions: z.record(z.string(), outputTeamBasedPermissions),
	contactSettings: outputTeamFieldSettings,
	organizationSettings: outputTeamFieldSettings,
});
const inputTeamMemberUpdate = z.strictObject({
	userKey: z.string().nullable().optional(),
	email: z.string().nullable().optional(),
	role: z.string().nullable().optional(),
	inviteStatus: z.string().nullable().optional(),
	emailSharing: z.string().nullable().optional(),
});
const inputTeamAclEntryUpdate = z.strictObject({
	userKey: z.string(),
	permissionSetName: z.string(),
});
const inputTeamBasedPermissionsUpdate = z.strictObject({
	defaultPermissionSetName: z.string().nullable().optional(),
	aclEntries: z.array(inputTeamAclEntryUpdate).nullable().optional(),
});
const inputTeamFieldUpdate = z.strictObject({
	name: z.string(),
	key: z.string().nullable().optional(),
	type: z.enum([
		'TEXT_INPUT',
		'DROPDOWN',
		'CHECKBOX',
		'DATE',
		'PERSON',
		'FORMULA',
		'TAG',
		'TEAM_CONTACT',
		'TEAM_ORGANIZATION',
	]),
	defaultValue: z.string().nullable().optional(),
	lastDefaultValueUpdatedTimestamp: z.int().nullable().optional(),
	lastUpdatedTimestamp: z.int().nullable().optional(),
	dropdownSettings: inputTeamDropdownSettingsUpdate.nullable().optional(),
	tagSettings: inputTeamTagSettingsUpdate.nullable().optional(),
});
const inputTeamFieldSettingsUpdate = z.strictObject({
	fields: z.record(z.string(), inputTeamFieldUpdate),
});
const inputTeamUpdateBody = z.strictObject({
	name: z.string().nullable().optional(),
	sharingRestrictedToTeam: z.boolean().nullable().optional(),
	apiKeyCreationRestrictedToOwners: z.boolean().nullable().optional(),
	mcpAccessRestrictedToOwners: z.boolean().nullable().optional(),
	automaticallyApproveJoinRequests: z.boolean().nullable().optional(),
	automaticallySendInvoiceEmails: z.boolean().nullable().optional(),
	emailsToSendInvoiceTo: z.array(z.string()).nullable().optional(),
	members: z.array(inputTeamMemberUpdate).nullable().optional(),
	contactOrgListPermissions: z
		.record(z.string(), inputTeamBasedPermissionsUpdate)
		.nullable()
		.optional(),
	contactSettings: inputTeamFieldSettingsUpdate.nullable().optional(),
	organizationSettings: inputTeamFieldSettingsUpdate.nullable().optional(),
});
const outputTeamListResponseWithPaging = z.object({
	hasNextPage: z.boolean().optional(),
	results: z.array(outputTeam),
	cursor: z.string().nullable().optional(),
});
export const streakEndpointInputSchemas = {
	'boxes.getBox': z.strictObject({ boxKey: z.string() }),
	'boxes.updateBox': z.strictObject({
		boxKey: z.string(),
		overrideValidator: z.boolean().optional(),
		body: inputBoxUpdateBody,
	}),
	'boxes.deleteBox': z.strictObject({ boxKey: z.string() }),
	'boxes.listBoxFields': z.strictObject({ boxKey: z.string() }),
	'boxes.updateFields': z.strictObject({
		boxKey: z.string(),
		overrideValidator: z.boolean().optional(),
		body: z.array(inputBoxFieldBatchUpdateBody),
	}),
	'boxes.getBoxField': z.strictObject({
		boxKey: z.string(),
		fieldKey: z.string(),
	}),
	'boxes.updateField': z.strictObject({
		boxKey: z.string(),
		fieldKey: z.string(),
		overrideValidator: z.boolean().optional(),
		body: inputBoxFieldUpdateBody,
	}),
	'boxes.getBoxMarkdown': z.strictObject({
		boxKey: z.string(),
		maxTokens: z.int().nullable().optional(),
	}),
	'boxes.getRecentBoxes': z.strictObject({
		limit: z.int().min(1).max(20).optional(),
	}),
	'boxes.getTrendingBoxes': z.strictObject({
		limit: z.int().min(1).max(20).optional(),
	}),
	'boxes.getTimeline': z.strictObject({
		boxKey: z.string(),
		direction: z.enum(['Descending', 'Ascending']).optional(),
		filters: z.string().nullable().optional(),
		nextPage: z.string().nullable().optional(),
		limit: z.int().min(1).optional(),
	}),
	'boxes.listContactBoxes': z.strictObject({
		contactKey: z.string(),
		cursor: z.string().nullable().optional(),
	}),
	'boxes.listOrganizationBoxes': z.strictObject({
		organizationKey: z.string(),
		cursor: z.string().nullable().optional(),
	}),
	'boxes.listBoxes': z.strictObject({
		pipelineKey: z.string(),
		assignedToKey: z.string().nullable().optional(),
		sortBy: z.enum(['lastUpdatedTimestamp', 'creationTimestamp']).optional(),
		stageKey: z.string().nullable().optional(),
		limit: z.int().min(1).max(1000).optional(),
		page: z.int().min(0).optional(),
	}),
	'boxes.createBox': z.strictObject({
		pipelineKey: z.string(),
		overrideValidator: z.boolean().optional(),
		body: inputBoxCreateBody,
	}),
	'boxes.batchDeleteBoxes': z.strictObject({
		pipelineKey: z.string(),
		body: z.array(z.string()),
	}),
	'boxes.batchGetBoxes': z.strictObject({
		pipelineKey: z.string(),
		body: z.array(z.string()),
	}),
	'boxes.batchUpdateBoxes': z.strictObject({
		pipelineKey: z.string(),
		overrideValidator: z.boolean().optional(),
		body: z.array(inputBoxBatchUpdateBody),
	}),
	'pipelines.listPipelines': z.strictObject({
		sortBy: z.string().nullable().optional(),
		limit: z.int().min(1).optional(),
		page: z.int().min(0).optional(),
	}),
	'pipelines.createPipeline': z.strictObject({ body: inputPipelineCreate }),
	'pipelines.getPipeline': z.strictObject({ pipelineKey: z.string() }),
	'pipelines.updatePipeline': z.strictObject({
		pipelineKey: z.string(),
		body: inputPipelineUpdate,
	}),
	'pipelines.deletePipeline': z.strictObject({ pipelineKey: z.string() }),
	'fields.list': z.strictObject({ pipelineKey: z.string() }),
	'fields.get': z.strictObject({
		fieldKey: z.string(),
		pipelineKey: z.string(),
	}),
	'fields.update': z.strictObject({
		fieldKey: z.string(),
		pipelineKey: z.string(),
		addOnly: z.boolean().optional(),
		body: inputPipelineFieldUpdate,
	}),
	'fields.delete': z.strictObject({
		fieldKey: z.string(),
		pipelineKey: z.string(),
	}),
	'fields.create': z.strictObject({
		pipelineKey: z.string(),
		body: inputPipelineFieldCreate,
	}),
	'stages.list': z.strictObject({ pipelineKey: z.string() }),
	'stages.create': z.strictObject({
		pipelineKey: z.string(),
		body: inputPipelineStageCreate,
	}),
	'stages.get': z.strictObject({
		pipelineKey: z.string(),
		stageKey: z.string(),
	}),
	'stages.update': z.strictObject({
		pipelineKey: z.string(),
		stageKey: z.string(),
		body: inputPipelineStageUpdate,
	}),
	'stages.delete': z.strictObject({
		pipelineKey: z.string(),
		stageKey: z.string(),
	}),
	'tasks.getTasksForBox': z.strictObject({
		boxKey: z.string(),
		limit: z.int().min(1).max(1000).optional(),
		page: z.int().min(0).optional(),
	}),
	'tasks.createTask': z.strictObject({
		boxKey: z.string(),
		body: inputTaskCreateBody,
	}),
	'tasks.getAssignedTasks': z.strictObject({
		direction: z.string().nullable().optional(),
		includeCompleted: z.boolean().optional(),
		limit: z.int().optional(),
		pipelineKey: z.string().nullable().optional(),
		sortOrder: z.string().nullable().optional(),
		userKeys: z.array(z.string()).nullable().optional(),
	}),
	'tasks.getTask': z.strictObject({ taskKey: z.string() }),
	'tasks.updateTask': z.strictObject({
		taskKey: z.string(),
		body: inputTaskUpdateBody,
	}),
	'tasks.deleteTask': z.strictObject({ taskKey: z.string() }),
	'search.query': z.strictObject({
		name: z.string().nullable().optional(),
		page: z.int().optional(),
		pipelineKey: z.array(z.string()).nullable().optional(),
		query: z.string().nullable().optional(),
		stageKey: z.array(z.string()).nullable().optional(),
		teamKey: z.array(z.string()).nullable().optional(),
	}),
	'users.getCurrentUser': z.strictObject({}),
	'users.getUser': z.strictObject({ userKey: z.string() }),
	'users.updateUser': z.strictObject({
		userKey: z.string(),
		body: inputUserUpdateBody,
	}),
	'users.getUsersOnTeam': z.strictObject({ teamKey: z.string() }),
	'users.getUserSettings': z.strictObject({}),
	'users.updateUserSettings': z.strictObject({ body: inputUserSettingsV2Body }),
	'comments.getComments': z.strictObject({ boxKey: z.string() }),
	'comments.createComment': z.strictObject({
		boxKey: z.string(),
		body: inputCommentCreateBody,
	}),
	'comments.getComment': z.strictObject({ commentKey: z.string() }),
	'comments.updateComment': z.strictObject({
		commentKey: z.string(),
		body: inputCommentUpdateBody,
	}),
	'comments.deleteComment': z.strictObject({ commentKey: z.string() }),
	'comments.reactToComment': z.strictObject({
		commentKey: z.string(),
		body: inputCommentReactionBody,
	}),
	'comments.unreactToComment': z.strictObject({
		commentKey: z.string(),
		body: inputCommentReactionBody,
	}),
	'meetings.getMeetings': z.strictObject({
		boxKey: z.string(),
		limit: z.int().min(1).optional(),
		page: z.int().min(0).optional(),
	}),
	'meetings.createMeeting': z.strictObject({
		boxKey: z.string(),
		body: inputMeetingCreateBody,
	}),
	'meetings.getMeeting': z.strictObject({ meetingKey: z.string() }),
	'meetings.updateMeeting': z.strictObject({
		meetingKey: z.string(),
		body: inputMeetingUpdateBody,
	}),
	'meetings.deleteMeeting': z.strictObject({ meetingKey: z.string() }),
	'contacts.getContacts': z.strictObject({ body: z.array(z.string()) }),
	'contacts.getContact': z.strictObject({ contactKey: z.string() }),
	'contacts.updateContact': z.strictObject({
		contactKey: z.string(),
		body: inputContactUpdate,
	}),
	'contacts.deleteContact': z.strictObject({ contactKey: z.string() }),
	'contacts.listContacts': z.strictObject({
		teamKey: z.string(),
		after: z.int().optional(),
		cursor: z.string().optional(),
		limit: z.int().min(1).max(1000).optional(),
	}),
	'contacts.createContact': z.strictObject({
		teamKey: z.string(),
		getIfExisting: z.boolean().nullable().optional(),
		body: inputContactCreate,
	}),
	'contacts.listContactFields': z.strictObject({ teamKey: z.string() }),
	'contacts.createContactField': z.strictObject({
		teamKey: z.string(),
		body: inputDirectoryFieldBody,
	}),
	'contacts.getContactField': z.strictObject({
		fieldKey: z.string(),
		teamKey: z.string(),
	}),
	'contacts.updateContactField': z.strictObject({
		fieldKey: z.string(),
		teamKey: z.string(),
		body: inputDirectoryFieldBody,
	}),
	'contacts.deleteContactField': z.strictObject({
		fieldKey: z.string(),
		teamKey: z.string(),
	}),
	'contacts.updateContactFieldValue': z.strictObject({
		contactKey: z.string(),
		fieldKey: z.string(),
		teamKey: z.string(),
		body: inputDirectoryFieldValueUpdateBody,
	}),
	'organizations.getOrganizations': z.strictObject({
		body: z.array(z.string()),
	}),
	'organizations.getOrganization': z.strictObject({
		organizationKey: z.string(),
	}),
	'organizations.updateOrganization': z.strictObject({
		organizationKey: z.string(),
		body: inputOrganizationUpdateBody,
	}),
	'organizations.deleteOrganization': z.strictObject({
		organizationKey: z.string(),
	}),
	'organizations.listOrganizations': z.strictObject({
		teamKey: z.string(),
		cursor: z.string().optional(),
		limit: z.int().min(1).max(1000).optional(),
	}),
	'organizations.createOrganization': z.strictObject({
		teamKey: z.string(),
		getIfExisting: z.boolean().optional(),
		body: inputOrganizationCreateBody,
	}),
	'organizations.listOrganizationFields': z.strictObject({
		teamKey: z.string(),
	}),
	'organizations.createOrganizationField': z.strictObject({
		teamKey: z.string(),
		body: inputDirectoryFieldBody,
	}),
	'organizations.getOrganizationField': z.strictObject({
		fieldKey: z.string(),
		teamKey: z.string(),
	}),
	'organizations.updateOrganizationField': z.strictObject({
		fieldKey: z.string(),
		teamKey: z.string(),
		body: inputDirectoryFieldBody,
	}),
	'organizations.deleteOrganizationField': z.strictObject({
		fieldKey: z.string(),
		teamKey: z.string(),
	}),
	'organizations.updateOrganizationFieldValue': z.strictObject({
		fieldKey: z.string(),
		organizationKey: z.string(),
		teamKey: z.string(),
		body: inputDirectoryFieldValueUpdateBody,
	}),
	'snippets.listPipelineSnippets': z.strictObject({
		pipelineKey: z.string(),
		includeTemplate: z.boolean().optional(),
		limit: z.int().min(1).optional(),
		page: z.int().min(0).optional(),
	}),
	'snippets.listSnippets': z.strictObject({
		includeTemplate: z.boolean().optional(),
		query: z.string().nullable().optional(),
		limit: z.int().min(1).optional(),
		page: z.int().min(0).optional(),
	}),
	'snippets.createSnippet': z.strictObject({ body: inputSnippetCreateBody }),
	'snippets.getSnippet': z.strictObject({ snippetKey: z.string() }),
	'snippets.updateSnippet': z.strictObject({
		snippetKey: z.string(),
		body: inputSnippetUpdateBody,
	}),
	'snippets.deleteSnippet': z.strictObject({ snippetKey: z.string() }),
	'webhooks.getWebHooksForPipeline': z.strictObject({
		pipelineKey: z.string(),
		limit: z.int().min(1).optional(),
		page: z.int().min(0).optional(),
	}),
	'webhooks.createWebHookForPipeline': z.strictObject({
		pipelineKey: z.string(),
		body: inputWebHookCreateBody,
	}),
	'webhooks.getWebHooksForTeam': z.strictObject({
		teamKey: z.string(),
		limit: z.int().min(1).optional(),
		page: z.int().min(0).optional(),
	}),
	'webhooks.createWebHookForTeam': z.strictObject({
		teamKey: z.string(),
		body: inputWebHookCreateBody,
	}),
	'webhooks.createWebHook': z.strictObject({ body: inputWebHookCreateBody }),
	'webhooks.getWebHook': z.strictObject({ webHookKey: z.string() }),
	'webhooks.updateWebHook': z.strictObject({
		webHookKey: z.string(),
		body: inputWebHookUpdateBody,
	}),
	'webhooks.deleteWebHook': z.strictObject({ webHookKey: z.string() }),
	'teams.createTeam': z.strictObject({ body: inputTeamCreateBody }),
	'teams.getTeam': z.strictObject({ teamKey: z.string() }),
	'teams.updateTeam': z.strictObject({
		teamKey: z.string(),
		body: inputTeamUpdateBody,
	}),
	'teams.getCurrentUserTeams': z.strictObject({
		limit: z.int().min(1).optional(),
		page: z.int().min(0).optional(),
	}),
};
export const streakEndpointOutputSchemas = {
	'boxes.getBox': outputBox,
	'boxes.updateBox': outputBox,
	'boxes.deleteBox': outputOperationResponse,
	'boxes.listBoxFields': z.array(outputBoxField),
	'boxes.updateFields': z.array(outputBoxField),
	'boxes.getBoxField': outputBoxField,
	'boxes.updateField': outputBoxField,
	'boxes.getBoxMarkdown': z.string(),
	'boxes.getRecentBoxes': outputBoxListResponse,
	'boxes.getTrendingBoxes': outputTrendingBoxListResponse,
	'boxes.getTimeline': outputBoxTimeline,
	'boxes.listContactBoxes': outputBoxListResponseWithPaging,
	'boxes.listOrganizationBoxes': outputBoxListResponseWithPaging,
	'boxes.listBoxes': outputBoxListResponseWithPaging,
	'boxes.createBox': outputBox,
	'boxes.batchDeleteBoxes': outputOperationResponse,
	'boxes.batchGetBoxes': outputBoxListResponse,
	'boxes.batchUpdateBoxes': outputBoxListResponse,
	'pipelines.listPipelines': outputPipelineListResponseWithPaging,
	'pipelines.createPipeline': outputPipeline,
	'pipelines.getPipeline': outputPipeline,
	'pipelines.updatePipeline': outputPipeline,
	'pipelines.deletePipeline': outputOperationResponse,
	'fields.list': z.array(outputPipelineField),
	'fields.get': outputPipelineField,
	'fields.update': outputPipelineField,
	'fields.delete': outputOperationResponse,
	'fields.create': outputPipelineField,
	'stages.list': z.record(z.string(), outputPipelineStage),
	'stages.create': outputPipelineStage,
	'stages.get': outputPipelineStage,
	'stages.update': outputPipelineStage,
	'stages.delete': outputOperationResponse,
	'tasks.getTasksForBox': outputTaskListResponseWithPaging,
	'tasks.createTask': outputTask,
	'tasks.getAssignedTasks': outputTaskListResponseWithPaging,
	'tasks.getTask': outputTask,
	'tasks.updateTask': outputTask,
	'tasks.deleteTask': outputOperationResponse,
	'search.query': outputSearchResponse,
	'users.getCurrentUser': outputUser,
	'users.getUser': outputUser,
	'users.updateUser': outputUser,
	'users.getUsersOnTeam': outputUserListResponseWithPaging,
	'users.getUserSettings': outputUserSettings,
	'users.updateUserSettings': outputUserSettings,
	'comments.getComments': outputCommentListResponseWithPaging,
	'comments.createComment': outputComment,
	'comments.getComment': outputComment,
	'comments.updateComment': outputComment,
	'comments.deleteComment': outputOperationResponse,
	'comments.reactToComment': outputComment,
	'comments.unreactToComment': outputComment,
	'meetings.getMeetings': outputMeetingListResponseWithPaging,
	'meetings.createMeeting': outputMeeting,
	'meetings.getMeeting': outputMeeting,
	'meetings.updateMeeting': outputMeeting,
	'meetings.deleteMeeting': outputOperationResponse,
	'contacts.getContacts': z.record(z.string(), outputContact),
	'contacts.getContact': outputContact,
	'contacts.updateContact': outputContact,
	'contacts.deleteContact': outputOperationResponse,
	'contacts.listContacts': outputContactPage,
	'contacts.createContact': outputContact,
	'contacts.listContactFields': z.record(z.string(), outputTeamField),
	'contacts.createContactField': outputTeamField,
	'contacts.getContactField': outputTeamField,
	'contacts.updateContactField': outputTeamField,
	'contacts.deleteContactField': outputOperationResponse,
	'contacts.updateContactFieldValue': outputOperationResponse,
	'organizations.getOrganizations': z.record(z.string(), outputOrganization),
	'organizations.getOrganization': outputOrganization,
	'organizations.updateOrganization': outputOrganization,
	'organizations.deleteOrganization': outputOperationResponse,
	'organizations.listOrganizations': outputOrganizationPage,
	'organizations.createOrganization': outputOrganization,
	'organizations.listOrganizationFields': z.record(z.string(), outputTeamField),
	'organizations.createOrganizationField': outputTeamField,
	'organizations.getOrganizationField': outputTeamField,
	'organizations.updateOrganizationField': outputTeamField,
	'organizations.deleteOrganizationField': outputOperationResponse,
	'organizations.updateOrganizationFieldValue': outputOperationResponse,
	'snippets.listPipelineSnippets': outputSnippetListResponseWithPaging,
	'snippets.listSnippets': outputSnippetListResponseWithPaging,
	'snippets.createSnippet': outputSnippet,
	'snippets.getSnippet': outputSnippet,
	'snippets.updateSnippet': outputSnippet,
	'snippets.deleteSnippet': outputOperationResponse,
	'webhooks.getWebHooksForPipeline': outputWebHookListResponse,
	'webhooks.createWebHookForPipeline': outputWebHook,
	'webhooks.getWebHooksForTeam': outputWebHookListResponse,
	'webhooks.createWebHookForTeam': outputWebHook,
	'webhooks.createWebHook': outputWebHook,
	'webhooks.getWebHook': outputWebHook,
	'webhooks.updateWebHook': outputWebHook,
	'webhooks.deleteWebHook': outputOperationResponse,
	'teams.createTeam': outputTeam,
	'teams.getTeam': outputTeam,
	'teams.updateTeam': outputTeam,
	'teams.getCurrentUserTeams': outputTeamListResponseWithPaging,
};
