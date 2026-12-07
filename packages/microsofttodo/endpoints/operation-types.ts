// Generated from MicrosoftTodo's OpenAPI spec (https://github.com/microsoftgraph/msgraph-metadata/blob/060cc9c14be4c609042c96681794009353d936a6/openapi/v1.0/openapi.yaml,
// fetched 2026-12-08); microsofttodo-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type MicrosoftTodoJsonValue =
	| null
	| boolean
	| number
	| string
	| MicrosoftTodoJsonValue[]
	| { [key: string]: MicrosoftTodoJsonValue | undefined };

export const MICROSOFTTODO_OPERATION_IDS = [
	'attachments.create',
	'attachments.createForUser',
	'attachments.createUploadSession',
	'attachments.createUploadSessionForUser',
	'attachments.delete',
	'attachments.deleteForUser',
	'attachments.download',
	'attachments.downloadForUser',
	'attachments.get',
	'attachments.getForUser',
	'attachments.list',
	'attachments.listForUser',
	'checklistItems.create',
	'checklistItems.createForUser',
	'checklistItems.delete',
	'checklistItems.deleteForUser',
	'checklistItems.get',
	'checklistItems.getForUser',
	'checklistItems.list',
	'checklistItems.listForUser',
	'checklistItems.update',
	'checklistItems.updateForUser',
	'linkedResources.create',
	'linkedResources.createForUser',
	'linkedResources.delete',
	'linkedResources.deleteForUser',
	'linkedResources.get',
	'linkedResources.getForUser',
	'linkedResources.list',
	'linkedResources.listForUser',
	'linkedResources.update',
	'linkedResources.updateForUser',
	'lists.create',
	'lists.createForUser',
	'lists.delete',
	'lists.deleteForUser',
	'lists.delta',
	'lists.deltaForUser',
	'lists.get',
	'lists.getForUser',
	'lists.list',
	'lists.listForUser',
	'lists.update',
	'lists.updateForUser',
	'tasks.create',
	'tasks.createForUser',
	'tasks.delete',
	'tasks.deleteForUser',
	'tasks.delta',
	'tasks.deltaForUser',
	'tasks.get',
	'tasks.getForUser',
	'tasks.list',
	'tasks.listForUser',
	'tasks.update',
	'tasks.updateForUser',
] as const;

export type MicrosoftTodoOperationId =
	(typeof MICROSOFTTODO_OPERATION_IDS)[number];

export type MicrosoftTodoMicrosoftGraphAttachmentInfoInput = {
	/** The type of the attachment. The possible values are: file, item, reference. Required. */
	attachmentType?:
		| MicrosoftTodoMicrosoftGraphAttachmentTypeInput
		| Record<string, MicrosoftTodoJsonValue>
		| null;
	/** The nature of the data in the attachment. Optional. */
	contentType?: string | null;
	/** The display name of the attachment. This can be a descriptive string and doesn't have to be the actual file name. Required. */
	name?: string | null;
	/** The length of the attachment in bytes. Required. */
	size?: number | null;
	'@odata.type'?: string;
};

export type MicrosoftTodoMicrosoftGraphAttachmentTypeInput =
	| 'file'
	| 'item'
	| 'reference';

export type MicrosoftTodoMicrosoftGraphBodyTypeInput = 'text' | 'html';

export type MicrosoftTodoMicrosoftGraphDateTimeTimeZoneInput = {
	/** A single point of time in a combined date and time representation ({date}T{time}; for example, 2017-08-29T04:00:00.0000000). */
	dateTime?: string;
	/** Represents a time zone, for example, 'Pacific Standard Time'. See below for more possible values. */
	timeZone?: string | null;
	'@odata.type'?: string;
};

export type MicrosoftTodoMicrosoftGraphDayOfWeekInput =
	| 'sunday'
	| 'monday'
	| 'tuesday'
	| 'wednesday'
	| 'thursday'
	| 'friday'
	| 'saturday';

export type MicrosoftTodoMicrosoftGraphImportanceInput =
	| 'low'
	| 'normal'
	| 'high';

export type MicrosoftTodoMicrosoftGraphItemBodyInput = {
	/** The content of the item. */
	content?: string | null;
	/** The type of the content. Possible values are text and html. */
	contentType?:
		| MicrosoftTodoMicrosoftGraphBodyTypeInput
		| Record<string, MicrosoftTodoJsonValue>
		| null;
	'@odata.type'?: string;
};

export type MicrosoftTodoMicrosoftGraphPatternedRecurrenceInput = {
	/** The frequency of an event. For access reviews: Do not specify this property for a one-time access review. Only interval, dayOfMonth, and type (weekly, absoluteMonthly) properties of recurrencePattern are supported. */
	pattern?:
		| MicrosoftTodoMicrosoftGraphRecurrencePatternInput
		| Record<string, MicrosoftTodoJsonValue>
		| null;
	/** The duration of an event. */
	range?:
		| MicrosoftTodoMicrosoftGraphRecurrenceRangeInput
		| Record<string, MicrosoftTodoJsonValue>
		| null;
	'@odata.type'?: string;
};

