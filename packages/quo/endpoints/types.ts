// Typed contracts for Quo. Manage business phone conversations, messages, contacts, tasks, calls, phone numbers and signed webhook deliveries.
import { z } from 'zod';

const callsListCallsParticipantOption2 = z.strictObject({
	in: z.array(z.string()),
});
const callsListCallsStatusOption2 = z.strictObject({
	in: z.array(
		z.enum([
			'queued',
			'initiated',
			'ringing',
			'in-progress',
			'completed',
			'busy',
			'failed',
			'no-answer',
			'canceled',
			'missed',
			'answered',
			'forwarded',
			'abandoned',
		]),
	),
});
const callsListCallsCreatedAt = z.strictObject({
	gte: z.string().optional(),
	lte: z.string().optional(),
});
const callsListCallsResultDataItemParticipantsItem = z.object({
	phoneNumber: z.string(),
	actorId: z.string().nullable(),
});
const callsListCallsResultDataItemSummaryJobsOption1ItemResultDataItem =
	z.object({
		name: z.string(),
		value: z.union([z.string(), z.number(), z.boolean()]),
	});
const callsListCallsResultDataItemSummaryJobsOption1ItemResult = z.object({
	data: z.array(
		callsListCallsResultDataItemSummaryJobsOption1ItemResultDataItem,
	),
});
const callsListCallsResultDataItemSummaryJobsOption1Item = z.object({
	icon: z.string(),
	name: z.string(),
	result: callsListCallsResultDataItemSummaryJobsOption1ItemResult,
});
const callsListCallsResultDataItemSummary = z.object({
	status: z.enum(['absent', 'in-progress', 'completed', 'failed']),
	type: z.enum(['human', 'agent']).nullable(),
	summary: z.array(z.string()).nullable(),
	nextSteps: z.array(z.string()).nullable(),
	jobs: z.array(callsListCallsResultDataItemSummaryJobsOption1Item).nullable(),
	title: z.string().nullable(),
});
const callsListCallsResultDataItemVoicemail = z.object({
	id: z.string(),
	status: z.enum(['completed', 'in-progress']),
	duration: z.int().nullable(),
	recordingUrl: z.string().nullable(),
	transcript: z.string().nullable(),
});
const callsListCallsResultDataItem = z.object({
	id: z.string(),
	phoneNumberId: z.string().nullable(),
	actorId: z.string(),
	direction: z.enum(['incoming', 'outgoing']),
	status: z.enum([
		'queued',
		'initiated',
		'ringing',
		'in-progress',
		'completed',
		'busy',
		'failed',
		'no-answer',
		'canceled',
		'missed',
		'answered',
		'forwarded',
		'abandoned',
	]),
	participants: z.array(callsListCallsResultDataItemParticipantsItem),
	answeredAt: z.string().nullable(),
	answeredBy: z.string().nullable(),
	initiatedBy: z.string().nullable(),
	completedAt: z.string().nullable(),
	createdAt: z.string(),
	updatedAt: z.string().nullable(),
	callRoute: z.string().nullable(),
	duration: z.int(),
	forwardedFrom: z.string().nullable(),
	forwardedTo: z.string().nullable(),
	aiHandled: z.string().nullable(),
	summary: callsListCallsResultDataItemSummary.optional(),
	voicemail: callsListCallsResultDataItemVoicemail.optional(),
});
const callsListCallsResult = z.object({
	data: z.array(callsListCallsResultDataItem),
	nextCursor: z.string().nullable(),
});
const callsGetCallResult = z.object({ data: callsListCallsResultDataItem });
const callsGetCallRecordingsResultDataItem = z.object({
	id: z.string(),
	status: z.enum([
		'absent',
		'completed',
		'deleted',
		'failed',
		'in-progress',
		'paused',
		'processing',
		'stopped',
		'stopping',
	]),
	startTime: z.string(),
	duration: z.int().nullable(),
	url: z.string().nullable(),
	type: z.string().nullable(),
});
const callsGetCallRecordingsResult = z.object({
	data: z.array(callsGetCallRecordingsResultDataItem),
	nextCursor: z.string().nullable(),
});
const callsGetCallTagsResultDataItem = z.object({
	id: z.string(),
	name: z.string(),
	emoji: z.string().nullable(),
	color: z.string().nullable(),
	description: z.string().nullable(),
	source: z.enum(['ai', 'manual']),
	phoneNumberId: z.string(),
	appliedBy: z.string().nullable(),
	appliedAt: z.string(),
	archivedAt: z.string().nullable(),
	createdAt: z.string(),
	updatedAt: z.string(),
});
const callsGetCallTagsResult = z.object({
	data: z.array(callsGetCallTagsResultDataItem),
	nextCursor: z.string().nullable(),
});
const callsGetCallTranscriptsResultDataItemDialogueItem = z.object({
	content: z.string(),
	start: z.number(),
	end: z.number(),
	identifier: z.string().nullable(),
	actorId: z.string().nullable(),
});
const callsGetCallTranscriptsResultDataItem = z.object({
	recordingId: z.string(),
	status: z.enum(['absent', 'in-progress', 'completed', 'failed']),
	startTime: z.string(),
	createdAt: z.string(),
	duration: z.number(),
	dialogue: z.array(callsGetCallTranscriptsResultDataItemDialogueItem),
});
const callsGetCallTranscriptsResult = z.object({
	data: z.array(callsGetCallTranscriptsResultDataItem),
	nextCursor: z.string().nullable(),
});
const contactsListContactsExternalIdOption1Option2 = z.strictObject({
	in: z.array(z.string()).max(50),
});
const contactsListContactsResultDataItem = z.object({
	id: z.string(),
	externalId: z.string().nullable().optional(),
	source: z.string().nullable().optional(),
	sourceUrl: z.string().nullable().optional(),
	firstName: z.string().nullable().optional(),
	lastName: z.string().nullable().optional(),
	company: z.string().nullable().optional(),
	role: z.string().nullable().optional(),
	createdAt: z.string(),
	updatedAt: z.string(),
	actorId: z.string(),
});
const contactsListContactsResult = z.object({
	data: z.array(contactsListContactsResultDataItem),
	nextCursor: z.string().nullable(),
});
const contactsCreateContactBody = z.strictObject({
	firstName: z.string(),
	lastName: z.string().nullable().optional(),
	company: z.string().nullable().optional(),
	role: z.string().nullable().optional(),
	externalId: z.string().nullable().optional(),
	source: z.string().nullable().optional(),
	sourceUrl: z.string().min(1).max(200).nullable().optional(),
	actorId: z.string().nullable().optional(),
});
const contactsCreateContactResult = z.object({
	data: contactsListContactsResultDataItem,
});
const contactsSearchContactsEmailOption1Option2 = z.strictObject({
	in: z.array(z.string().email()).max(50),
});
const contactsSearchContactsCompanyOption1Option2 = z.strictObject({
	in: z.array(z.string().min(1)).max(50),
});
const contactsSearchContactsResultDataItemPropertiesItem = z.object({
	type: z.string(),
	value: z.string(),
});
const contactsSearchContactsResultDataItem = z.object({
	id: z.string(),
	externalId: z.string().nullable().optional(),
	source: z.string().nullable().optional(),
	sourceUrl: z.string().nullable().optional(),
	firstName: z.string().nullable().optional(),
	lastName: z.string().nullable().optional(),
	company: z.string().nullable().optional(),
	role: z.string().nullable().optional(),
	createdAt: z.string(),
	updatedAt: z.string(),
	actorId: z.string(),
	properties: z
		.array(contactsSearchContactsResultDataItemPropertiesItem)
		.optional(),
});
const contactsSearchContactsResult = z.object({
	data: z.array(contactsSearchContactsResultDataItem),
	nextCursor: z.string().nullable(),
});
const contactsUpdateContactBody = z.strictObject({
	firstName: z.string().nullable().optional(),
	lastName: z.string().nullable().optional(),
	company: z.string().nullable().optional(),
	role: z.string().nullable().optional(),
	externalId: z.string().nullable().optional(),
	source: z.string().nullable().optional(),
	sourceUrl: z.string().nullable().optional(),
});
const contactsListContactNotesResultDataItemMediaItem = z.object({
	url: z.string(),
	type: z.string().nullable().optional(),
	name: z.string().nullable().optional(),
});
const contactsListContactNotesResultDataItem = z.object({
	id: z.string(),
	text: z.string(),
	media: z.array(contactsListContactNotesResultDataItemMediaItem),
	createdAt: z.string(),
	updatedAt: z.string(),
	actorId: z.string(),
});
const contactsListContactNotesResult = z.object({
	data: z.array(contactsListContactNotesResultDataItem),
	nextCursor: z.string().nullable(),
});
const contactsCreateContactNoteBody = z.strictObject({
	text: z.string().min(1).max(2000),
});
const contactsCreateContactNoteResult = z.object({
	data: contactsListContactNotesResultDataItem,
});
const contactsListContactPropertiesResultDataItem = z.object({
	id: z.string(),
	type: z.string(),
	name: z.string().nullable().optional(),
	value: z
		.union([
			z.string(),
			z.boolean(),
			z.number(),
			z.array(z.string()),
			z.array(z.array(z.string())),
			z.record(z.string(), z.json()),
			z.array(z.json()),
		])
		.nullable()
		.optional(),
	createdAt: z.string(),
	updatedAt: z.string(),
});
const contactsListContactPropertiesResult = z.object({
	data: z.array(contactsListContactPropertiesResultDataItem),
	nextCursor: z.string().nullable(),
});
const contactsCreateContactPropertyBody = z.strictObject({
	type: z.string(),
	name: z.string().nullable().optional(),
	value: z.union([
		z.string(),
		z.boolean(),
		z.number(),
		z.array(z.string()),
		z.array(z.array(z.string())),
		z.record(z.string(), z.json()),
	]),
});
const contactsCreateContactPropertyResult = z.object({
	data: contactsListContactPropertiesResultDataItem,
});
const contactsUpdateContactPropertyBody = z.strictObject({
	name: z.string().nullable().optional(),
	value: z
		.union([
			z.string(),
			z.boolean(),
			z.number(),
			z.array(z.string()),
			z.array(z.array(z.string())),
			z.record(z.string(), z.json()),
		])
		.nullable()
		.optional(),
});
const contactsListContactSharesResultDataItem = z.object({
	contactId: z.string(),
	sharedWith: z.string(),
	createdAt: z.string(),
});
const contactsListContactSharesResult = z.object({
	data: z.array(contactsListContactSharesResultDataItem),
	nextCursor: z.string().nullable(),
});
const contactsUpdateContactSharesBody = z.strictObject({
	add: z.array(z.string()).max(100).optional(),
	remove: z.array(z.string()).max(100).optional(),
});
const contactsUpdateContactSharesResultData = z.object({
	contactId: z.string(),
	added: z.array(z.string()),
	removed: z.array(z.string()),
});
const contactsUpdateContactSharesResult = z.object({
	data: contactsUpdateContactSharesResultData,
});
const conversationsListConversationsPhoneNumberIdOption2 = z.strictObject({
	in: z.array(z.string()).max(100),
});
const conversationsListConversationsResultDataItem = z.object({
	createdAt: z.string().nullable(),
	deletedAt: z.string().nullable(),
	id: z.string(),
	lastActivityAt: z.string().nullable(),
	lastActivityId: z.string().nullable(),
	mutedUntil: z.string().nullable(),
	name: z.string().nullable(),
	participants: z.array(z.string()),
	phoneNumberId: z.string(),
	snoozedUntil: z.string().nullable(),
	updatedAt: z.string().nullable(),
});
const conversationsListConversationsResult = z.object({
	data: z.array(conversationsListConversationsResultDataItem),
	nextCursor: z.string().nullable(),
});
const conversationsMarkConversationAsReadResult = z.object({
	data: conversationsListConversationsResultDataItem,
});
const dealsListResultDataItemValueOption1 = z.object({
	amount: z.int(),
	currency: z.string(),
});
const dealsListResultDataItemStatus = z.object({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	color: z.string(),
	emoji: z.string().nullable().optional(),
	stage: z.union([
		z.literal('requests'),
		z.literal('active'),
		z.literal('won'),
		z.literal('lost'),
	]),
	position: z.int(),
});
const dealsListResultDataItem = z.object({
	id: z.string(),
	pipelineId: z.string(),
	title: z.string().nullable().optional(),
	statusId: z.string(),
	stage: z.union([
		z.literal('requests'),
		z.literal('active'),
		z.literal('won'),
		z.literal('lost'),
	]),
	value: dealsListResultDataItemValueOption1.nullable().optional(),
	contactIds: z.array(z.string()),
	ownerIds: z.array(z.string()),
	archivedAt: z.string().nullable().optional(),
	createdAt: z.string(),
	status: dealsListResultDataItemStatus.optional(),
});
const dealsListResult = z.object({
	data: z.array(dealsListResultDataItem),
	nextCursor: z.string().nullable(),
});
const dealsCreateBodyValueOption1 = z.strictObject({
	amount: z.int(),
	currency: z.string(),
});
const dealsCreateBody = z.strictObject({
	pipelineId: z.string(),
	statusId: z.string(),
	title: z.string().max(240).nullable().optional(),
	value: dealsCreateBodyValueOption1.nullable().optional(),
	contactIds: z.array(z.string()),
});
const dealsCreateResult = z.object({ data: dealsListResultDataItem });
const dealsUpdateBody = z.strictObject({
	title: z.string().max(240).nullable().optional(),
	value: dealsCreateBodyValueOption1.nullable().optional(),
	statusId: z.string().optional(),
	contactIds: z.array(z.string()).optional(),
	ownerIds: z.array(z.string()).optional(),
});
const messagesListMessagesToOption1Option2 = z.strictObject({
	all: z.string(),
});
const messagesListMessagesCreatedAtOption1 = z.strictObject({
	gt: z.string().nullable().optional(),
	lt: z.string().nullable().optional(),
});
const messagesListMessagesResultDataItemMediaItem = z.object({
	url: z.string(),
	type: z.string().nullable().optional(),
});
const messagesListMessagesResultDataItem = z.object({
	id: z.string(),
	to: z.array(z.string()),
	from: z.string(),
	text: z.string(),
	phoneNumberId: z.string().nullable().optional(),
	conversationId: z.string(),
	direction: z.enum(['incoming', 'outgoing']),
	userId: z.string().nullable().optional(),
	status: z.enum([
		'queued',
		'sent',
		'delivered',
		'undelivered',
		'received',
		'failed',
	]),
	createdAt: z.string(),
	updatedAt: z.string(),
	media: z.array(messagesListMessagesResultDataItemMediaItem),
});
const messagesListMessagesResult = z.object({
	data: z.array(messagesListMessagesResultDataItem),
	nextCursor: z.string().nullable(),
});
const messagesSendMessageBody = z.strictObject({
	content: z.string().min(1).max(1600),
	from: z.string(),
	to: z.array(z.string()).min(1).max(10),
	senderUserId: z.string().nullable().optional(),
	inboxStatus: z.literal('done').nullable().optional(),
});
const messagesSendMessageResult = z.object({
	data: messagesListMessagesResultDataItem,
});
const organizationGetOrganizationResultData = z.object({
	id: z.string(),
	name: z.string().nullable(),
	subscriptionStatus: z.enum(['active', 'expired']),
	createdAt: z.string(),
	updatedAt: z.string(),
});
const organizationGetOrganizationResult = z.object({
	data: organizationGetOrganizationResultData,
});
const phoneNumbersListPhoneNumbersResultDataItemRestrictionsCalling = z.object({
	CA: z.enum(['restricted', 'unrestricted']),
	Intl: z.enum(['restricted', 'unrestricted']),
	US: z.enum(['restricted', 'unrestricted']),
});
const phoneNumbersListPhoneNumbersResultDataItemRestrictions = z.object({
	calling: phoneNumbersListPhoneNumbersResultDataItemRestrictionsCalling,
	messaging: phoneNumbersListPhoneNumbersResultDataItemRestrictionsCalling,
});
const phoneNumbersListPhoneNumbersResultDataItem = z.object({
	id: z.string(),
	groupId: z.string(),
	name: z.string(),
	phoneNumber: z.string(),
	formattedNumber: z.string().nullable(),
	forward: z.string().nullable(),
	portRequestId: z.string().nullable(),
	portingStatus: z.string().nullable(),
	symbol: z.string().nullable(),
	createdAt: z.string(),
	updatedAt: z.string(),
	restrictions:
		phoneNumbersListPhoneNumbersResultDataItemRestrictions.optional(),
});
const phoneNumbersListPhoneNumbersResult = z.object({
	data: z.array(phoneNumbersListPhoneNumbersResultDataItem),
	nextCursor: z.string().nullable(),
});
const phoneNumbersGetPhoneNumberResultDataBusinessHoursScheduleOption1MondayOption =
	z.object({ start: z.string(), end: z.string() });