export type MicrosoftTodoMicrosoftGraphRecurrencePatternInput = {
	/** The day of the month on which the event occurs. Required if type is absoluteMonthly or absoluteYearly. */
	dayOfMonth?: number;
	/** A collection of the days of the week on which the event occurs. The possible values are: sunday, monday, tuesday, wednesday, thursday, friday, saturday. If type is relativeMonthly or relativeYearly, and daysOfWeek specifies more than one day, the event falls on the first day that satisfies the… */
	daysOfWeek?: Array<
		| MicrosoftTodoMicrosoftGraphDayOfWeekInput
		| Record<string, MicrosoftTodoJsonValue>
		| null
	>;
	/** The first day of the week. The possible values are: sunday, monday, tuesday, wednesday, thursday, friday, saturday. Default is sunday. Required if type is weekly. */
	firstDayOfWeek?:
		| MicrosoftTodoMicrosoftGraphDayOfWeekInput
		| Record<string, MicrosoftTodoJsonValue>
		| null;
	/** Specifies on which instance of the allowed days specified in daysOfWeek the event occurs, counted from the first instance in the month. The possible values are: first, second, third, fourth, last. Default is first. Optional and used if type is relativeMonthly or relativeYearly. */
	index?:
		| MicrosoftTodoMicrosoftGraphWeekIndexInput
		| Record<string, MicrosoftTodoJsonValue>
		| null;
	/** The number of units between occurrences, where units can be in days, weeks, months, or years, depending on the type. Required. */
	interval?: number;
	/** The month in which the event occurs. This is a number from 1 to 12. */
	month?: number;
	/** The recurrence pattern type: daily, weekly, absoluteMonthly, relativeMonthly, absoluteYearly, relativeYearly. Required. For more information, see values of type property. */
	type?:
		| MicrosoftTodoMicrosoftGraphRecurrencePatternTypeInput
		| Record<string, MicrosoftTodoJsonValue>
		| null;
	'@odata.type'?: string;
};

export type MicrosoftTodoMicrosoftGraphRecurrencePatternTypeInput =
	| 'daily'
	| 'weekly'
	| 'absoluteMonthly'
	| 'relativeMonthly'
	| 'absoluteYearly'
	| 'relativeYearly';

export type MicrosoftTodoMicrosoftGraphRecurrenceRangeInput = {
	/** The date to stop applying the recurrence pattern. Depending on the recurrence pattern of the event, the last occurrence of the meeting may not be this date. Required if type is endDate. */
	endDate?: string | null;
	/** The number of times to repeat the event. Required and must be positive if type is numbered. */
	numberOfOccurrences?: number;
	/** Time zone for the startDate and endDate properties. Optional. If not specified, the time zone of the event is used. */
	recurrenceTimeZone?: string | null;
	/** The date to start applying the recurrence pattern. The first occurrence of the meeting may be this date or later, depending on the recurrence pattern of the event. Must be the same value as the start property of the recurring event. Required. */
	startDate?: string | null;
	/** The recurrence range. The possible values are: endDate, noEnd, numbered. Required. */
	type?:
		| MicrosoftTodoMicrosoftGraphRecurrenceRangeTypeInput
		| Record<string, MicrosoftTodoJsonValue>
		| null;
	'@odata.type'?: string;
};

export type MicrosoftTodoMicrosoftGraphRecurrenceRangeTypeInput =
	| 'endDate'
	| 'noEnd'
	| 'numbered';

export type MicrosoftTodoMicrosoftGraphTaskStatusInput =
	| 'notStarted'
	| 'inProgress'
	| 'completed'
	| 'waitingOnOthers'
	| 'deferred';

export type MicrosoftTodoMicrosoftGraphWeekIndexInput =
	| 'first'
	| 'second'
	| 'third'
	| 'fourth'
	| 'last';

export type MicrosoftTodoBaseCollectionPaginationCountResponse = {
	'@odata.count'?: number | null;
	'@odata.nextLink'?: string | null;
};

export type MicrosoftTodoBaseDeltaFunctionResponse = {
	'@odata.nextLink'?: string | null;
	'@odata.deltaLink'?: string | null;
};

export type MicrosoftTodoMicrosoftGraphAttachmentBase =
	MicrosoftTodoMicrosoftGraphEntity & {
		/** The MIME type. */
		contentType?: string | null;
		/** The Timestamp type represents date and time information using ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2014 is 2014-01-01T00:00:00Z. */
		lastModifiedDateTime?: string | null;
		/** The display name of the attachment. This doesn't need to be the actual file name. */
		name?: string | null;
		/** The length of the attachment in bytes. */
		size?: number | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftTodoMicrosoftGraphAttachmentBaseCollectionResponse =
	MicrosoftTodoBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftTodoMicrosoftGraphAttachmentBase> | null;
	};

export type MicrosoftTodoMicrosoftGraphAttachmentSession =
	MicrosoftTodoMicrosoftGraphEntity & {
		/** The content streams that are uploaded. */
		content?: string | null;
		/** The date and time in UTC when the upload session will expire. The complete file must be uploaded before this expiration time is reached. */
		expirationDateTime?: string | null;
		/** Indicates a single value {start} that represents the location in the file where the next upload should begin. */
		nextExpectedRanges?: Array<string | null> | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftTodoMicrosoftGraphBodyType = string;

export type MicrosoftTodoMicrosoftGraphChecklistItem =
	MicrosoftTodoMicrosoftGraphEntity & {
		/** The date and time when the checklistItem was finished. */
		checkedDateTime?: string | null;
		/** The date and time when the checklistItem was created. */
		createdDateTime?: string | null;
		/** Indicates the title of the checklistItem. */
		displayName?: string | null;
		/** State that indicates whether the item is checked off or not. */
		isChecked?: boolean | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftTodoMicrosoftGraphChecklistItemCollectionResponse =
	MicrosoftTodoBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftTodoMicrosoftGraphChecklistItem> | null;
	};

export type MicrosoftTodoMicrosoftGraphDateTimeTimeZone = {
	/** A single point of time in a combined date and time representation ({date}T{time}; for example, 2017-08-29T04:00:00.0000000). */
	dateTime?: string | null;
	/** Represents a time zone, for example, 'Pacific Standard Time'. See below for more possible values. */
	timeZone?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftTodoMicrosoftGraphDayOfWeek = string;

export type MicrosoftTodoMicrosoftGraphEntity = {
	/** The unique identifier for an entity. Read-only. */
	id?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftTodoMicrosoftGraphExtension =
	MicrosoftTodoMicrosoftGraphEntity & {
		'@odata.type'?: string | null;
	};

export type MicrosoftTodoMicrosoftGraphImportance = string;

export type MicrosoftTodoMicrosoftGraphItemBody = {
	/** The content of the item. */
	content?: string | null;
	/** The type of the content. Possible values are text and html. */
	contentType?:
		| (
				| MicrosoftTodoMicrosoftGraphBodyType
				| Record<string, MicrosoftTodoJsonValue>
				| null
		  )
		| null;
	'@odata.type'?: string | null;
};

export type MicrosoftTodoMicrosoftGraphLinkedResource =
	MicrosoftTodoMicrosoftGraphEntity & {
		/** The app name of the source that sends the linkedResource. */
		applicationName?: string | null;
		/** The title of the linkedResource. */
		displayName?: string | null;
		/** ID of the object that is associated with this task on the third-party/partner system. */
		externalId?: string | null;
		/** Deep link to the linkedResource. */
		webUrl?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftTodoMicrosoftGraphLinkedResourceCollectionResponse =
	MicrosoftTodoBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftTodoMicrosoftGraphLinkedResource> | null;
	};

export type MicrosoftTodoMicrosoftGraphPatternedRecurrence = {
	/** The frequency of an event. For access reviews: Do not specify this property for a one-time access review. Only interval, dayOfMonth, and type (weekly, absoluteMonthly) properties of recurrencePattern are supported. */
	pattern?:
		| (
				| MicrosoftTodoMicrosoftGraphRecurrencePattern
				| Record<string, MicrosoftTodoJsonValue>
				| null
		  )
		| null;
	/** The duration of an event. */
	range?:
		| (
				| MicrosoftTodoMicrosoftGraphRecurrenceRange
				| Record<string, MicrosoftTodoJsonValue>
				| null
		  )
		| null;
	'@odata.type'?: string | null;
};

export type MicrosoftTodoMicrosoftGraphRecurrencePattern = {
	/** The day of the month on which the event occurs. Required if type is absoluteMonthly or absoluteYearly. */
	dayOfMonth?: number | null;
	/** A collection of the days of the week on which the event occurs. The possible values are: sunday, monday, tuesday, wednesday, thursday, friday, saturday. If type is relativeMonthly or relativeYearly, and daysOfWeek specifies more than one day, the event falls on the first day that satisfies the… */
	daysOfWeek?: Array<
		| MicrosoftTodoMicrosoftGraphDayOfWeek
		| Record<string, MicrosoftTodoJsonValue>
		| null
	> | null;
	/** The first day of the week. The possible values are: sunday, monday, tuesday, wednesday, thursday, friday, saturday. Default is sunday. Required if type is weekly. */
	firstDayOfWeek?:
		| (
				| MicrosoftTodoMicrosoftGraphDayOfWeek
				| Record<string, MicrosoftTodoJsonValue>
				| null
		  )
		| null;
	/** Specifies on which instance of the allowed days specified in daysOfWeek the event occurs, counted from the first instance in the month. The possible values are: first, second, third, fourth, last. Default is first. Optional and used if type is relativeMonthly or relativeYearly. */
	index?:
		| (
				| MicrosoftTodoMicrosoftGraphWeekIndex
				| Record<string, MicrosoftTodoJsonValue>
				| null
		  )
		| null;
	/** The number of units between occurrences, where units can be in days, weeks, months, or years, depending on the type. Required. */
	interval?: number | null;
	/** The month in which the event occurs. This is a number from 1 to 12. */
	month?: number | null;
	/** The recurrence pattern type: daily, weekly, absoluteMonthly, relativeMonthly, absoluteYearly, relativeYearly. Required. For more information, see values of type property. */
	type?:
		| (
				| MicrosoftTodoMicrosoftGraphRecurrencePatternType
				| Record<string, MicrosoftTodoJsonValue>
				| null
		  )
		| null;
	'@odata.type'?: string | null;
};

export type MicrosoftTodoMicrosoftGraphRecurrencePatternType = string;

export type MicrosoftTodoMicrosoftGraphRecurrenceRange = {
	/** The date to stop applying the recurrence pattern. Depending on the recurrence pattern of the event, the last occurrence of the meeting may not be this date. Required if type is endDate. */
	endDate?: string | null;
	/** The number of times to repeat the event. Required and must be positive if type is numbered. */
	numberOfOccurrences?: number | null;
	/** Time zone for the startDate and endDate properties. Optional. If not specified, the time zone of the event is used. */
	recurrenceTimeZone?: string | null;
	/** The date to start applying the recurrence pattern. The first occurrence of the meeting may be this date or later, depending on the recurrence pattern of the event. Must be the same value as the start property of the recurring event. Required. */
	startDate?: string | null;
	/** The recurrence range. The possible values are: endDate, noEnd, numbered. Required. */
	type?:
		| (
				| MicrosoftTodoMicrosoftGraphRecurrenceRangeType
				| Record<string, MicrosoftTodoJsonValue>
				| null
		  )
		| null;
	'@odata.type'?: string | null;
};

export type MicrosoftTodoMicrosoftGraphRecurrenceRangeType = string;

export type MicrosoftTodoMicrosoftGraphSingleValueExtendedProperty =
	MicrosoftTodoMicrosoftGraphEntity & {
		/** The value of the property. */
		value?: string | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftTodoMicrosoftGraphTaskStatus = string;

export type MicrosoftTodoMicrosoftGraphTodoTask =
	MicrosoftTodoMicrosoftGraphEntity & {
		/** The task body that typically contains information about the task. */
		body?:
			| (
					| MicrosoftTodoMicrosoftGraphItemBody
					| Record<string, MicrosoftTodoJsonValue>
					| null
			  )
			| null;
		/** The date and time when the task body was last modified. By default, it is in UTC. You can provide a custom time zone in the request header. The property value uses ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2020 would look like this: '2020-01-01T00:00:00Z'. */
		bodyLastModifiedDateTime?: string | null;
		/** The categories associated with the task. Each category corresponds to the displayName property of an outlookCategory that the user has defined. */
		categories?: Array<string | null> | null;
		/** The date and time in the specified time zone that the task was finished. */
		completedDateTime?:
			| (
					| MicrosoftTodoMicrosoftGraphDateTimeTimeZone
					| Record<string, MicrosoftTodoJsonValue>
					| null
			  )
			| null;
		/** The date and time when the task was created. By default, it is in UTC. You can provide a custom time zone in the request header. The property value uses ISO 8601 format. For example, midnight UTC on Jan 1, 2020 would look like this: '2020-01-01T00:00:00Z'. */
		createdDateTime?: string | null;
		/** The date and time in the specified time zone that the task is to be finished. */
		dueDateTime?:
			| (
					| MicrosoftTodoMicrosoftGraphDateTimeTimeZone
					| Record<string, MicrosoftTodoJsonValue>
					| null
			  )
			| null;
		/** Indicates whether the task has attachments. */
		hasAttachments?: boolean | null;
		importance?: MicrosoftTodoMicrosoftGraphImportance | null;
		/** Set to true if an alert is set to remind the user of the task. */
		isReminderOn?: boolean | null;
		/** The date and time when the task was last modified. By default, it is in UTC. You can provide a custom time zone in the request header. The property value uses ISO 8601 format and is always in UTC time. For example, midnight UTC on Jan 1, 2020 would look like this: '2020-01-01T00:00:00Z'. */
		lastModifiedDateTime?: string | null;
		/** The recurrence pattern for the task. */
		recurrence?:
			| (
					| MicrosoftTodoMicrosoftGraphPatternedRecurrence
					| Record<string, MicrosoftTodoJsonValue>
					| null
			  )
			| null;
		/** The date and time in the specified time zone for a reminder alert of the task to occur. */
		reminderDateTime?:
			| (
					| MicrosoftTodoMicrosoftGraphDateTimeTimeZone
					| Record<string, MicrosoftTodoJsonValue>
					| null
			  )
			| null;
		/** The date and time in the specified time zone at which the task is scheduled to start. */
		startDateTime?:
			| (
					| MicrosoftTodoMicrosoftGraphDateTimeTimeZone
					| Record<string, MicrosoftTodoJsonValue>
					| null
			  )
			| null;
		status?: MicrosoftTodoMicrosoftGraphTaskStatus | null;
		/** A brief description of the task. */
		title?: string | null;
		/** A collection of file attachments for the task. */
		attachments?: Array<MicrosoftTodoMicrosoftGraphAttachmentBase> | null;
		attachmentSessions?: Array<MicrosoftTodoMicrosoftGraphAttachmentSession> | null;
		/** A collection of checklistItems linked to a task. */
		checklistItems?: Array<MicrosoftTodoMicrosoftGraphChecklistItem> | null;
		/** The collection of open extensions defined for the task. Nullable. */
		extensions?: Array<MicrosoftTodoMicrosoftGraphExtension> | null;
		/** A collection of resources linked to the task. */
		linkedResources?: Array<MicrosoftTodoMicrosoftGraphLinkedResource> | null;
		/** A collection of custom fields linked to the task. */
		singleValueExtendedProperties?: Array<MicrosoftTodoMicrosoftGraphSingleValueExtendedProperty> | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftTodoMicrosoftGraphTodoTaskCollectionResponse =
	MicrosoftTodoBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftTodoMicrosoftGraphTodoTask> | null;
	};

export type MicrosoftTodoMicrosoftGraphTodoTaskList =
	MicrosoftTodoMicrosoftGraphEntity & {
		/** The name of the task list. */
		displayName?: string | null;
		/** True if the user is owner of the given task list. */
		isOwner?: boolean | null;
		/** True if the task list is shared with other users */
		isShared?: boolean | null;
		wellknownListName?: MicrosoftTodoMicrosoftGraphWellknownListName | null;
		/** The collection of open extensions defined for the task list. Nullable. */
		extensions?: Array<MicrosoftTodoMicrosoftGraphExtension> | null;
		/** The collection of single-value extended properties defined for the task list. Nullable. */
		singleValueExtendedProperties?: Array<MicrosoftTodoMicrosoftGraphSingleValueExtendedProperty> | null;
		/** The tasks in this task list. Read-only. Nullable. */
		tasks?: Array<MicrosoftTodoMicrosoftGraphTodoTask> | null;
		'@odata.type'?: string | null;
	};

export type MicrosoftTodoMicrosoftGraphTodoTaskListCollectionResponse =
	MicrosoftTodoBaseCollectionPaginationCountResponse & {
		value?: Array<MicrosoftTodoMicrosoftGraphTodoTaskList> | null;
	};

export type MicrosoftTodoMicrosoftGraphUploadSession = {
	/** The date and time in UTC that the upload session expires. The complete file must be uploaded before this expiration time is reached. Each fragment uploaded during the session extends the expiration time. */
	expirationDateTime?: string | null;
	/** A collection of byte ranges that the server is missing for the file. These ranges are zero indexed and of the format 'start-end' (for example '0-26' to indicate the first 27 bytes of the file). When uploading files as Outlook attachments, instead of a collection of ranges, this property always… */
	nextExpectedRanges?: Array<string | null> | null;
	/** The URL endpoint that accepts PUT requests for byte ranges of the file. */
	uploadUrl?: string | null;
	'@odata.type'?: string | null;
};

export type MicrosoftTodoMicrosoftGraphWeekIndex = string;

export type MicrosoftTodoMicrosoftGraphWellknownListName = string;

export type MicrosoftTodoOperationInputs = {
	'attachments.create': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		'@odata.type': '#microsoft.graph.taskFileAttachment';
		name: string;
		/** Base64-encoded attachment bytes. */
		contentBytes: string;
		contentType?: string;
	};
	'attachments.createForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		'@odata.type': '#microsoft.graph.taskFileAttachment';
		name: string;
		/** Base64-encoded attachment bytes. */
		contentBytes: string;
		contentType?: string;
	};
	'attachments.createUploadSession': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		attachmentInfo?: MicrosoftTodoMicrosoftGraphAttachmentInfoInput;
	};
	'attachments.createUploadSessionForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		attachmentInfo?: MicrosoftTodoMicrosoftGraphAttachmentInfoInput;
	};
	'attachments.delete': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The unique identifier of attachmentBase */
		attachmentBaseId: string;
		/** ETag */
		ifMatch?: string;
	};
	'attachments.deleteForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The unique identifier of attachmentBase */
		attachmentBaseId: string;
		/** ETag */
		ifMatch?: string;
	};
	'attachments.download': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The unique identifier of attachmentBase */
		attachmentBaseId: string;
	};
	'attachments.downloadForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The unique identifier of attachmentBase */
		attachmentBaseId: string;
	};
	'attachments.get': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The unique identifier of attachmentBase */
		attachmentBaseId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'attachments.getForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The unique identifier of attachmentBase */
		attachmentBaseId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'attachments.list': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'attachments.listForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'checklistItems.create': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** Indicates the title of the checklistItem. */
		displayName: string;
		/** State that indicates whether the item is checked off or not. */
		isChecked?: boolean | null;
	};
	'checklistItems.createForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** Indicates the title of the checklistItem. */
		displayName: string;
		/** State that indicates whether the item is checked off or not. */
		isChecked?: boolean | null;
	};
	'checklistItems.delete': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The unique identifier of checklistItem */
		checklistItemId: string;
		/** ETag */
		ifMatch?: string;
	};
	'checklistItems.deleteForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The unique identifier of checklistItem */
		checklistItemId: string;
		/** ETag */
		ifMatch?: string;
	};
	'checklistItems.get': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The unique identifier of checklistItem */
		checklistItemId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'checklistItems.getForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The unique identifier of checklistItem */
		checklistItemId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'checklistItems.list': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'checklistItems.listForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'checklistItems.update': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The unique identifier of checklistItem */
		checklistItemId: string;
		/** Indicates the title of the checklistItem. */
		displayName?: string | null;
		/** State that indicates whether the item is checked off or not. */
		isChecked?: boolean | null;
	};
	'checklistItems.updateForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The unique identifier of checklistItem */
		checklistItemId: string;
		/** Indicates the title of the checklistItem. */
		displayName?: string | null;
		/** State that indicates whether the item is checked off or not. */
		isChecked?: boolean | null;
	};
	'linkedResources.create': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The app name of the source that sends the linkedResource. */
		applicationName: string;
		/** The title of the linkedResource. */
		displayName: string;
		/** ID of the object that is associated with this task on the third-party/partner system. */
		externalId?: string | null;
		/** Deep link to the linkedResource. */
		webUrl: string;
	};
	'linkedResources.createForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The app name of the source that sends the linkedResource. */
		applicationName: string;
		/** The title of the linkedResource. */
		displayName: string;
		/** ID of the object that is associated with this task on the third-party/partner system. */
		externalId?: string | null;
		/** Deep link to the linkedResource. */
		webUrl: string;
	};
	'linkedResources.delete': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The unique identifier of linkedResource */
		linkedResourceId: string;
		/** ETag */
		ifMatch?: string;
	};
	'linkedResources.deleteForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The unique identifier of linkedResource */
		linkedResourceId: string;
		/** ETag */
		ifMatch?: string;
	};
	'linkedResources.get': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The unique identifier of linkedResource */
		linkedResourceId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'linkedResources.getForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The unique identifier of linkedResource */
		linkedResourceId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'linkedResources.list': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'linkedResources.listForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'linkedResources.update': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The unique identifier of linkedResource */
		linkedResourceId: string;
		/** The app name of the source that sends the linkedResource. */
		applicationName?: string | null;
		/** The title of the linkedResource. */
		displayName?: string | null;
		/** ID of the object that is associated with this task on the third-party/partner system. */
		externalId?: string | null;
		/** Deep link to the linkedResource. */
		webUrl?: string | null;
	};
	'linkedResources.updateForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** The unique identifier of linkedResource */
		linkedResourceId: string;
		/** The app name of the source that sends the linkedResource. */
		applicationName?: string | null;
		/** The title of the linkedResource. */
		displayName?: string | null;
		/** ID of the object that is associated with this task on the third-party/partner system. */
		externalId?: string | null;
		/** Deep link to the linkedResource. */
		webUrl?: string | null;
	};
	'lists.create': {
		/** The name of the task list. */
		displayName: string;
	};
	'lists.createForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The name of the task list. */
		displayName: string;
	};
	'lists.delete': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** ETag */
		ifMatch?: string;
	};
	'lists.deleteForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** ETag */
		ifMatch?: string;
	};
	'lists.delta': {
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'lists.deltaForUser': {
		/** The unique identifier of user */
		userId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'lists.get': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'lists.getForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'lists.list': {
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'lists.listForUser': {
		/** The unique identifier of user */
		userId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'lists.update': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The name of the task list. */
		displayName?: string | null;
	};
	'lists.updateForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The name of the task list. */
		displayName?: string | null;
	};
	'tasks.create': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** A brief description of the task. */
		title: string;
		/** The task body that typically contains information about the task. */
		body?:
			| MicrosoftTodoMicrosoftGraphItemBodyInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		/** The categories associated with the task. Each category corresponds to the displayName property of an outlookCategory that the user has defined. */
		categories?: Array<string | null>;
		/** The date and time in the specified time zone that the task was finished. */
		completedDateTime?:
			| MicrosoftTodoMicrosoftGraphDateTimeTimeZoneInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		/** The date and time in the specified time zone that the task is to be finished. */
		dueDateTime?:
			| MicrosoftTodoMicrosoftGraphDateTimeTimeZoneInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		importance?: MicrosoftTodoMicrosoftGraphImportanceInput;
		/** Set to true if an alert is set to remind the user of the task. */
		isReminderOn?: boolean;
		/** The recurrence pattern for the task. */
		recurrence?:
			| MicrosoftTodoMicrosoftGraphPatternedRecurrenceInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		/** The date and time in the specified time zone for a reminder alert of the task to occur. */
		reminderDateTime?:
			| MicrosoftTodoMicrosoftGraphDateTimeTimeZoneInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		/** The date and time in the specified time zone at which the task is scheduled to start. */
		startDateTime?:
			| MicrosoftTodoMicrosoftGraphDateTimeTimeZoneInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		status?: MicrosoftTodoMicrosoftGraphTaskStatusInput;
		linkedResources?: Array<{
			applicationName: string;
			displayName: string;
			externalId?: string;
			webUrl: string;
		}>;
	};
	'tasks.createForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** A brief description of the task. */
		title: string;
		/** The task body that typically contains information about the task. */
		body?:
			| MicrosoftTodoMicrosoftGraphItemBodyInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		/** The categories associated with the task. Each category corresponds to the displayName property of an outlookCategory that the user has defined. */
		categories?: Array<string | null>;
		/** The date and time in the specified time zone that the task was finished. */
		completedDateTime?:
			| MicrosoftTodoMicrosoftGraphDateTimeTimeZoneInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		/** The date and time in the specified time zone that the task is to be finished. */
		dueDateTime?:
			| MicrosoftTodoMicrosoftGraphDateTimeTimeZoneInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		importance?: MicrosoftTodoMicrosoftGraphImportanceInput;
		/** Set to true if an alert is set to remind the user of the task. */
		isReminderOn?: boolean;
		/** The recurrence pattern for the task. */
		recurrence?:
			| MicrosoftTodoMicrosoftGraphPatternedRecurrenceInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		/** The date and time in the specified time zone for a reminder alert of the task to occur. */
		reminderDateTime?:
			| MicrosoftTodoMicrosoftGraphDateTimeTimeZoneInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		/** The date and time in the specified time zone at which the task is scheduled to start. */
		startDateTime?:
			| MicrosoftTodoMicrosoftGraphDateTimeTimeZoneInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		status?: MicrosoftTodoMicrosoftGraphTaskStatusInput;
		linkedResources?: Array<{
			applicationName: string;
			displayName: string;
			externalId?: string;
			webUrl: string;
		}>;
	};
	'tasks.delete': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** ETag */
		ifMatch?: string;
	};
	'tasks.deleteForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** ETag */
		ifMatch?: string;
	};
	'tasks.delta': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'tasks.deltaForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'tasks.get': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'tasks.getForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
	};
	'tasks.list': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'tasks.listForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** Show only the first n items */
		top?: number;
		/** Skip the first n items */
		skip?: number;
		/** Search items by search phrases */
		search?: string;
		/** Filter items by property values */
		filter?: string;
		/** Include count of items */
		count?: boolean;
		/** Order items by property values */
		orderby?: Array<string>;
		/** Select properties to be returned */
		select?: Array<string>;
		/** Expand related entities */
		expand?: Array<string>;
		/** Pass the @odata.nextLink returned by this collection to continue the same request. */
		nextLink?: string;
	};
	'tasks.update': {
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** A brief description of the task. */
		title?: string | null;
		/** The task body that typically contains information about the task. */
		body?:
			| MicrosoftTodoMicrosoftGraphItemBodyInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		/** The categories associated with the task. Each category corresponds to the displayName property of an outlookCategory that the user has defined. */
		categories?: Array<string | null>;
		/** The date and time in the specified time zone that the task was finished. */
		completedDateTime?:
			| MicrosoftTodoMicrosoftGraphDateTimeTimeZoneInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		/** The date and time in the specified time zone that the task is to be finished. */
		dueDateTime?:
			| MicrosoftTodoMicrosoftGraphDateTimeTimeZoneInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		importance?: MicrosoftTodoMicrosoftGraphImportanceInput;
		/** Set to true if an alert is set to remind the user of the task. */
		isReminderOn?: boolean;
		/** The recurrence pattern for the task. */
		recurrence?:
			| MicrosoftTodoMicrosoftGraphPatternedRecurrenceInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		/** The date and time in the specified time zone for a reminder alert of the task to occur. */
		reminderDateTime?:
			| MicrosoftTodoMicrosoftGraphDateTimeTimeZoneInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		/** The date and time in the specified time zone at which the task is scheduled to start. */
		startDateTime?:
			| MicrosoftTodoMicrosoftGraphDateTimeTimeZoneInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		status?: MicrosoftTodoMicrosoftGraphTaskStatusInput;
	};
	'tasks.updateForUser': {
		/** The unique identifier of user */
		userId: string;
		/** The unique identifier of todoTaskList */
		todoTaskListId: string;
		/** The unique identifier of todoTask */
		todoTaskId: string;
		/** A brief description of the task. */
		title?: string | null;
		/** The task body that typically contains information about the task. */
		body?:
			| MicrosoftTodoMicrosoftGraphItemBodyInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		/** The categories associated with the task. Each category corresponds to the displayName property of an outlookCategory that the user has defined. */
		categories?: Array<string | null>;
		/** The date and time in the specified time zone that the task was finished. */
		completedDateTime?:
			| MicrosoftTodoMicrosoftGraphDateTimeTimeZoneInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		/** The date and time in the specified time zone that the task is to be finished. */
		dueDateTime?:
			| MicrosoftTodoMicrosoftGraphDateTimeTimeZoneInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		importance?: MicrosoftTodoMicrosoftGraphImportanceInput;
		/** Set to true if an alert is set to remind the user of the task. */
		isReminderOn?: boolean;
		/** The recurrence pattern for the task. */
		recurrence?:
			| MicrosoftTodoMicrosoftGraphPatternedRecurrenceInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		/** The date and time in the specified time zone for a reminder alert of the task to occur. */
		reminderDateTime?:
			| MicrosoftTodoMicrosoftGraphDateTimeTimeZoneInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		/** The date and time in the specified time zone at which the task is scheduled to start. */
		startDateTime?:
			| MicrosoftTodoMicrosoftGraphDateTimeTimeZoneInput
			| Record<string, MicrosoftTodoJsonValue>
			| null;
		status?: MicrosoftTodoMicrosoftGraphTaskStatusInput;
	};
};