const phoneNumbersGetPhoneNumberResultDataBusinessHoursScheduleOption1 =
	z.object({
		monday:
			phoneNumbersGetPhoneNumberResultDataBusinessHoursScheduleOption1MondayOption.nullable(),
		tuesday:
			phoneNumbersGetPhoneNumberResultDataBusinessHoursScheduleOption1MondayOption.nullable(),
		wednesday:
			phoneNumbersGetPhoneNumberResultDataBusinessHoursScheduleOption1MondayOption.nullable(),
		thursday:
			phoneNumbersGetPhoneNumberResultDataBusinessHoursScheduleOption1MondayOption.nullable(),
		friday:
			phoneNumbersGetPhoneNumberResultDataBusinessHoursScheduleOption1MondayOption.nullable(),
		saturday:
			phoneNumbersGetPhoneNumberResultDataBusinessHoursScheduleOption1MondayOption.nullable(),
		sunday:
			phoneNumbersGetPhoneNumberResultDataBusinessHoursScheduleOption1MondayOption.nullable(),
	});
const phoneNumbersGetPhoneNumberResultDataBusinessHours = z.object({
	enabled: z.boolean(),
	timezone: z.string(),
	schedule:
		phoneNumbersGetPhoneNumberResultDataBusinessHoursScheduleOption1.nullable(),
});
const phoneNumbersGetPhoneNumberResultData = z.object({
	id: z.string(),
	groupId: z.string(),
	name: z.string(),
	phoneNumber: z.string(),
	formattedNumber: z.string().nullable(),
	forward: z.string().nullable(),
	portRequestId: z.string().nullable(),
	portingStatus: z.string().nullable(),
	symbol: z.string().nullable(),
	createdAt: z.string(),
	updatedAt: z.string(),
	restrictions:
		phoneNumbersListPhoneNumbersResultDataItemRestrictions.optional(),
	businessHours: phoneNumbersGetPhoneNumberResultDataBusinessHours.optional(),
});
const phoneNumbersGetPhoneNumberResult = z.object({
	data: phoneNumbersGetPhoneNumberResultData,
});
const phoneNumbersUpdatePhoneNumberBodyBusinessHoursScheduleOption1MondayOption1 =
	z.strictObject({ start: z.string(), end: z.string() });
const phoneNumbersUpdatePhoneNumberBodyBusinessHoursScheduleOption1 =
	z.strictObject({
		monday:
			phoneNumbersUpdatePhoneNumberBodyBusinessHoursScheduleOption1MondayOption1
				.nullable()
				.optional(),
		tuesday:
			phoneNumbersUpdatePhoneNumberBodyBusinessHoursScheduleOption1MondayOption1
				.nullable()
				.optional(),
		wednesday:
			phoneNumbersUpdatePhoneNumberBodyBusinessHoursScheduleOption1MondayOption1
				.nullable()
				.optional(),
		thursday:
			phoneNumbersUpdatePhoneNumberBodyBusinessHoursScheduleOption1MondayOption1
				.nullable()
				.optional(),
		friday:
			phoneNumbersUpdatePhoneNumberBodyBusinessHoursScheduleOption1MondayOption1
				.nullable()
				.optional(),
		saturday:
			phoneNumbersUpdatePhoneNumberBodyBusinessHoursScheduleOption1MondayOption1
				.nullable()
				.optional(),
		sunday:
			phoneNumbersUpdatePhoneNumberBodyBusinessHoursScheduleOption1MondayOption1
				.nullable()
				.optional(),
	});
const phoneNumbersUpdatePhoneNumberBodyBusinessHours = z.strictObject({
	enabled: z.boolean().optional(),
	timezone: z.string().optional(),
	schedule: phoneNumbersUpdatePhoneNumberBodyBusinessHoursScheduleOption1
		.nullable()
		.optional(),
});
const phoneNumbersUpdatePhoneNumberBody = z.strictObject({
	name: z.string().min(1).max(500).optional(),
	businessHours: phoneNumbersUpdatePhoneNumberBodyBusinessHours.optional(),
});
const phoneNumbersGetAvailablePhoneNumbersBaseResultData = z.object({
	phoneNumbers: z.array(z.string()),
});
const phoneNumbersGetAvailablePhoneNumbersBaseResult = z.object({
	data: phoneNumbersGetAvailablePhoneNumbersBaseResultData,
});
const phoneNumbersGetPhoneNumberSettingsResultDataCallDisclosure = z.object({
	inbound: z.enum(['voice', 'audioTone', 'disabled']),
	outbound: z.enum(['voice', 'audioTone', 'disabled']),
});
const phoneNumbersGetPhoneNumberSettingsResultData = z.object({
	phoneNumberId: z.string(),
	autoRecord: z.boolean(),
	callDisclosure: phoneNumbersGetPhoneNumberSettingsResultDataCallDisclosure,
});
const phoneNumbersGetPhoneNumberSettingsResult = z.object({
	data: phoneNumbersGetPhoneNumberSettingsResultData,
});
const phoneNumbersUpdatePhoneNumberSettingsBodyCallDisclosure = z.strictObject({
	inbound: z.enum(['voice', 'audioTone', 'disabled']).optional(),
	outbound: z.enum(['voice', 'audioTone', 'disabled']).optional(),
});
const phoneNumbersUpdatePhoneNumberSettingsBody = z.strictObject({
	autoRecord: z.boolean().optional(),
	callDisclosure:
		phoneNumbersUpdatePhoneNumberSettingsBodyCallDisclosure.optional(),
});
const phoneNumbersListPhoneNumberUsersResultDataItem = z.object({
	id: z.string(),
	email: z.string(),
	firstName: z.string().nullable(),
	lastName: z.string().nullable(),
	role: z.enum(['owner', 'admin', 'member']),
	groupId: z.string(),
});
const phoneNumbersListPhoneNumberUsersResult = z.object({
	data: z.array(phoneNumbersListPhoneNumberUsersResultDataItem),
	nextCursor: z.string().nullable(),
});
const salesPipelinesListResultDataItem = z.object({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	icon: z.string().nullable().optional(),
	currency: z.string(),
	archivedAt: z.string().nullable().optional(),
	createdAt: z.string(),
});
const salesPipelinesListResult = z.object({
	data: z.array(salesPipelinesListResultDataItem),
	nextCursor: z.string().nullable(),
});
const salesPipelinesGetResultData = z.object({
	id: z.string(),
	name: z.string(),
	description: z.string().nullable().optional(),
	icon: z.string().nullable().optional(),
	currency: z.string(),
	archivedAt: z.string().nullable().optional(),
	createdAt: z.string(),
	statuses: z.array(dealsListResultDataItemStatus).optional(),
});
const salesPipelinesGetResult = z.object({ data: salesPipelinesGetResultData });
const salesPipelinesListStatusesResult = z.object({
	data: z.array(dealsListResultDataItemStatus),
	nextCursor: z.string().nullable(),
});
const tasksListResultDataItem = z.object({
	taskId: z.string(),
	phoneNumberId: z.string().nullable().optional(),
	conversationId: z.string().nullable().optional(),
	activityId: z.string().nullable().optional(),
	phoneNumberGroupId: z.string().nullable().optional(),
	orgId: z.string(),
	title: z.string().nullable().optional(),
	description: z.string().nullable().optional(),
	dueDate: z.string().nullable().optional(),
	assignedTo: z.string().nullable().optional(),
	assignedBy: z.string().nullable().optional(),
	createdBy: z.string(),
	createdAt: z.string(),
	completedAt: z.string().nullable().optional(),
	status: z.union([
		z.literal('completed'),
		z.literal('open'),
		z.literal('deleted'),
	]),
	revision: z.int(),
});
const tasksListResult = z.object({
	data: z.array(tasksListResultDataItem),
	nextCursor: z.string().nullable(),
});
const tasksCreateBodyOption1 = z.strictObject({
	title: z.string(),
	description: z.string(),
	dueDate: z.string().optional(),
	assignedTo: z.string().optional(),
	conversationId: z.string(),
});
const tasksCreateBodyOption2 = z.strictObject({
	title: z.string(),
	description: z.string(),
	dueDate: z.string().optional(),
	assignedTo: z.string().optional(),
	phoneNumberId: z.string(),
});
const tasksCreateBodyOption3 = z.strictObject({
	title: z.string(),
	description: z.string(),
	dueDate: z.string().optional(),
	assignedTo: z.string().optional(),
	activityId: z.string(),
});
const tasksCreateBodyOption4 = z.strictObject({
	title: z.string(),
	description: z.string(),
	dueDate: z.string().optional(),
	assignedTo: z.string().optional(),
});
const tasksCreateResultData = z.object({
	taskId: z.string(),
	revision: z.int(),
});
const tasksCreateResult = z.object({ data: tasksCreateResultData });
const tasksGetResult = z.object({ data: tasksListResultDataItem });
const tasksUpdateBody = z.strictObject({
	title: z.string(),
	description: z.string(),
});
const tasksUpdateStatusBody = z.strictObject({
	status: z.union([
		z.literal('completed'),
		z.literal('open'),
		z.literal('deleted'),
	]),
});
const tasksLinkConversationBody = z.strictObject({
	conversationId: z.string(),
});
const tasksAssignUserBody = z.strictObject({ userId: z.string() });
const tasksUpdateDueDateBody = z.strictObject({ dueDate: z.string() });
const usersListUsersResultDataItem = z.object({
	id: z.string(),
	email: z.string(),
	firstName: z.string().nullable(),
	lastName: z.string().nullable(),
	pictureUrl: z.string().nullable(),
	role: z.enum(['owner', 'admin', 'member']),
	createdAt: z.string(),
	updatedAt: z.string(),
});
const usersListUsersResult = z.object({
	data: z.array(usersListUsersResultDataItem),
	nextCursor: z.string().nullable(),
});
const usersGetUserResult = z.object({ data: usersListUsersResultDataItem });
const webhooksListWebhooksResultDataItemOption1 = z.object({
	id: z.string(),
	orgId: z.string(),
	label: z.string().nullable(),
	status: z.enum(['enabled', 'disabled']),
	url: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	apiVersion: z.enum(['2026-03-30']).optional(),
	events: z.array(z.enum(['message.received', 'message.delivered'])).min(1),
	resourceIds: z.union([z.array(z.string()), z.array(z.literal('*'))]),
});
const webhooksListWebhooksResultDataItemOption2 = z.object({
	id: z.string(),
	orgId: z.string(),
	label: z.string().nullable(),
	status: z.enum(['enabled', 'disabled']),
	url: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	apiVersion: z.enum(['2026-03-30']).optional(),
	events: z
		.array(
			z.enum(['call.completed', 'call.ringing', 'call.recording.completed']),
		)
		.min(1),
	resourceIds: z.union([z.array(z.string()), z.array(z.literal('*'))]),
});
const webhooksListWebhooksResultDataItemOption3 = z.object({
	id: z.string(),
	orgId: z.string(),
	label: z.string().nullable(),
	status: z.enum(['enabled', 'disabled']),
	url: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	apiVersion: z.enum(['2026-03-30']).optional(),
	events: z.array(z.enum(['call.summary.completed'])).min(1),
	resourceIds: z.union([z.array(z.string()), z.array(z.literal('*'))]),
});
const webhooksListWebhooksResultDataItemOption4 = z.object({
	id: z.string(),
	orgId: z.string(),
	label: z.string().nullable(),
	status: z.enum(['enabled', 'disabled']),
	url: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	apiVersion: z.enum(['2026-03-30']).optional(),
	events: z.array(z.enum(['call.transcript.completed'])).min(1),
	resourceIds: z.union([z.array(z.string()), z.array(z.literal('*'))]),
});
const webhooksListWebhooksResultDataItemOption5 = z.object({
	id: z.string(),
	orgId: z.string(),
	label: z.string().nullable(),
	status: z.enum(['enabled', 'disabled']),
	url: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	apiVersion: z.enum(['2026-03-30']).optional(),
	events: z.array(z.enum(['contact.updated', 'contact.deleted'])).min(1),
	resourceIds: z.array(z.literal('*')).min(1),
});
const webhooksListWebhooksResultDataItemOption6EventsItem = z.enum([
	'message.received',
	'message.delivered',
	'message.failed',
	'message.undelivered',
	'call.ringing',
	'call.answered',
	'call.completed',
	'call.missed',
	'call.forwarded',
	'call.menu.selected',
	'call.recording.completed',
	'call.transcript.completed',
	'call.summary.completed',
	'call.voicemail.completed',
	'call.ended',
	'contact.created',
	'contact.updated',
	'contact.deleted',
	'contact.note.created',
	'contact.note.updated',
	'integration.created',
	'integration.updated',
	'integration.deleted',
	'task.assigned',
	'task.created',
	'task.completed',
	'task.updated',
	'task.deleted',
	'task.unassigned',
	'task.reopened',
	'task.duedate.removed',
	'task.duedate.updated',
	'task.overdue',
	'task.linked',
	'task.unlinked',
	'a2p.registration.updated',
]);
const webhooksListWebhooksResultDataItemOption6 = z.object({
	id: z.string(),
	orgId: z.string(),
	label: z.string().nullable(),
	status: z.enum(['enabled', 'disabled']),
	url: z.string(),
	createdAt: z.string(),
	updatedAt: z.string(),
	apiVersion: z.enum(['2026-03-30']).optional(),
	events: z.array(webhooksListWebhooksResultDataItemOption6EventsItem).min(1),
	resourceIds: z.union([z.array(z.string()), z.array(z.literal('*')).min(1)]),
});
const webhooksListWebhooksResultDataItem = z.union([
	webhooksListWebhooksResultDataItemOption1,
	webhooksListWebhooksResultDataItemOption2,
	webhooksListWebhooksResultDataItemOption3,
	webhooksListWebhooksResultDataItemOption4,
	webhooksListWebhooksResultDataItemOption5,
	webhooksListWebhooksResultDataItemOption6,
]);
const webhooksListWebhooksResult = z.object({
	data: z.array(webhooksListWebhooksResultDataItem),
});
const webhooksGetWebhookResult = z.object({
	data: webhooksListWebhooksResultDataItem,
});
const webhooksUpdateWebhookBody = z.strictObject({
	url: z
		.string()
		.refine((value) => z.url({ protocol: /^https$/ }).safeParse(value).success)
		.optional(),
	events: z
		.array(webhooksListWebhooksResultDataItemOption6EventsItem)
		.min(1)
		.optional(),
	resourceIds: z
		.union([
			z.array(z.string()),
			z.array(z.string()).min(1),
			z.array(z.literal('*')).min(1).max(1),
		])
		.nullable()
		.optional(),
	status: z.enum(['enabled', 'disabled']).optional(),
	label: z.string().nullable().optional(),
});
const webhooksListWebhookDeliveriesEventTypeOption2 = z.strictObject({
	in: z.array(webhooksListWebhooksResultDataItemOption6EventsItem),
});
const webhooksListWebhookDeliveriesCreatedAt = z.strictObject({
	gt: z.string().optional(),
	lt: z.string().optional(),
});
const webhooksListWebhookDeliveriesResultDataItem = z.object({
	id: z.string(),
	eventId: z.string().nullable(),
	resourceId: z.string().nullable(),
	eventType: z.string(),
	status: z.enum(['success', 'pending', 'sending', 'failed']),
	nextAttemptAt: z.string().nullable(),
	createdAt: z.string(),
});
const webhooksListWebhookDeliveriesResult = z.object({
	data: z.array(webhooksListWebhookDeliveriesResultDataItem),
	nextCursor: z.string().nullable(),
});
const webhooksGetWebhookDeliveryResultDataAttemptsItem = z.object({
	id: z.string(),
	timestamp: z.string(),
	status: z.enum(['success', 'pending', 'sending', 'failed']),
	responseStatusCode: z.int(),
	responseBody: z.string(),
	responseDurationMs: z.number(),
	triggerType: z.enum(['scheduled', 'manual']),
	url: z.string(),
});
const webhooksGetWebhookDeliveryResultData = z.object({
	id: z.string(),
	eventId: z.string().nullable(),
	resourceId: z.string().nullable(),
	eventType: z.string(),
	createdAt: z.string(),
	requestBody: z.json(),
	attempts: z.array(webhooksGetWebhookDeliveryResultDataAttemptsItem),
});
const webhooksGetWebhookDeliveryResult = z.object({
	data: webhooksGetWebhookDeliveryResultData,
});
const webhooksSendTestWebhookEventBody = z.strictObject({
	eventType: webhooksListWebhooksResultDataItemOption6EventsItem,
});
const webhooksSendTestWebhookEventResult = z.object({
	id: z.string(),
	apiVersion: z.enum(['2026-03-30']),
	type: webhooksListWebhooksResultDataItemOption6EventsItem,
	createdAt: z.string(),
	data: z.json(),
});
export const quoEndpointInputSchemas = {
	'calls.listCalls': z.strictObject({
		include: z
			.array(z.enum(['summary', 'voicemail']))
			.max(2)
			.optional(),
		phoneNumberId: z.string().optional(),
		actorId: z.string().optional(),
		participant: z
			.union([z.string(), callsListCallsParticipantOption2])
			.optional(),
		direction: z.enum(['incoming', 'outgoing']).optional(),
		status: z
			.union([
				z.enum([
					'queued',
					'initiated',
					'ringing',
					'in-progress',
					'completed',
					'busy',
					'failed',
					'no-answer',
					'canceled',
					'missed',
					'answered',
					'forwarded',
					'abandoned',
				]),
				callsListCallsStatusOption2,
			])
			.optional(),
		createdAt: callsListCallsCreatedAt.optional(),
		limit: z.int().min(1).max(50).optional(),
		after: z.string().optional(),
	}),
	'calls.getCall': z.strictObject({
		callId: z.string(),
		include: z
			.array(z.enum(['summary', 'voicemail']))
			.max(2)
			.optional(),
	}),
	'calls.getCallRecordings': z.strictObject({
		callId: z.string(),
		limit: z.int().min(1).max(50).optional(),
		after: z.string().optional(),
	}),
	'calls.getCallTags': z.strictObject({
		callId: z.string(),
		limit: z.int().min(1).max(50).optional(),
		after: z.string().optional(),
	}),
	'calls.getCallTranscripts': z.strictObject({
		callId: z.string(),
		limit: z.int().min(1).max(50).optional(),
		after: z.string().optional(),
	}),
	'contacts.listContacts': z.strictObject({
		externalId: z
			.union([z.string(), contactsListContactsExternalIdOption1Option2])
			.nullable()
			.optional(),
		source: z
			.union([z.string(), contactsListContactsExternalIdOption1Option2])
			.nullable()
			.optional(),
		limit: z.int().min(1).max(50).nullable().optional(),
		after: z.string().nullable().optional(),
	}),
	'contacts.createContact': z.strictObject({ body: contactsCreateContactBody }),
	'contacts.searchContacts': z.strictObject({
		query: z.string().min(1).max(100).nullable().optional(),
		phoneNumber: z
			.union([z.string(), contactsListContactsExternalIdOption1Option2])
			.nullable()
			.optional(),
		email: z
			.union([z.string().email(), contactsSearchContactsEmailOption1Option2])
			.nullable()
			.optional(),
		company: z
			.union([z.string().min(1), contactsSearchContactsCompanyOption1Option2])
			.nullable()
			.optional(),
		source: z
			.union([z.string().min(1), contactsSearchContactsCompanyOption1Option2])
			.nullable()
			.optional(),
		createdAt: callsListCallsCreatedAt.nullable().optional(),
		limit: z.int().min(50).max(50).nullable().optional(),
		include: z
			.array(z.enum(['properties']))
			.max(1)
			.optional(),
	}),
	'contacts.getContact': z.strictObject({ contactId: z.string() }),
	'contacts.deleteContact': z.strictObject({ contactId: z.string() }),
	'contacts.updateContact': z.strictObject({
		contactId: z.string(),
		body: contactsUpdateContactBody,
	}),
	'contacts.listContactNotes': z.strictObject({
		contactId: z.string(),
		limit: z.int().min(1).max(50).optional(),
		after: z.string().optional(),
	}),
	'contacts.createContactNote': z.strictObject({
		contactId: z.string(),
		body: contactsCreateContactNoteBody,
	}),
	'contacts.getContactNote': z.strictObject({
		contactId: z.string(),
		noteId: z.string(),
	}),
	'contacts.deleteContactNote': z.strictObject({
		contactId: z.string(),
		noteId: z.string(),
	}),
	'contacts.updateContactNote': z.strictObject({
		contactId: z.string(),
		noteId: z.string(),
		body: contactsCreateContactNoteBody,
	}),
	'contacts.listContactProperties': z.strictObject({
		contactId: z.string(),
		limit: z.int().min(1).max(50).nullable().optional(),
		after: z.string().nullable().optional(),
		type: z.string().nullable().optional(),
	}),
	'contacts.createContactProperty': z.strictObject({
		contactId: z.string(),
		body: contactsCreateContactPropertyBody,
	}),
	'contacts.getContactProperty': z.strictObject({
		contactId: z.string(),
		propertyId: z.string(),
	}),
	'contacts.updateContactProperty': z.strictObject({
		contactId: z.string(),
		propertyId: z.string(),
		body: contactsUpdateContactPropertyBody,
	}),
	'contacts.deleteContactProperty': z.strictObject({
		contactId: z.string(),
		propertyId: z.string(),
	}),
	'contacts.listContactShares': z.strictObject({
		contactId: z.string(),
		limit: z.int().min(1).max(50).optional(),
		after: z.string().optional(),
	}),
	'contacts.updateContactShares': z.strictObject({
		contactId: z.string(),
		body: contactsUpdateContactSharesBody,
	}),
	'conversations.listConversations': z.strictObject({
		phoneNumberId: z
			.union([z.string(), conversationsListConversationsPhoneNumberIdOption2])
			.optional(),
		createdAt: callsListCallsCreatedAt.optional(),
		updatedAt: callsListCallsCreatedAt.optional(),
		sort: z.string().optional(),
		limit: z.int().min(1).max(50).optional(),
		after: z.string().optional(),
	}),
	'conversations.markConversationAsRead': z.strictObject({
		conversationId: z.string(),
	}),
	'conversations.markConversationAsDone': z.strictObject({
		conversationId: z.string(),
	}),
	'conversations.markConversationAsOpen': z.strictObject({
		conversationId: z.string(),
	}),
	'deals.list': z.strictObject({
		include: z
			.array(z.enum(['status']))
			.max(1)
			.optional(),
		pipelineId: z.string().nullable().optional(),
		statusId: z.string().nullable().optional(),
		stage: z
			.union([
				z.literal('requests'),
				z.literal('active'),
				z.literal('won'),
				z.literal('lost'),
			])
			.nullable()
			.optional(),
		contactIds: z.string().nullable().optional(),
		ownerIds: z.string().nullable().optional(),
		archived: z.boolean().nullable().optional(),
		limit: z.int().min(1).max(50).optional(),
		after: z.string().optional(),
	}),
	'deals.create': z.strictObject({ body: dealsCreateBody }),
	'deals.get': z.strictObject({
		dealId: z.string(),
		include: z
			.array(z.enum(['status']))
			.max(1)
			.optional(),
	}),
	'deals.update': z.strictObject({ dealId: z.string(), body: dealsUpdateBody }),
	'deals.delete': z.strictObject({ dealId: z.string() }),
	'messages.listMessages': z.strictObject({
		from: z.string().nullable().optional(),
		to: z
			.union([z.string(), messagesListMessagesToOption1Option2])
			.nullable()
			.optional(),
		status: z
			.enum([
				'queued',
				'sent',
				'delivered',
				'undelivered',
				'received',
				'failed',
			])
			.nullable()
			.optional(),
		direction: z.enum(['incoming', 'outgoing']).nullable().optional(),
		phoneNumberId: z.string().nullable().optional(),
		userId: z.string().nullable().optional(),
		createdAt: messagesListMessagesCreatedAtOption1.nullable().optional(),
		limit: z.int().min(1).max(50).optional(),
		after: z.string().optional(),
	}),
	'messages.sendMessage': z.strictObject({ body: messagesSendMessageBody }),
	'messages.getMessage': z.strictObject({ messageId: z.string() }),
	'messages.retryMessage': z.strictObject({ messageId: z.string() }),
	'organization.getOrganization': z.strictObject({}),
	'phoneNumbers.listPhoneNumbers': z.strictObject({
		limit: z.int().min(1).max(50).optional(),
		after: z.string().optional(),
		phoneNumber: z.string().optional(),
		include: z
			.array(z.enum(['restrictions']))
			.max(1)
			.optional(),
	}),
	'phoneNumbers.getPhoneNumber': z.strictObject({
		phoneNumberId: z.string(),
		include: z
			.array(z.enum(['restrictions', 'businessHours']))
			.max(2)
			.optional(),
	}),
	'phoneNumbers.updatePhoneNumber': z.strictObject({
		phoneNumberId: z.string(),
		body: phoneNumbersUpdatePhoneNumberBody,
	}),
	'phoneNumbers.getAvailablePhoneNumbersBase': z.strictObject({
		areaCode: z.string().optional(),
		contains: z.string().optional(),
		countryCode: z.string().optional(),
		inLocality: z.string().optional(),
		inRegion: z.string().optional(),
		tollFree: z.boolean().optional(),
		limit: z.int().min(1).max(100).optional(),
	}),
	'phoneNumbers.getPhoneNumberSettings': z.strictObject({
		phoneNumberId: z.string(),
	}),
	'phoneNumbers.updatePhoneNumberSettings': z.strictObject({
		phoneNumberId: z.string(),
		body: phoneNumbersUpdatePhoneNumberSettingsBody,
	}),
	'phoneNumbers.listPhoneNumberUsers': z.strictObject({
		phoneNumberId: z.string(),
		limit: z.int().min(1).max(50).optional(),
		after: z.string().optional(),
	}),
	'salesPipelines.list': z.strictObject({
		archived: z.boolean().nullable().optional(),
		limit: z.int().min(1).max(50).optional(),
		after: z.string().optional(),
	}),
	'salesPipelines.get': z.strictObject({
		pipelineId: z.string(),
		include: z
			.array(z.enum(['statuses']))
			.max(1)
			.optional(),
	}),
	'salesPipelines.listStatuses': z.strictObject({ pipelineId: z.string() }),
	'tasks.list': z.strictObject({
		limit: z.int().min(1).max(100).optional(),
		after: z.string().optional(),
	}),
	'tasks.create': z.strictObject({
		body: z.union([
			tasksCreateBodyOption1,
			tasksCreateBodyOption2,
			tasksCreateBodyOption3,
			tasksCreateBodyOption4,
		]),
	}),
	'tasks.get': z.strictObject({ taskId: z.string() }),
	'tasks.update': z.strictObject({ taskId: z.string(), body: tasksUpdateBody }),
	'tasks.delete': z.strictObject({ taskId: z.string() }),
	'tasks.updateStatus': z.strictObject({
		taskId: z.string(),
		body: tasksUpdateStatusBody,
	}),
	'tasks.linkConversation': z.strictObject({
		taskId: z.string(),
		body: tasksLinkConversationBody,
	}),
	'tasks.unlinkConversation': z.strictObject({
		taskId: z.string(),
		body: tasksLinkConversationBody,
	}),
	'tasks.assignUser': z.strictObject({
		taskId: z.string(),
		body: tasksAssignUserBody,
	}),
	'tasks.unassignUser': z.strictObject({
		taskId: z.string(),
		body: tasksAssignUserBody,
	}),
	'tasks.updateDueDate': z.strictObject({
		taskId: z.string(),
		body: tasksUpdateDueDateBody,
	}),
	'tasks.deleteDueDate': z.strictObject({ taskId: z.string() }),
	'users.listUsers': z.strictObject({
		limit: z.int().min(1).max(50).optional(),
		after: z.string().optional(),
	}),
	'users.getUser': z.strictObject({ userId: z.string() }),
	'users.listUserPhoneNumbers': z.strictObject({
		userId: z.string(),
		limit: z.int().min(1).max(50).optional(),
		after: z.string().optional(),
		include: z
			.array(z.enum(['restrictions']))
			.max(1)
			.optional(),
	}),
	'webhooks.listWebhooks': z.strictObject({}),
	'webhooks.getWebhook': z.strictObject({ webhookId: z.string() }),
	'webhooks.updateWebhook': z.strictObject({
		webhookId: z.string(),
		body: webhooksUpdateWebhookBody,
	}),
	'webhooks.deleteWebhook': z.strictObject({ webhookId: z.string() }),
	'webhooks.listWebhookDeliveries': z.strictObject({
		webhookId: z.string(),
		limit: z.int().min(1).max(50).optional(),
		after: z.string().optional(),
		status: z.enum(['success', 'pending', 'sending', 'failed']).optional(),
		eventTypes: z
			.array(webhooksListWebhooksResultDataItemOption6EventsItem)
			.min(1)
			.optional(),
		eventType: z
			.union([
				webhooksListWebhooksResultDataItemOption6EventsItem,
				webhooksListWebhookDeliveriesEventTypeOption2,
			])
			.optional(),
		resourceId: z.string().min(1).optional(),
		createdAt: webhooksListWebhookDeliveriesCreatedAt.optional(),
		createdBefore: z.string().optional(),
		createdAfter: z.string().optional(),
	}),
	'webhooks.getWebhookDelivery': z.strictObject({
		webhookId: z.string(),
		deliveryId: z.string(),
	}),
	'webhooks.retryWebhookDelivery': z.strictObject({
		webhookId: z.string(),
		deliveryId: z.string(),
	}),
	'webhooks.sendTestWebhookEvent': z.strictObject({
		webhookId: z.string(),
		body: webhooksSendTestWebhookEventBody,
	}),
};
export const quoEndpointOutputSchemas = {
	'calls.listCalls': callsListCallsResult,
	'calls.getCall': callsGetCallResult,
	'calls.getCallRecordings': callsGetCallRecordingsResult,
	'calls.getCallTags': callsGetCallTagsResult,
	'calls.getCallTranscripts': callsGetCallTranscriptsResult,
	'contacts.listContacts': contactsListContactsResult,
	'contacts.createContact': contactsCreateContactResult,
	'contacts.searchContacts': contactsSearchContactsResult,
	'contacts.getContact': contactsCreateContactResult,
	'contacts.deleteContact': z.object({ status: z.literal(204) }),
	'contacts.updateContact': contactsCreateContactResult,
	'contacts.listContactNotes': contactsListContactNotesResult,
	'contacts.createContactNote': contactsCreateContactNoteResult,
	'contacts.getContactNote': contactsCreateContactNoteResult,
	'contacts.deleteContactNote': z.object({ status: z.literal(204) }),
	'contacts.updateContactNote': contactsCreateContactNoteResult,
	'contacts.listContactProperties': contactsListContactPropertiesResult,
	'contacts.createContactProperty': contactsCreateContactPropertyResult,
	'contacts.getContactProperty': contactsCreateContactPropertyResult,
	'contacts.updateContactProperty': contactsCreateContactPropertyResult,
	'contacts.deleteContactProperty': z.object({ status: z.literal(204) }),
	'contacts.listContactShares': contactsListContactSharesResult,
	'contacts.updateContactShares': contactsUpdateContactSharesResult,
	'conversations.listConversations': conversationsListConversationsResult,
	'conversations.markConversationAsRead':
		conversationsMarkConversationAsReadResult,
	'conversations.markConversationAsDone':
		conversationsMarkConversationAsReadResult,
	'conversations.markConversationAsOpen':
		conversationsMarkConversationAsReadResult,
	'deals.list': dealsListResult,
	'deals.create': dealsCreateResult,
	'deals.get': dealsCreateResult,
	'deals.update': z.union([
		dealsCreateResult,
		z.object({ status: z.literal(202) }),
	]),
	'deals.delete': z.object({ status: z.literal(204) }),
	'messages.listMessages': messagesListMessagesResult,
	'messages.sendMessage': messagesSendMessageResult,
	'messages.getMessage': messagesSendMessageResult,
	'messages.retryMessage': z.record(z.string(), z.json()),
	'organization.getOrganization': organizationGetOrganizationResult,
	'phoneNumbers.listPhoneNumbers': phoneNumbersListPhoneNumbersResult,
	'phoneNumbers.getPhoneNumber': phoneNumbersGetPhoneNumberResult,
	'phoneNumbers.updatePhoneNumber': phoneNumbersGetPhoneNumberResult,
	'phoneNumbers.getAvailablePhoneNumbersBase':
		phoneNumbersGetAvailablePhoneNumbersBaseResult,
	'phoneNumbers.getPhoneNumberSettings':
		phoneNumbersGetPhoneNumberSettingsResult,
	'phoneNumbers.updatePhoneNumberSettings':
		phoneNumbersGetPhoneNumberSettingsResult,
	'phoneNumbers.listPhoneNumberUsers': phoneNumbersListPhoneNumberUsersResult,
	'salesPipelines.list': salesPipelinesListResult,
	'salesPipelines.get': salesPipelinesGetResult,
	'salesPipelines.listStatuses': salesPipelinesListStatusesResult,
	'tasks.list': tasksListResult,
	'tasks.create': tasksCreateResult,
	'tasks.get': tasksGetResult,
	'tasks.update': tasksCreateResult,
	'tasks.delete': z.object({ status: z.literal(204) }),
	'tasks.updateStatus': tasksCreateResult,
	'tasks.linkConversation': tasksCreateResult,
	'tasks.unlinkConversation': tasksCreateResult,
	'tasks.assignUser': tasksCreateResult,
	'tasks.unassignUser': tasksCreateResult,
	'tasks.updateDueDate': tasksCreateResult,
	'tasks.deleteDueDate': tasksCreateResult,
	'users.listUsers': usersListUsersResult,
	'users.getUser': usersGetUserResult,
	'users.listUserPhoneNumbers': phoneNumbersListPhoneNumbersResult,
	'webhooks.listWebhooks': webhooksListWebhooksResult,
	'webhooks.getWebhook': webhooksGetWebhookResult,
	'webhooks.updateWebhook': webhooksGetWebhookResult,
	'webhooks.deleteWebhook': z.object({ status: z.literal(204) }),
	'webhooks.listWebhookDeliveries': webhooksListWebhookDeliveriesResult,
	'webhooks.getWebhookDelivery': webhooksGetWebhookDeliveryResult,
	'webhooks.retryWebhookDelivery': z.record(z.string(), z.json()),
	'webhooks.sendTestWebhookEvent': webhooksSendTestWebhookEventResult,
};