export type MicrosoftTodoOperationOutputs = {
	'attachments.create': MicrosoftTodoMicrosoftGraphAttachmentBase;
	'attachments.createForUser': MicrosoftTodoMicrosoftGraphAttachmentBase;
	'attachments.createUploadSession':
		| MicrosoftTodoMicrosoftGraphUploadSession
		| Record<string, MicrosoftTodoJsonValue>
		| null;
	'attachments.createUploadSessionForUser':
		| MicrosoftTodoMicrosoftGraphUploadSession
		| Record<string, MicrosoftTodoJsonValue>
		| null;
	'attachments.delete': {
		/** MicrosoftTodo accepted the call; it answered with no body. */
		success: true;
	};
	'attachments.deleteForUser': {
		/** MicrosoftTodo accepted the call; it answered with no body. */
		success: true;
	};
	'attachments.download': FileOutput;
	'attachments.downloadForUser': FileOutput;
	'attachments.get': MicrosoftTodoMicrosoftGraphAttachmentBase;
	'attachments.getForUser': MicrosoftTodoMicrosoftGraphAttachmentBase;
	'attachments.list': MicrosoftTodoMicrosoftGraphAttachmentBaseCollectionResponse;
	'attachments.listForUser': MicrosoftTodoMicrosoftGraphAttachmentBaseCollectionResponse;
	'checklistItems.create': MicrosoftTodoMicrosoftGraphChecklistItem;
	'checklistItems.createForUser': MicrosoftTodoMicrosoftGraphChecklistItem;
	'checklistItems.delete': {
		/** MicrosoftTodo accepted the call; it answered with no body. */
		success: true;
	};
	'checklistItems.deleteForUser': {
		/** MicrosoftTodo accepted the call; it answered with no body. */
		success: true;
	};
	'checklistItems.get': MicrosoftTodoMicrosoftGraphChecklistItem;
	'checklistItems.getForUser': MicrosoftTodoMicrosoftGraphChecklistItem;
	'checklistItems.list': MicrosoftTodoMicrosoftGraphChecklistItemCollectionResponse;
	'checklistItems.listForUser': MicrosoftTodoMicrosoftGraphChecklistItemCollectionResponse;
	'checklistItems.update': MicrosoftTodoMicrosoftGraphChecklistItem;
	'checklistItems.updateForUser': MicrosoftTodoMicrosoftGraphChecklistItem;
	'linkedResources.create': MicrosoftTodoMicrosoftGraphLinkedResource;
	'linkedResources.createForUser': MicrosoftTodoMicrosoftGraphLinkedResource;
	'linkedResources.delete': {
		/** MicrosoftTodo accepted the call; it answered with no body. */
		success: true;
	};
	'linkedResources.deleteForUser': {
		/** MicrosoftTodo accepted the call; it answered with no body. */
		success: true;
	};
	'linkedResources.get': MicrosoftTodoMicrosoftGraphLinkedResource;
	'linkedResources.getForUser': MicrosoftTodoMicrosoftGraphLinkedResource;
	'linkedResources.list': MicrosoftTodoMicrosoftGraphLinkedResourceCollectionResponse;
	'linkedResources.listForUser': MicrosoftTodoMicrosoftGraphLinkedResourceCollectionResponse;
	'linkedResources.update': MicrosoftTodoMicrosoftGraphLinkedResource;
	'linkedResources.updateForUser': MicrosoftTodoMicrosoftGraphLinkedResource;
	'lists.create': MicrosoftTodoMicrosoftGraphTodoTaskList;
	'lists.createForUser': MicrosoftTodoMicrosoftGraphTodoTaskList;
	'lists.delete': {
		/** MicrosoftTodo accepted the call; it answered with no body. */
		success: true;
	};
	'lists.deleteForUser': {
		/** MicrosoftTodo accepted the call; it answered with no body. */
		success: true;
	};
	'lists.delta': MicrosoftTodoBaseDeltaFunctionResponse & {
		value?: Array<MicrosoftTodoMicrosoftGraphTodoTaskList> | null;
	};
	'lists.deltaForUser': MicrosoftTodoBaseDeltaFunctionResponse & {
		value?: Array<MicrosoftTodoMicrosoftGraphTodoTaskList> | null;
	};
	'lists.get': MicrosoftTodoMicrosoftGraphTodoTaskList;
	'lists.getForUser': MicrosoftTodoMicrosoftGraphTodoTaskList;
	'lists.list': MicrosoftTodoMicrosoftGraphTodoTaskListCollectionResponse;
	'lists.listForUser': MicrosoftTodoMicrosoftGraphTodoTaskListCollectionResponse;
	'lists.update': MicrosoftTodoMicrosoftGraphTodoTaskList;
	'lists.updateForUser': MicrosoftTodoMicrosoftGraphTodoTaskList;
	'tasks.create': MicrosoftTodoMicrosoftGraphTodoTask;
	'tasks.createForUser': MicrosoftTodoMicrosoftGraphTodoTask;
	'tasks.delete': {
		/** MicrosoftTodo accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.deleteForUser': {
		/** MicrosoftTodo accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.delta': MicrosoftTodoBaseDeltaFunctionResponse & {
		value?: Array<MicrosoftTodoMicrosoftGraphTodoTask> | null;
	};
	'tasks.deltaForUser': MicrosoftTodoBaseDeltaFunctionResponse & {
		value?: Array<MicrosoftTodoMicrosoftGraphTodoTask> | null;
	};
	'tasks.get': MicrosoftTodoMicrosoftGraphTodoTask;
	'tasks.getForUser': MicrosoftTodoMicrosoftGraphTodoTask;
	'tasks.list': MicrosoftTodoMicrosoftGraphTodoTaskCollectionResponse;
	'tasks.listForUser': MicrosoftTodoMicrosoftGraphTodoTaskCollectionResponse;
	'tasks.update': MicrosoftTodoMicrosoftGraphTodoTask;
	'tasks.updateForUser': MicrosoftTodoMicrosoftGraphTodoTask;
};
