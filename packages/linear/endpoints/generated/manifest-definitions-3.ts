// Generated from linear/linear@63a5eabc37c5 (packages/sdk/src/schema.graphql, 2026-12-02). Run the Linear generator to update.
// Entries are LinearJsonSchema values; manifest.ts reads them (generated.test.ts checks every one).
export const definitionData3: Record<string, () => unknown> = {
	Notification: () => ({
		type: 'object',
		properties: {
			__typename: { type: 'string', description: 'The concrete type.' },
			actor: {
				$ref: 'UserSummary',
				description:
					'The user that caused the notification. Null if the notification was triggered by a non-user actor such as an integration, external user, or system event.',
			},
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			botActor: {
				$ref: 'ActorBotSummary',
				description: 'The bot that caused the notification.',
			},
			category: {
				$ref: 'NotificationCategory',
				description: 'The category of the notification.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			emailedAt: {
				type: 'string',
				description:
					'The time at which an email reminder for this notification was sent to the user. Null if no email reminder has been sent.',
			},
			externalUserActor: {
				$ref: 'ExternalUserSummary',
				description:
					'The external user that caused the notification. Populated when the notification was triggered by an external user (e.g., a commenter from a connected integration like Slack or GitHub) rather than a Linear workspace member.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			readAt: {
				type: 'string',
				description:
					'The time at which the user marked the notification as read. Null if the notification is unread.',
			},
			snoozedUntilAt: {
				type: 'string',
				description:
					"The time until which a notification is snoozed. After this time, the notification reappears in the user's inbox. Null if the notification is not currently snoozed.",
			},
			type: {
				type: 'string',
				description:
					'Notification type. Determines the kind of event that triggered this notification and which associated entity fields will be populated.',
			},
			unsnoozedAt: {
				type: 'string',
				description:
					'The time at which a notification was unsnoozed. Null if the notification has not been unsnoozed.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			user: {
				$ref: 'UserSummary',
				description: 'The recipient user of this notification.',
			},
		},
		description:
			'An activity notification sent to a workspace member. Its concrete type identifies the related entity, while type identifies the event that occurred. Read, snooze, and archive states belong to the recipient. The inbox can group several related notifications into one item.',
	}),
	NotificationArchivePayload: () => ({
		type: 'object',
		properties: {
			entity: {
				$ref: 'Notification',
				description:
					"The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result.",
			},
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of archiving or restoring a resource.',
	}),
	NotificationBatchActionPayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			notifications: {
				type: 'array',
				items: { $ref: 'Notification' },
				description:
					'The notifications that were updated by the batch operation.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description:
			'Return type for batch notification mutations that operate on multiple notifications at once.',
	}),
	NotificationCategory: () => ({
		type: 'string',
		enum: [
			'appsAndIntegrations',
			'assignments',
			'billing',
			'commentsAndReplies',
			'customers',
			'documentChanges',
			'feed',
			'loops',
			'mentions',
			'postsAndUpdates',
			'reactions',
			'reminders',
			'reviews',
			'statusChanges',
			'subscriptions',
			'system',
			'triage',
		],
		description: 'The categories of notifications a user can subscribe to.',
	}),
	NotificationCategoryPreferencesInput: () => ({
		type: 'object',
		properties: {
			appsAndIntegrations: {
				$ref: 'PartialNotificationChannelPreferencesInput',
				description:
					'The preferences for notifications about apps and integrations.',
			},
			assignments: {
				$ref: 'PartialNotificationChannelPreferencesInput',
				description: 'The preferences for notifications about assignments.',
			},
			billing: {
				$ref: 'PartialNotificationChannelPreferencesInput',
				description: 'The preferences for billing notifications.',
			},
			commentsAndReplies: {
				$ref: 'PartialNotificationChannelPreferencesInput',
				description:
					'The preferences for notifications about comments and replies.',
			},
			customers: {
				$ref: 'PartialNotificationChannelPreferencesInput',
				description: 'The preferences for notifications about customers.',
			},
			documentChanges: {
				$ref: 'PartialNotificationChannelPreferencesInput',
				description:
					'The preferences for notifications about document changes.',
			},
			feed: {
				$ref: 'PartialNotificationChannelPreferencesInput',
				description: 'The preferences for notifications about feed summaries.',
			},
			loops: {
				$ref: 'PartialNotificationChannelPreferencesInput',
				description: 'The preferences for notifications about loops.',
			},
			mentions: {
				$ref: 'PartialNotificationChannelPreferencesInput',
				description: 'The preferences for notifications about mentions.',
			},
			postsAndUpdates: {
				$ref: 'PartialNotificationChannelPreferencesInput',
				description:
					'The preferences for notifications about posts and updates.',
			},
			reactions: {
				$ref: 'PartialNotificationChannelPreferencesInput',
				description: 'The preferences for notifications about reactions.',
			},
			reminders: {
				$ref: 'PartialNotificationChannelPreferencesInput',
				description: 'The preferences for notifications about reminders.',
			},
			reviews: {
				$ref: 'PartialNotificationChannelPreferencesInput',
				description: 'The preferences for notifications about reviews.',
			},
			statusChanges: {
				$ref: 'PartialNotificationChannelPreferencesInput',
				description: 'The preferences for notifications about status changes.',
			},
			subscriptions: {
				$ref: 'PartialNotificationChannelPreferencesInput',
				description: 'The preferences for notifications about subscriptions.',
			},
			triage: {
				$ref: 'PartialNotificationChannelPreferencesInput',
				description: 'The preferences for notifications about triage.',
			},
		},
		additionalProperties: false,
		description:
			'The notification categories and channels to change. Only supplied channel values are updated; omitted categories and channels keep their saved settings. Channel-wide preferences can still prevent delivery for an enabled category.',
	}),
	NotificationChannel: () => ({
		type: 'string',
		enum: ['desktop', 'email', 'mobile', 'slack'],
		description: 'The delivery channels a user can receive notifications in.',
	}),
	NotificationChannelPreferencesSummary: () => ({
		type: 'object',
		properties: {
			desktop: {
				type: 'boolean',
				description: 'Whether notifications are currently enabled for desktop.',
			},
			email: {
				type: 'boolean',
				description: 'Whether notifications are currently enabled for email.',
			},
			mobile: {
				type: 'boolean',
				description: 'Whether notifications are currently enabled for mobile.',
			},
			slack: {
				type: 'boolean',
				description: 'Whether notifications are currently enabled for Slack.',
			},
		},
		description:
			'Whether each delivery channel is enabled. A notification also needs its category enabled for that channel.',
	}),
	NotificationConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'Notification' },
				description:
					'The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction.',
			},
			pageInfo: {
				$ref: 'PageInfo',
				description:
					'Cursors and availability of pages before and after this one.',
			},
		},
		description:
			'A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size.',
	}),
	NotificationDeliveryPreferencesChannelInput: () => ({
		type: 'object',
		properties: {
			schedule: {
				$ref: 'NotificationDeliveryPreferencesScheduleInput',
				description: 'The schedule for notifications on this channel.',
			},
		},
		additionalProperties: false,
		description:
			'Delivery timing for a notification channel. A schedule limits when delivery is allowed; notificationChannelPreferences controls whether the channel is enabled.',
	}),
	NotificationDeliveryPreferencesDayInput: () => ({
		type: 'object',
		properties: {
			end: {
				type: 'string',
				description:
					'End of the delivery window in 24-hour HH:MM format. Requires start; 23:59 includes the rest of the day.',
			},
			start: {
				type: 'string',
				description:
					'Start of the delivery window in 24-hour HH:MM format, such as 09:00. Requires end and must be earlier than it.',
			},
		},
		additionalProperties: false,
		description:
			"Notification delivery window for one day, in the user's time zone. An empty object disables delivery for that day.",
	}),
	NotificationDeliveryPreferencesInput: () => ({
		type: 'object',
		properties: {
			mobile: {
				$ref: 'NotificationDeliveryPreferencesChannelInput',
				description: 'The delivery preferences for the mobile channel.',
			},
		},
		additionalProperties: false,
		description:
			'Mobile notification delivery preferences. Other channels do not support delivery schedules.',
	}),
	NotificationDeliveryPreferencesScheduleInput: () => ({
		type: 'object',
		properties: {
			disabled: {
				type: 'boolean',
				description:
					'Whether the entire delivery schedule is disabled. When true, notifications are delivered at any time regardless of the per-day settings.',
			},
			friday: {
				$ref: 'NotificationDeliveryPreferencesDayInput',
				description: 'Delivery preferences for Friday.',
			},
			monday: {
				$ref: 'NotificationDeliveryPreferencesDayInput',
				description: 'Delivery preferences for Monday.',
			},
			saturday: {
				$ref: 'NotificationDeliveryPreferencesDayInput',
				description: 'Delivery preferences for Saturday.',
			},
			sunday: {
				$ref: 'NotificationDeliveryPreferencesDayInput',
				description: 'Delivery preferences for Sunday.',
			},
			thursday: {
				$ref: 'NotificationDeliveryPreferencesDayInput',
				description: 'Delivery preferences for Thursday.',
			},
			tuesday: {
				$ref: 'NotificationDeliveryPreferencesDayInput',
				description: 'Delivery preferences for Tuesday.',
			},
			wednesday: {
				$ref: 'NotificationDeliveryPreferencesDayInput',
				description: 'Delivery preferences for Wednesday.',
			},
		},
		required: [
			'friday',
			'monday',
			'saturday',
			'sunday',
			'thursday',
			'tuesday',
			'wednesday',
		],
		additionalProperties: false,
		description:
			'A weekly mobile notification schedule in your user time zone. Supply all seven days, using an empty object for days without delivery. Days with delivery must use the same start and end times. Set disabled to true to allow delivery at any time.',
	}),
	NotificationEntityInput: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					'A notification UUID identifying the group of related notifications to change.',
			},
			initiativeId: {
				type: 'string',
				description: 'The id of the initiative related to the notification.',
			},
			initiativeUpdateId: {
				type: 'string',
				description:
					'The id of the initiative update related to the notification.',
			},
			issueId: {
				type: 'string',
				description: 'The id of the issue related to the notification.',
			},
			oauthClientApprovalId: {
				type: 'string',
				description:
					'The id of the OAuth client approval related to the notification.',
			},
			projectId: {
				type: 'string',
				description:
					'[DEPRECATED] The id of the project related to the notification.',
			},
			projectUpdateId: {
				type: 'string',
				description:
					'The id of the project update related to the notification.',
			},
		},
		additionalProperties: false,
		description:
			'Identifies a specific entity whose related notifications should be targeted by a batch operation. Exactly one entity identifier should be provided.',
	}),
	NotificationFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'NotificationFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			archivedAt: {
				$ref: 'DateComparator',
				description: 'Comparator for the archived at date.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			or: {
				type: 'array',
				items: { $ref: 'NotificationFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			subscriptionType: {
				$ref: 'NotificationSubscriptionTypeComparator',
				description:
					'The reason the recipient received the notification, such as being assigned, mentioned, or subscribed. This is separate from the event type.',
			},
			type: {
				$ref: 'StringComparator',
				description:
					'The event type that generated the notification, such as issueCreated or issueStatusChanged.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters notifications by event type, subscription reason, or archive date. Supplied conditions must match together; use and and or to combine nested filters.',
	}),
	NotificationPayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			notification: {
				$ref: 'Notification',
				description: 'The notification that was updated.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'Return type for notification mutations.',
	}),
	NotificationSubscription: () => ({
		type: 'object',
		properties: {
			__typename: { type: 'string', description: 'The concrete type.' },
			active: {
				type: 'boolean',
				description:
					'Whether the subscription is active. When inactive, no notifications are generated from this subscription even though it still exists.',
			},
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			contextViewType: {
				$ref: 'ContextViewType',
				description:
					'The type of contextual view (e.g., active issues, backlog) that further scopes a team notification subscription. Null if the subscription is not associated with a specific view type.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			customView: {
				$ref: 'CustomViewSummary',
				description:
					'The custom view that this notification subscription is scoped to. Null if the subscription targets a different entity type.',
			},
			customer: {
				$ref: 'CustomerSummary',
				description:
					'The customer that this notification subscription is scoped to. Null if the subscription targets a different entity type.',
			},
			cycle: {
				$ref: 'CycleSummary',
				description:
					'The cycle that this notification subscription is scoped to. Null if the subscription targets a different entity type.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			includeSubInitiativeUpdates: {
				type: 'boolean',
				description:
					'Whether initiative update notifications also include updates from sub-initiatives. Applies only when initiative updates are enabled and the workspace supports sub-initiatives.',
			},
			initiative: {
				$ref: 'InitiativeSummary',
				description:
					'The initiative that this notification subscription is scoped to. Null if the subscription targets a different entity type.',
			},
			label: {
				$ref: 'IssueLabelSummary',
				description:
					'The issue label that this notification subscription is scoped to. Null if the subscription targets a different entity type.',
			},
			project: {
				$ref: 'ProjectSummary',
				description:
					'The project that this notification subscription is scoped to. Null if the subscription targets a different entity type.',
			},
			subscriber: {
				$ref: 'UserSummary',
				description:
					'The user who will receive notifications from this subscription.',
			},
			team: {
				$ref: 'TeamSummary',
				description:
					'The team that this notification subscription is scoped to. Null if the subscription targets a different entity type.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			user: {
				$ref: 'UserSummary',
				description:
					'The user that this notification subscription is scoped to, for user-specific view subscriptions. Null if the subscription targets a different entity type.',
			},
			userContextViewType: {
				$ref: 'UserContextViewType',
				description:
					'The type of user-specific view that further scopes a user notification subscription. Null if the subscription is not associated with a user view type.',
			},
		},
		description:
			'A user’s subscription to events for one entity or view. Matching events can generate notifications while the subscription is active; the user’s notification preferences control how those notifications are delivered. The concrete subscription type identifies its target.',
	}),
	NotificationSubscriptionConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'NotificationSubscription' },
				description:
					'The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction.',
			},
			pageInfo: {
				$ref: 'PageInfo',
				description:
					'Cursors and availability of pages before and after this one.',
			},
		},
		description:
			'A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size.',
	}),
	NotificationSubscriptionCreateInput: () => ({
		type: 'object',
		properties: {
			active: {
				type: 'boolean',
				description:
					'Accepted for compatibility but ignored at creation. New subscriptions are active; use notificationSubscriptionUpdate to pause one.',
			},
			contextViewType: {
				$ref: 'ContextViewType',
				description:
					'The team view whose issues to follow, such as active issues or backlog. Requires teamId. Omit to subscribe without limiting the team to a particular view.',
			},
			customViewId: {
				type: 'string',
				description: 'The identifier of the custom view to subscribe to.',
			},
			customerId: {
				type: 'string',
				description: 'The identifier of the customer to subscribe to.',
			},
			cycleId: {
				type: 'string',
				description: 'The identifier of the cycle to subscribe to.',
			},
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			includeSubInitiativeUpdates: {
				type: 'boolean',
				description:
					'Whether to include updates from sub-initiatives. Defaults to false. Enabling it requires initiativeId and a plan that supports sub-initiatives.',
			},
			initiativeId: {
				type: 'string',
				description: 'The identifier of the initiative to subscribe to.',
			},
			labelId: {
				type: 'string',
				description: 'The identifier of the label to subscribe to.',
			},
			notificationSubscriptionTypes: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The nonempty list of event type names to subscribe to. Values must be distinct supported subscription event types, such as issueCreated or issueStatusChanged.',
			},
			projectId: {
				type: 'string',
				description: 'The identifier of the project to subscribe to.',
			},
			teamId: {
				type: 'string',
				description: 'The identifier of the team to subscribe to.',
			},
			userContextViewType: {
				$ref: 'UserContextViewType',
				description: 'User view to subscribe to. Required with userId.',
			},
			userId: {
				type: 'string',
				description: 'The identifier of the user to subscribe to.',
			},
		},
		additionalProperties: false,
		description:
			'Input for creating a notification subscription. Exactly one target entity (customer, custom view, cycle, initiative, label, project, team, or user) must be specified along with the notification types to subscribe to.',
	}),
	NotificationSubscriptionPayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			notificationSubscription: {
				$ref: 'NotificationSubscription',
				description:
					'The notification subscription that was created or updated. This controls which notifications the user receives for the associated entity.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of a notification subscription mutation.',
	}),
	NotificationSubscriptionType: () => ({
		type: 'string',
		enum: [
			'customView',
			'customer',
			'cycle',
			'document',
			'initiative',
			'issue',
			'label',
			'oauthClientApproval',
			'project',
			'pullRequest',
			'team',
			'user',
			'workflowDefinition',
		],
		description:
			'The delivery target type that caused a notification to be sent.',
	}),
	NotificationSubscriptionTypeComparator: () => ({
		type: 'object',
		properties: {
			eq: {
				$ref: 'NotificationSubscriptionType',
				description: 'Matches the given value.',
			},
			in: {
				type: 'array',
				items: { $ref: 'NotificationSubscriptionType' },
				description:
					'Values to include in the match. For scalar comparisons, matches any listed value. An empty list matches nothing.',
			},
			neq: {
				$ref: 'NotificationSubscriptionType',
				description: 'Excludes the given value.',
			},
			nin: {
				type: 'array',
				items: { $ref: 'NotificationSubscriptionType' },
				description:
					'Values to exclude from the match. For scalar comparisons, an empty list adds no restriction.',
			},
		},
		additionalProperties: false,
		description: 'Comparator for notification subscription type.',
	}),
	NotificationSubscriptionUpdateInput: () => ({
		type: 'object',
		properties: {
			active: {
				type: 'boolean',
				description: 'Whether the subscription is active.',
			},
			includeSubInitiativeUpdates: {
				type: 'boolean',
				description:
					'Whether to include updates from sub-initiatives. Enabling it requires an initiative subscription and a plan that supports sub-initiatives.',
			},
			notificationSubscriptionTypes: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The specific notification event types the subscriber wants to receive. Replaces all previously configured types.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to your subscription’s event types, active state, or inclusion of sub-initiative updates. Omitted fields stay unchanged. The target entity and view cannot be changed.',
	}),
	NotificationUpdateInput: () => ({
		type: 'object',
		properties: {
			initiativeUpdateId: {
				type: 'string',
				description:
					'The id of the initiative update related to the notification.',
			},
			projectUpdateId: {
				type: 'string',
				description:
					'The id of the project update related to the notification.',
			},
			readAt: {
				type: 'string',
				description:
					'The time the notification was read. Null marks it unread.',
			},
			snoozedUntilAt: {
				type: 'string',
				description:
					'Hide the notification until this time. Null removes the snooze.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to one notification. Omitted fields remain unchanged; use inboxNotificationUpdate to update the related inbox group.',
	}),
	NullableCommentFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'NullableCommentFilter' },
				description:
					'Conditions that the comment must all match. These are combined with the other fields in this filter.',
			},
			body: {
				$ref: 'StringComparator',
				description:
					'Conditions on the stored comment body text. This filters the comment itself, not its quoted text or replies.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			documentContent: {
				$ref: 'NullableDocumentContentFilter',
				description:
					'Conditions on the rich-text content being discussed, such as a document body or issue description. Use its issue or document filter to choose the enclosing resource.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			initiative: {
				$ref: 'NullableInitiativeFilter',
				description: "Filters that the comment's initiative must satisfy.",
			},
			initiativeUpdate: {
				$ref: 'NullableInitiativeUpdateFilter',
				description:
					'Conditions on the initiative update being discussed. Use null: false to select comments on initiative updates.',
			},
			issue: {
				$ref: 'NullableIssueFilter',
				description:
					'Conditions on the issue directly associated with the comment. Use documentContent to filter comments attached to an issue’s description content instead.',
			},
			needs: {
				$ref: 'CustomerNeedCollectionFilter',
				description:
					'Conditions on customer requests linked to the comment. Use some to require a matching request or length to count linked requests.',
			},
			null: {
				type: 'boolean',
				description:
					'Use true to match an unset comment relation, or false to require it to be set. Omit this field when you only want to test the related record’s properties.',
			},
			or: {
				type: 'array',
				items: { $ref: 'NullableCommentFilter' },
				description:
					'Alternative conditions; the comment must match at least one. Other fields at this level must still match. An empty list adds no condition.',
			},
			parent: {
				$ref: 'NullableCommentFilter',
				description:
					'Conditions on the thread’s root comment. Use null: true to return root comments, or null: false to return replies. An ID condition selects replies in one thread.',
			},
			project: {
				$ref: 'NullableProjectFilter',
				description: "Filters that the comment's project must satisfy.",
			},
			projectUpdate: {
				$ref: 'NullableProjectUpdateFilter',
				description:
					'Conditions on the project update being discussed. Use null: false to select comments on project updates.',
			},
			reactions: {
				$ref: 'ReactionCollectionFilter',
				description:
					'Conditions on the comment’s emoji reactions. Use some with an emoji condition to find comments that received that reaction, or length to test the total reaction count.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
			user: {
				$ref: 'UserFilter',
				description:
					'Conditions on the user recorded as the comment’s author. This does not match an app’s separate display attribution.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions on an optional comment relation. Use null to test whether the relation is set, or supply comment fields to filter the related record. Combine conditions with `and` or `or`.',
	}),
	NullableCustomerFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'NullableCustomerFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			domains: {
				$ref: 'StringArrayComparator',
				description: "Comparator for the customer's domains.",
			},
			externalIds: {
				$ref: 'StringArrayComparator',
				description: "Comparator for the customer's external IDs.",
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the customer name.',
			},
			needs: {
				$ref: 'CustomerNeedCollectionFilter',
				description: "Filters that the customer's needs must satisfy.",
			},
			null: {
				type: 'boolean',
				description:
					'True matches a missing relation; false requires a relation to be set. A direct null: true condition takes precedence over other property conditions in this filter.',
			},
			or: {
				type: 'array',
				items: { $ref: 'NullableCustomerFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			owner: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the customer owner must satisfy.',
			},
			revenue: {
				$ref: 'NumberComparator',
				description: 'Comparator for the customer generated revenue.',
			},
			size: {
				$ref: 'NumberComparator',
				description: 'Comparator for the customer size.',
			},
			slackChannelId: {
				$ref: 'StringComparator',
				description: 'Comparator for the customer slack channel ID.',
			},
			status: {
				$ref: 'CustomerStatusFilter',
				description: "Filters that the customer's status must satisfy.",
			},
			tier: {
				$ref: 'CustomerTierFilter',
				description: "Filters that the customer's tier must satisfy.",
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters an optional relation to customers. Use null to test whether the relation is set, or supply property conditions to filter the related object.',
	}),
	NullableCycleFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'NullableCycleFilter' },
				description:
					'Conditions that the cycle must all match. These are combined with the other fields in this filter.',
			},
			completedAt: {
				$ref: 'DateComparator',
				description:
					'Conditions on the time the cycle was closed. This is distinct from its scheduled end time.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			endsAt: {
				$ref: 'DateComparator',
				description:
					'Conditions on the cycle’s end time, which can change when a cycle is completed early.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			inheritedFromId: {
				$ref: 'IDComparator',
				description: 'Comparator for the inherited cycle ID.',
			},
			isActive: {
				$ref: 'BooleanComparator',
				description:
					'Whether the current time falls within the cycle’s start and end times. Use team to restrict the result to one team’s schedule.',
			},
			isFuture: {
				$ref: 'BooleanComparator',
				description:
					'Whether the cycle’s start time is in the future. This can match several upcoming cycles; use isNext for only the next one per team.',
			},
			isInCooldown: {
				$ref: 'BooleanComparator',
				description:
					'Whether the cycle has completed and its next numbered cycle has not started yet. This identifies the completed cycle during the team’s gap between cycles.',
			},
			isNext: {
				$ref: 'BooleanComparator',
				description:
					'Whether this is the team’s next upcoming, uncompleted and unarchived cycle. Combine with team to select one team’s next cycle.',
			},
			isPast: {
				$ref: 'BooleanComparator',
				description:
					'Whether the cycle’s end time has passed. This is independent of whether its completion step has run.',
			},
			isPrevious: {
				$ref: 'BooleanComparator',
				description:
					'Whether this is the team’s most recently completed, unarchived cycle. A past end time alone does not make a cycle the previous one.',
			},
			issues: {
				$ref: 'IssueCollectionFilter',
				description: 'Filters that the cycles issues must satisfy.',
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the cycle name.',
			},
			null: {
				type: 'boolean',
				description:
					'Use true to match an unset cycle relation, or false to require it to be set. Omit this field when you only want to test the related record’s properties.',
			},
			number: {
				$ref: 'NumberComparator',
				description:
					'Conditions on the positive cycle number within a team. Combine with team when you need a specific cycle, since different teams can have the same number.',
			},
			or: {
				type: 'array',
				items: { $ref: 'NullableCycleFilter' },
				description:
					'Alternative conditions; the cycle must match at least one. Other fields at this level must still match. An empty list adds no condition.',
			},
			startsAt: {
				$ref: 'DateComparator',
				description: 'Conditions on the cycle’s scheduled start time.',
			},
			team: {
				$ref: 'TeamFilter',
				description: 'Filters that the cycles team must satisfy.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions on an optional cycle relation. Use null to test whether the relation is set, or supply cycle fields to filter the related record. Combine conditions with `and` or `or`.',
	}),
	NullableDateComparator: () => ({
		type: 'object',
		properties: {
			eq: { type: 'string', description: 'Matches the given value.' },
			gt: {
				type: 'string',
				description: 'Matches values greater than the given value.',
			},
			gte: {
				type: 'string',
				description: 'Matches values greater than or equal to the given value.',
			},
			in: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Matches any value in the list. An empty list matches nothing.',
			},
			lt: {
				type: 'string',
				description: 'Matches values less than the given value.',
			},
			lte: {
				type: 'string',
				description: 'Matches values less than or equal to the given value.',
			},
			neq: { type: 'string', description: 'Excludes the given value.' },
			nin: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Excludes every value in the list, and includes null. An empty list adds no restriction.',
			},
			null: {
				type: 'boolean',
				description:
					'Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute.',
			},
			timezone: {
				type: 'string',
				description:
					'Timezone for calendar dates. Saved views use one timezone for all date filters.',
			},
			today: {
				type: 'boolean',
				description:
					"Matches today's calendar day, or its complement when false. Uses timezone, defaulting to UTC.",
			},
		},
		additionalProperties: false,
		description:
			'Compares optional timestamps at millisecond precision. Accepts ISO 8601 timestamps or durations relative to when the filter runs, such as `-P7D`. Combine `gte` and `lt` for a time window. Use `{ null: true }` for missing timestamps; `nin` also includes missing values, while `neq` and range comparisons do not.',
	}),
	NullableDocumentContentFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'NullableDocumentContentFilter' },
				description:
					'Conditions that the document content must all match. These are combined with the other fields in this filter.',
			},
			content: {
				$ref: 'NullableStringComparator',
				description:
					'Conditions on the stored document text, such as a document body or issue description. This does not search titles or comments.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			document: {
				$ref: 'DocumentFilter',
				description:
					'Conditions on the document whose body this content stores.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			initiative: {
				$ref: 'InitiativeFilter',
				description:
					'Conditions on the initiative whose description this content stores.',
			},
			issue: {
				$ref: 'IssueFilter',
				description:
					'Conditions on the issue whose description this content stores.',
			},
			null: {
				type: 'boolean',
				description:
					'Use true to match an unset document content relation, or false to require it to be set. Omit this field when you only want to test the related record’s properties.',
			},
			or: {
				type: 'array',
				items: { $ref: 'NullableDocumentContentFilter' },
				description:
					'Alternative conditions; the document content must match at least one. Other fields at this level must still match. An empty list adds no condition.',
			},
			project: {
				$ref: 'ProjectFilter',
				description:
					'Conditions on the project whose description this content stores.',
			},
			projectMilestone: {
				$ref: 'ProjectMilestoneFilter',
				description:
					'Conditions on the project milestone whose description this content stores.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions on an optional document content relation. Use null to test whether the relation is set, or supply document content fields to filter the related record. Combine conditions with `and` or `or`.',
	}),
	NullableDocumentFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'NullableDocumentFilter' },
				description:
					'Conditions that the document must all match. These are combined with the other fields in this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'UserFilter',
				description:
					'Conditions on the user who created the document, independent of its current owner.',
			},
			cycle: {
				$ref: 'CycleFilter',
				description: 'Conditions on the cycle that contains the document.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			initiative: {
				$ref: 'InitiativeFilter',
				description: 'Conditions on the initiative that contains the document.',
			},
			issue: {
				$ref: 'IssueFilter',
				description:
					'Conditions on the issue that contains the document. This selects attached documents, not the issue’s own description.',
			},
			null: {
				type: 'boolean',
				description:
					'Use true to match an unset document relation, or false to require it to be set. Omit this field when you only want to test the related record’s properties.',
			},
			or: {
				type: 'array',
				items: { $ref: 'NullableDocumentFilter' },
				description:
					'Alternative conditions; the document must match at least one. Other fields at this level must still match. An empty list adds no condition.',
			},
			owner: {
				$ref: 'NullableUserFilter',
				description:
					'Conditions on the document’s owner. Use null: true for documents without an owner; ownership is separate from the creator and most recent editor.',
			},
			parentDocument: {
				$ref: 'NullableDocumentFilter',
				description:
					"Filters that the document's parent document must satisfy. Use `null: true` for documents that are not sub-documents.",
			},
			personalUser: {
				$ref: 'NullableUserFilter',
				description:
					'Filters that the user owning the personal space of a personal document must satisfy. Use `null: false` for personal documents.',
			},
			project: {
				$ref: 'ProjectFilter',
				description:
					'Conditions on the project that contains the document. This selects documents directly associated with a project, not documents attached to that project’s issues.',
			},
			release: {
				$ref: 'ReleaseFilter',
				description: 'Conditions on the release that contains the document.',
			},
			searchableContent: {
				$ref: 'ContentComparator',
				description: "Comparator for the document's searchable content.",
			},
			slugId: {
				$ref: 'StringComparator',
				description:
					'Conditions on the document’s short URL identifier. This differs from its UUID and title.',
			},
			team: {
				$ref: 'NullableTeamFilter',
				description:
					'Conditions on the team directly associated with the document. Use null: true when no team is set on the document.',
			},
			title: {
				$ref: 'StringComparator',
				description:
					'Conditions on the document title. This does not search the document’s body.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions on an optional document relation. Use null to test whether the relation is set, or supply document fields to filter the related record. Combine conditions with `and` or `or`.',
	}),
	NullableDurationComparator: () => ({
		type: 'object',
		properties: {
			eq: {
				type: ['string', 'number'],
				description: 'Matches the given value.',
			},
			gt: {
				type: ['string', 'number'],
				description: 'Matches values greater than the given value.',
			},
			gte: {
				type: ['string', 'number'],
				description: 'Matches values greater than or equal to the given value.',
			},
			in: {
				type: 'array',
				items: { type: ['string', 'number'] },
				description:
					'Matches any value in the list. An empty list matches nothing.',
			},
			lt: {
				type: ['string', 'number'],
				description: 'Matches values less than the given value.',
			},
			lte: {
				type: ['string', 'number'],
				description: 'Matches values less than or equal to the given value.',
			},
			neq: {
				type: ['string', 'number'],
				description: 'Excludes the given value.',
			},
			nin: {
				type: 'array',
				items: { type: ['string', 'number'] },
				description:
					'Excludes every value in the list, and includes null. An empty list adds no restriction.',
			},
			null: {
				type: 'boolean',
				description:
					'Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute.',
			},
		},
		additionalProperties: false,
		description:
			'Compares optional elapsed durations using ISO 8601 duration strings or numbers in milliseconds. All supplied conditions must match. Use `{ null: true }` for missing durations; `nin` also includes missing values, while `neq` and range comparisons do not.',
	}),
	NullableInitiativeFilter: () => ({
		type: 'object',
		properties: {
			activityType: {
				$ref: 'StringComparator',
				description:
					'Not supported. Initiative activity is not stored on the server, so filters that set this field are rejected.',
			},
			ancestors: {
				$ref: 'InitiativeCollectionFilter',
				description:
					'Conditions on this initiative’s parent initiatives and their ancestors. For example, some: { id: { eq: ID } } finds descendants of the specified initiative.',
			},
			and: {
				type: 'array',
				items: { $ref: 'NullableInitiativeFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			canceledAt: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the initiative canceled at date.',
			},
			completedAt: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the initiative completed at date.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the initiative creator must satisfy.',
			},
			customIdentifier: {
				$ref: 'NullableStringComparator',
				description: "Comparator for the initiative's custom identifier.",
			},
			health: {
				$ref: 'StringComparator',
				description:
					'Comparator for the initiative health: onTrack, atRisk, offTrack',
			},
			healthWithAge: {
				$ref: 'StringComparator',
				description:
					'The initiative’s health after accounting for the age of its latest update and its reminder schedule. Accepts onTrack, atRisk, offTrack, outdated, or noUpdate.',
			},
			id: {
				$ref: 'EntityIdentifierIDComparator',
				description: 'Comparator for the identifier.',
			},
			initiativeUpdates: {
				$ref: 'InitiativeUpdatesCollectionFilter',
				description:
					'Conditions on updates published directly to this initiative. Updates on sub-initiatives are not included in this collection.',
			},
			labels: {
				$ref: 'InitiativeLabelCollectionFilter',
				description: 'Filters that the initiative labels must satisfy.',
			},
			leadTeam: {
				$ref: 'NullableTeamFilter',
				description:
					'Conditions on the initiative’s own lead team. Use { null: true } to find workspace-level initiatives.',
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the initiative name.',
			},
			null: {
				type: 'boolean',
				description:
					'True matches a missing relation; false requires a relation to be set. A direct null: true condition takes precedence over other property conditions in this filter.',
			},
			or: {
				type: 'array',
				items: { $ref: 'NullableInitiativeFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			owner: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the initiative owner must satisfy.',
			},
			priority: {
				$ref: 'NullableNumberComparator',
				description: 'Comparator for the initiative priority.',
			},
			projects: {
				$ref: 'ProjectCollectionFilter',
				description:
					'Conditions on distinct accessible projects linked to this initiative or its sub-initiatives. A project linked through several sub-initiatives is counted once.',
			},
			searchableContent: {
				$ref: 'ContentComparator',
				description: "Comparator for the initiative's name and summary.",
			},
			slugId: {
				$ref: 'StringComparator',
				description: 'Comparator for the initiative slug ID.',
			},
			startedAt: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the initiative started at date.',
			},
			status: {
				$ref: 'StringComparator',
				description:
					'Comparator for the initiative status: Proposed, Planned, Active, Completed, Canceled',
			},
			targetDate: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the initiative target date.',
			},
			teams: {
				$ref: 'TeamCollectionFilter',
				description:
					'Conditions on teams contributing through projects or lead-team associations. When team initiatives are available, this also accounts for sub-initiative projects and lead teams in the initiative hierarchy. Use leadTeam to filter only the initiative’s own lead team.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters an optional relation to initiatives. Use null to test whether the relation is set, or supply property conditions to filter the related object.',
	}),
	NullableInitiativeUpdateFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'NullableInitiativeUpdateFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			initiative: {
				$ref: 'InitiativeFilter',
				description:
					'Filters that the initiative update initiative must satisfy.',
			},
			null: {
				type: 'boolean',
				description:
					'True matches a missing relation; false requires a relation to be set. A direct null: true condition takes precedence over other property conditions in this filter.',
			},
			or: {
				type: 'array',
				items: { $ref: 'NullableInitiativeUpdateFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			reactions: {
				$ref: 'ReactionCollectionFilter',
				description:
					'Filters that the initiative updates reactions must satisfy.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
			user: {
				$ref: 'UserFilter',
				description: 'Filters that the initiative update creator must satisfy.',
			},
		},
		additionalProperties: false,
		description:
			'Filters an optional relation to initiative updates. Use null to test whether the relation is set, or supply property conditions to filter the related object.',
	}),
	NullableIssueFilter: () => ({
		type: 'object',
		properties: {
			accumulatedStateUpdatedAt: {
				$ref: 'NullableDateComparator',
				description:
					"Comparator for the issue's accumulatedStateUpdatedAt date.",
			},
			activity: {
				$ref: 'ActivityCollectionFilter',
				description: "Filters that the issue's activities must satisfy.",
			},
			addedToCycleAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue joined its current cycle. Changing cycles resets this time; removing the cycle clears it.',
			},
			addedToCyclePeriod: {
				$ref: 'CyclePeriodComparator',
				description:
					'Conditions on when the issue joined its cycle. before includes the cycle’s first 24 hours; during covers the remaining time before closure, and after covers times at or after closure.',
			},
			addedToProjectAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue joined its current project. Changing projects resets this time; removing the project clears it. Issues added to a project before this time was recorded have none.',
			},
			ageTime: {
				$ref: 'NullableDurationComparator',
				description:
					"Compares the elapsed time from creation to the start of the query's database transaction. The duration is null for completed or canceled issues. Accepts ISO 8601 durations or milliseconds.",
			},
			and: {
				type: 'array',
				items: { $ref: 'NullableIssueFilter' },
				description:
					'Conditions that the issue must all match. These are combined with the other fields in this filter.',
			},
			archivedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue was archived. Also set includeArchived on the query; a filter alone does not include records excluded by the query’s archive setting.',
			},
			assignee: {
				$ref: 'NullableUserFilter',
				description:
					'Conditions on the assigned user. For example, null: true finds unassigned issues, while id: { eq: "user-uuid" } selects one assignee.',
			},
			attachments: {
				$ref: 'AttachmentCollectionFilter',
				description:
					'Conditions on the issue’s external links. For example, some with a URL or sourceType condition finds issues with at least one matching attachment.',
			},
			autoArchivedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue was automatically archived. Include archived issues in the query to find them; restoring an issue clears this value.',
			},
			autoClosedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue was automatically closed after inactivity. The value is cleared when its status changes.',
			},
			canceledAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue entered a canceled or duplicate status. The value is cleared when the issue leaves those status types.',
			},
			children: {
				$ref: 'IssueCollectionFilter',
				description:
					'Conditions on direct sub-issues. Use some for a matching child, every for all children, or length to count them. This does not search all descendants recursively.',
			},
			comments: {
				$ref: 'CommentCollectionFilter',
				description:
					'Conditions on comments linked directly to the issue, including replies. Inline comments on the issue description are linked through documentContent and are not included by this filter.',
			},
			completedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on the recorded completion time. Use null: false to require a completion time, or a date range to find issues completed during that period.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the issues creator must satisfy.',
			},
			customerCount: {
				$ref: 'NumberComparator',
				description:
					'Conditions on the number of distinct customers with active requests linked to the issue. Requests without a customer record each count separately. Supply one comparison; to apply a range, put separate customerCount conditions in and.',
			},
			customerImportantCount: {
				$ref: 'NumberComparator',
				description:
					'Conditions on the number of distinct customers with active, important requests linked to the issue. Important requests without a customer record each count separately. Supply one comparison; to apply a range, put separate customerImportantCount conditions in and.',
			},
			cycle: {
				$ref: 'NullableCycleFilter',
				description:
					'Conditions on the assigned cycle. Use null: true for issues without a cycle or whose team has cycles disabled. Use null: false to require an assigned cycle on a team with cycles enabled. Other cycle comparisons do not require cycles to be enabled.',
			},
			cycleTime: {
				$ref: 'NullableDurationComparator',
				description:
					'Compares the elapsed time from work starting to completion. The duration is null if either timestamp is missing. Accepts ISO 8601 durations or milliseconds.',
			},
			delegate: {
				$ref: 'NullableUserFilter',
				description: "Filters that the issue's delegated agent must satisfy.",
			},
			description: {
				$ref: 'NullableStringComparator',
				description:
					'Conditions on the issue’s stored description text. Use null to find issues without a stored description, or text comparisons to match its contents.',
			},
			dueDate: {
				$ref: 'NullableTimelessDateComparator',
				description:
					'Conditions on the due date, without a time of day. Use null: true for issues without a due date.',
			},
			estimate: {
				$ref: 'EstimateComparator',
				description:
					'Conditions on the stored numeric estimate in the team’s scale. Use null to find unestimated issues; zero is a separate, explicit estimate.',
			},
			hasActiveAgentSessions: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues bucketed as having active agent sessions, no closed agent pull requests, and no merged agent pull requests.',
			},
			hasBlockedByRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'Whether another issue blocks this issue, with both issues still open. A link with a closed issue counts under hasRelatedRelations instead.',
			},
			hasBlockingRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'Whether this issue blocks another issue, with both issues still open. A link with a closed issue counts under hasRelatedRelations instead.',
			},
			hasDismissedAgentSessions: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues bucketed as having all agent sessions dismissed or closed, and no merged agent pull requests.',
			},
			hasDuplicateRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'Whether other issues have been marked as duplicates of this issue. This checks incoming duplicate links, not whether this issue is itself a duplicate.',
			},
			hasErroredAgentSessions: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues bucketed as having an errored agent session, no active sessions, and no merged agent pull requests.',
			},
			hasMergedAgentPullRequests: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have agent-session-linked pull requests that were merged.',
			},
			hasRelatedRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'Whether the issue has a related link in either direction. Blocking links also count as related when either issue is closed; open blocking relationships are covered by hasBlockingRelations and hasBlockedByRelations.',
			},
			hasSharedUsers: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have been shared with users outside of the team.',
			},
			hasSuggestedAssignees: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have suggested assignees.',
			},
			hasSuggestedLabels: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have suggested labels.',
			},
			hasSuggestedProjects: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have suggested projects.',
			},
			hasSuggestedRelatedIssues: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have suggested related issues.',
			},
			hasSuggestedSimilarIssues: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have suggested similar issues.',
			},
			hasSuggestedTeams: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering issues which have suggested teams.',
			},
			id: {
				$ref: 'IssueIDComparator',
				description:
					'Matches the issue UUID or human-readable identifier, such as ENG-123. Use number with a team filter when matching only the numeric portion.',
			},
			labels: {
				$ref: 'IssueLabelCollectionFilter',
				description:
					'Conditions on assigned labels. Use some for at least one matching label, every to constrain all labels, or length: { eq: 0 } for unlabeled issues. Separate some conditions in and can require different labels on the same issue.',
			},
			lastAppliedTemplate: {
				$ref: 'NullableTemplateFilter',
				description: 'Filters that the last applied template must satisfy.',
			},
			leadTime: {
				$ref: 'NullableDurationComparator',
				description:
					'Compares the elapsed time from creation to completion. The duration is null for issues without a completion time. Accepts ISO 8601 durations or milliseconds.',
			},
			needs: {
				$ref: 'CustomerNeedCollectionFilter',
				description:
					'Conditions on customer requests linked to the issue. Use some to require a matching request or length to count linked requests.',
			},
			null: {
				type: 'boolean',
				description:
					'Use true to match an unset issue relation, or false to require it to be set. Omit this field when you only want to test the related record’s properties.',
			},
			number: {
				$ref: 'NumberComparator',
				description:
					'Matches the issue number within its team. Numbers are not unique across teams, so combine this with team when looking for a specific issue.',
			},
			or: {
				type: 'array',
				items: { $ref: 'NullableIssueFilter' },
				description:
					'Alternative conditions; the issue must match at least one. Other fields at this level must still match. An empty list adds no condition.',
			},
			parent: {
				$ref: 'NullableIssueFilter',
				description:
					'Conditions on the immediate parent issue. Use null: true to find top-level issues, or an ID condition to find direct sub-issues of one parent.',
			},
			priority: {
				$ref: 'NullableNumberComparator',
				description:
					'Conditions on the numeric priority: 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low. Lower nonzero values mean higher priority.',
			},
			project: {
				$ref: 'NullableProjectFilter',
				description:
					'Conditions on the assigned project. Use null: true for issues without a project; otherwise the project must match the supplied conditions.',
			},
			projectMilestone: {
				$ref: 'NullableProjectMilestoneFilter',
				description: 'Filters that the issues project milestone must satisfy.',
			},
			reactions: {
				$ref: 'ReactionCollectionFilter',
				description:
					'Conditions on emoji reactions added directly to the issue. Reactions on its comments are filtered through comments.reactions.',
			},
			recurringIssueTemplate: {
				$ref: 'NullableTemplateFilter',
				description:
					'[ALPHA] Filters that the recurring issue template must satisfy.',
			},
			releases: {
				$ref: 'ReleaseCollectionFilter',
				description:
					'Conditions on releases linked to the issue. An issue can belong to several releases; use some to require a matching release or length to count them.',
			},
			searchableContent: {
				$ref: 'ContentComparator',
				description: 'Comparator for the issues content.',
			},
			sharedWith: {
				$ref: 'UserCollectionFilter',
				description:
					'Filters that users the issue has been shared with must satisfy.',
			},
			slaBreachesAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on the SLA deadline. A deadline before now does not by itself mean the SLA was missed; use slaStatus to distinguish unfinished breaches from completed outcomes.',
			},
			slaStatus: {
				$ref: 'SlaStatusComparator',
				description:
					'Conditions on the current SLA risk or outcome. Use null: true for issues without an SLA status, including canceled issues and issues without an SLA.',
			},
			snoozedBy: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the issues snoozer must satisfy.',
			},
			snoozedUntilAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue’s triage snooze ends. Use null: true for issues without a recorded snooze time.',
			},
			sourceMetadata: {
				$ref: 'SourceMetadataComparator',
				description: 'Filters that the source must satisfy.',
			},
			startedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when work started. Use null: true for issues with no recorded start time; moving back to triage, backlog, or an unstarted status clears it.',
			},
			state: {
				$ref: 'WorkflowStateFilter',
				description:
					'Conditions on the issue’s current status. Filter by type, such as started or completed, to match the same workflow category across teams with different status names and IDs.',
			},
			subscribers: {
				$ref: 'UserCollectionFilter',
				description: 'Filters that issue subscribers must satisfy.',
			},
			suggestions: {
				$ref: 'IssueSuggestionCollectionFilter',
				description: "Filters that the issue's suggestions must satisfy.",
			},
			team: {
				$ref: 'TeamFilter',
				description: 'Filters that the issues team must satisfy.',
			},
			title: {
				$ref: 'StringComparator',
				description:
					'Conditions on the issue title. This does not search descriptions or comments.',
			},
			triageTime: {
				$ref: 'NullableDurationComparator',
				description:
					'Compares the elapsed time from entering triage to leaving triage. The duration is null if either timestamp is missing. Accepts ISO 8601 durations or milliseconds.',
			},
			triagedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Conditions on when the issue last left triage. The value is unset before triage is completed and after re-entering triage.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions on an optional issue relation. Use null to test whether the relation is set, or supply issue fields to filter the related record. Combine conditions with `and` or `or`.',
	}),
	NullableNumberComparator: () => ({
		type: 'object',
		properties: {
			eq: { type: 'number', description: 'Matches the given value.' },
			gt: {
				type: 'number',
				description: 'Matches values greater than the given value.',
			},
			gte: {
				type: 'number',
				description: 'Matches values greater than or equal to the given value.',
			},
			in: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Matches any value in the list. An empty list matches nothing.',
			},
			lt: {
				type: 'number',
				description: 'Matches values less than the given value.',
			},
			lte: {
				type: 'number',
				description: 'Matches values less than or equal to the given value.',
			},
			neq: { type: 'number', description: 'Excludes the given value.' },
			nin: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Excludes every value in the list, and includes null. An empty list adds no restriction.',
			},
			null: {
				type: 'boolean',
				description:
					'Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute.',
			},
		},
		additionalProperties: false,
		description:
			'Compares optional numbers by equality, list membership, or range, with values between -2147483648 and 2147483647. Supplied conditions are combined with AND. Use `{ null: true }` for missing values or `{ null: false }` to require a value. `nin` includes missing values; `neq` and range comparisons do not.',
	}),
	NullableProjectFilter: () => ({
		type: 'object',
		properties: {
			accessibleTeams: {
				$ref: 'TeamCollectionFilter',
				description:
					'Conditions on the project’s associated teams that you can access. This can match any associated team, not just the lead team.',
			},
			activityType: {
				$ref: 'StringComparator',
				description:
					'[ALPHA] Comparator for the project activity type: buzzin, active, some, none',
			},
			and: {
				type: 'array',
				items: { $ref: 'NullableProjectFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			canceledAt: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the project cancelation date.',
			},
			completedAt: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the project completion date.',
			},
			completedProjectMilestones: {
				$ref: 'ProjectMilestoneCollectionFilter',
				description:
					'Conditions on milestones with at least one unarchived issue and no open, non-triage issues. Canceled and completed issues do not keep a milestone open.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'UserFilter',
				description: 'Filters that the projects creator must satisfy.',
			},
			customIdentifier: {
				$ref: 'NullableStringComparator',
				description: "Comparator for the project's custom identifier.",
			},
			customerCount: {
				$ref: 'NumberComparator',
				description:
					'The number of distinct customers with unarchived needs associated with this project. Several needs from the same customer count once.',
			},
			customerImportantCount: {
				$ref: 'NumberComparator',
				description:
					'The number of distinct customers with unarchived needs associated with this project and priority of at least 1. Several qualifying needs from one customer count once.',
			},
			hasBlockedByRelations: {
				$ref: 'RelationExistsComparator',
				description: 'Comparator for filtering projects which are blocked.',
			},
			hasBlockingRelations: {
				$ref: 'RelationExistsComparator',
				description: 'Comparator for filtering projects which are blocking.',
			},
			hasDependedOnByRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'[Deprecated] Comparator for filtering projects which this is depended on by.',
			},
			hasDependsOnRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'[Deprecated]Comparator for filtering projects which this depends on.',
			},
			hasRelatedRelations: {
				$ref: 'RelationExistsComparator',
				description: 'Comparator for filtering projects with relations.',
			},
			hasViolatedRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering projects with violated dependencies.',
			},
			health: {
				$ref: 'StringComparator',
				description:
					'Comparator for the project health: onTrack, atRisk, offTrack',
			},
			healthWithAge: {
				$ref: 'StringComparator',
				description:
					'The project’s health after accounting for the age of its latest update and its reminder schedule. Accepts onTrack, atRisk, offTrack, outdated, or noUpdate.',
			},
			id: {
				$ref: 'EntityIdentifierIDComparator',
				description: 'Comparator for the identifier.',
			},
			initiatives: {
				$ref: 'InitiativeCollectionFilter',
				description: 'Filters that the projects initiatives must satisfy.',
			},
			issues: {
				$ref: 'IssueCollectionFilter',
				description: 'Filters that the projects issues must satisfy.',
			},
			labels: {
				$ref: 'ProjectLabelCollectionFilter',
				description: 'Filters that project labels must satisfy.',
			},
			lastAppliedTemplate: {
				$ref: 'NullableTemplateFilter',
				description: 'Filters that the last applied template must satisfy.',
			},
			lead: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the projects lead must satisfy.',
			},
			leadTeam: {
				$ref: 'NullableTeamFilter',
				description:
					"[ALPHA] Filters that the project's lead team must satisfy.",
			},
			members: {
				$ref: 'UserCollectionFilter',
				description: 'Filters that the projects members must satisfy.',
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the project name.',
			},
			needs: {
				$ref: 'CustomerNeedCollectionFilter',
				description: "Filters that the project's customer needs must satisfy.",
			},
			nextProjectMilestone: {
				$ref: 'ProjectMilestoneFilter',
				description: "Filters that the project's next milestone must satisfy.",
			},
			null: {
				type: 'boolean',
				description:
					'True matches a missing relation; false requires a relation to be set. A direct null: true condition takes precedence over other property conditions in this filter.',
			},
			or: {
				type: 'array',
				items: { $ref: 'NullableProjectFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			priority: {
				$ref: 'NullableNumberComparator',
				description:
					'The project priority: 0 for no priority, 1 for Urgent, 2 for High, 3 for Medium, or 4 for Low.',
			},
			projectMilestones: {
				$ref: 'ProjectMilestoneCollectionFilter',
				description: "Filters that the project's milestones must satisfy.",
			},
			projectUpdates: {
				$ref: 'ProjectUpdatesCollectionFilter',
				description:
					'Conditions on updates published directly to this project. Use some to find a matching update or length to test whether updates exist.',
			},
			roadmaps: {
				$ref: 'RoadmapCollectionFilter',
				description: 'Filters that the projects roadmaps must satisfy.',
			},
			searchableContent: {
				$ref: 'ContentComparator',
				description: "Comparator for the project's content.",
			},
			slugId: {
				$ref: 'StringComparator',
				description: 'Comparator for the project slug ID.',
			},
			startDate: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the project start date.',
			},
			startedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Comparator for the project started date (when it was moved to an "In Progress" status).',
			},
			state: {
				$ref: 'StringComparator',
				description: '[DEPRECATED] Comparator for the project state.',
			},
			status: {
				$ref: 'ProjectStatusFilter',
				description: 'Filters that the project status must satisfy.',
			},
			targetDate: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the project target date.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters an optional relation to projects. Use null to test whether the relation is set, or supply property conditions to filter the related object.',
	}),
	NullableProjectMilestoneFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'NullableProjectMilestoneFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			name: {
				$ref: 'NullableStringComparator',
				description: 'Comparator for the project milestone name.',
			},
			null: {
				type: 'boolean',
				description:
					'True matches a missing relation; false requires a relation to be set. A direct null: true condition takes precedence over other property conditions in this filter.',
			},
			or: {
				type: 'array',
				items: { $ref: 'NullableProjectMilestoneFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			project: {
				$ref: 'NullableProjectFilter',
				description:
					"Filters that the project milestone's project must satisfy.",
			},
			targetDate: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the project milestone target date.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters an optional relation to project milestones. Use null to test whether the relation is set, or supply property conditions to filter the related object.',
	}),
	NullableProjectUpdateFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'NullableProjectUpdateFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			null: {
				type: 'boolean',
				description:
					'True matches a missing relation; false requires a relation to be set. A direct null: true condition takes precedence over other property conditions in this filter.',
			},
			or: {
				type: 'array',
				items: { $ref: 'NullableProjectUpdateFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			project: {
				$ref: 'ProjectFilter',
				description: 'Filters that the project update project must satisfy.',
			},
			reactions: {
				$ref: 'ReactionCollectionFilter',
				description: 'Filters that the project updates reactions must satisfy.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
			user: {
				$ref: 'UserFilter',
				description: 'Filters that the project update creator must satisfy.',
			},
		},
		additionalProperties: false,
		description:
			'Filters an optional relation to project updates. Use null to test whether the relation is set, or supply property conditions to filter the related object.',
	}),
	NullableStringComparator: () => ({
		type: 'object',
		properties: {
			contains: {
				type: 'string',
				description: 'Matches strings containing this text. Case-sensitive.',
			},
			containsIgnoreCase: {
				type: 'string',
				description: 'Matches strings containing this text, ignoring case.',
			},
			containsIgnoreCaseAndAccent: {
				type: 'string',
				description:
					'Matches strings containing this text, ignoring case and accents.',
			},
			endsWith: {
				type: 'string',
				description: 'Matches strings ending with this text. Case-sensitive.',
			},
			eq: { type: 'string', description: 'Matches the given value.' },
			eqIgnoreCase: {
				type: 'string',
				description: 'Matches the full string, ignoring case.',
			},
			in: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Matches any value in the list. An empty list matches nothing.',
			},
			neq: { type: 'string', description: 'Excludes the given value.' },
			neqIgnoreCase: {
				type: 'string',
				description: 'Excludes the full string, ignoring case.',
			},
			nin: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Excludes every value in the list, and includes null. An empty list adds no restriction.',
			},
			notContains: {
				type: 'string',
				description: 'Excludes strings containing this text. Case-sensitive.',
			},
			notContainsIgnoreCase: {
				type: 'string',
				description: 'Excludes strings containing this text, ignoring case.',
			},
			notEndsWith: {
				type: 'string',
				description: 'Excludes strings ending with this text. Case-sensitive.',
			},
			notStartsWith: {
				type: 'string',
				description:
					'Excludes strings starting with this text. Case-sensitive.',
			},
			null: {
				type: 'boolean',
				description:
					'Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute.',
			},
			startsWith: {
				type: 'string',
				description:
					'Matches strings starting with this text, with case preserved.',
			},
			startsWithIgnoreCase: {
				type: 'string',
				description: 'Matches strings starting with this text, ignoring case.',
			},
		},
		additionalProperties: false,
		description:
			'Compares optional text, with all supplied conditions combined with AND. Text is literal and case-sensitive unless the operator says otherwise. Use `{ null: true }` for missing values; an empty string is a set value. `nin` includes missing values, while other exclusions do not. Prefix, suffix, substring, and case-insensitive operators ignore empty strings.',
	}),
	NullableTeamFilter: () => ({
		type: 'object',
		properties: {
			ancestors: {
				$ref: 'TeamCollectionFilter',
				description:
					'Conditions on the parent team and all teams above it in the hierarchy. The team itself is excluded.',
			},
			and: {
				type: 'array',
				items: { $ref: 'NullableTeamFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			description: {
				$ref: 'NullableStringComparator',
				description: 'Comparator for the team description.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			issues: {
				$ref: 'IssueCollectionFilter',
				description: "Filters that the team's issues must satisfy.",
			},
			key: {
				$ref: 'StringComparator',
				description:
					'The team key used as the prefix of its issue identifiers, such as ENG in ENG-123.',
			},
			members: {
				$ref: 'UserCollectionFilter',
				description: "Filters that the team's members must satisfy.",
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the team name.',
			},
			null: {
				type: 'boolean',
				description:
					'True matches a missing relation; false requires a relation to be set. A direct null: true condition takes precedence over other property conditions in this filter.',
			},
			or: {
				type: 'array',
				items: { $ref: 'NullableTeamFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			owners: {
				$ref: 'UserCollectionFilter',
				description:
					'Conditions on users who own this team. Team ownership is separate from the workspace owner role.',
			},
			parent: {
				$ref: 'NullableTeamFilter',
				description:
					'Conditions on the immediate parent team. Use { null: true } to find top-level teams.',
			},
			private: {
				$ref: 'BooleanComparator',
				description: '[DEPRECATED] Comparator for the team privacy.',
			},
			releasePipelines: {
				$ref: 'ReleasePipelineCollectionFilter',
				description:
					'Conditions on release pipelines associated with the team. To combine tests, put each in a separate and entry: at one level, and takes precedence over or, then length, then every, then some or direct properties.',
			},
			restrictedBy: {
				$ref: 'NullableTeamFilter',
				description:
					"Filters that the private team forming this team's visibility boundary must satisfy. Only relevant for non-public teams.",
			},
			retiredAt: {
				$ref: 'NullableDateComparator',
				description:
					'The time the team was retired. Use { null: true } for teams that are not retired; retirement is separate from archiving for deletion.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
			users: {
				$ref: 'UserCollectionFilter',
				description:
					"Filters that the team's members must satisfy. Alias of `members` matching the filter shape produced by the app; prefer `members`.",
			},
			visibility: {
				$ref: 'TeamVisibilityComparator',
				description: 'Comparator for the team visibility.',
			},
		},
		additionalProperties: false,
		description:
			'Filters an optional relation to teams. Use null to test whether the relation is set, or supply property conditions to filter the related object.',
	}),
	NullableTemplateFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'NullableTemplateFilter' },
				description:
					'Conditions that the template must all match. These are combined with the other fields in this filter.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			inheritedFromId: {
				$ref: 'IDComparator',
				description:
					'Conditions on the UUID of the template inherited from a parent team. This matches the immediate source template.',
			},
			name: {
				$ref: 'StringComparator',
				description:
					'Conditions on the template’s name, not the titles of resources created from it.',
			},
			null: {
				type: 'boolean',
				description:
					'Use true to match an unset template relation, or false to require it to be set. Omit this field when you only want to test the related record’s properties.',
			},
			or: {
				type: 'array',
				items: { $ref: 'NullableTemplateFilter' },
				description:
					'Alternative conditions; the template must match at least one. Other fields at this level must still match. An empty list adds no condition.',
			},
			team: {
				$ref: 'NullableTeamFilter',
				description:
					'Conditions on the team that owns the template. Use null: true for templates without a team, including workspace and pipeline-scoped release-note templates.',
			},
			type: {
				$ref: 'StringComparator',
				description:
					'Conditions on the template’s type, such as issue, project, or document. This selects what the template creates, not the scope where the template is available.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Conditions on an optional template relation. Use null to test whether the relation is set, or supply template fields to filter the related record. Combine conditions with `and` or `or`.',
	}),
	NullableTimelessDateComparator: () => ({
		type: 'object',
		properties: {
			eq: { type: 'string', description: 'Matches the given value.' },
			gt: {
				type: 'string',
				description: 'Matches values greater than the given value.',
			},
			gte: {
				type: 'string',
				description: 'Matches values greater than or equal to the given value.',
			},
			in: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Matches any value in the list. An empty list matches nothing.',
			},
			lt: {
				type: 'string',
				description: 'Matches values less than the given value.',
			},
			lte: {
				type: 'string',
				description: 'Matches values less than or equal to the given value.',
			},
			neq: { type: 'string', description: 'Excludes the given value.' },
			nin: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Excludes every value in the list, and includes null. An empty list adds no restriction.',
			},
			null: {
				type: 'boolean',
				description:
					'Set to true to match resources with no value, or false to require a value. For example, `{ null: true }` finds unset values; `{ eq: null }` is not a substitute.',
			},
			timezone: {
				type: 'string',
				description:
					'Timezone for calendar dates. Saved views use one timezone for all date filters.',
			},
			today: {
				type: 'boolean',
				description:
					"Matches today's calendar day, or its complement when false. Uses timezone, defaulting to UTC.",
			},
		},
		additionalProperties: false,
		description:
			'Compares optional calendar dates using YYYY-MM-DD strings or durations relative to the day the filter runs, such as `-P7D`. All supplied conditions must match. Use `{ null: true }` for missing dates; `nin` also includes missing values, while `neq` and range comparisons do not.',
	}),
	NullableUserFilter: () => ({
		type: 'object',
		properties: {
			active: {
				$ref: 'BooleanComparator',
				description:
					'Whether the user is active in the workspace. This is account membership state, not whether the user is currently online.',
			},
			admin: {
				$ref: 'BooleanComparator',
				description:
					'Whether the user has the workspace admin role. Workspace owners have a separate role; use owner to test for them.',
			},
			and: {
				type: 'array',
				items: { $ref: 'NullableUserFilter' },
				description:
					'All of these nested filters must match, in addition to the other conditions on this filter.',
			},
			app: {
				$ref: 'BooleanComparator',
				description:
					'Whether the user represents an installed application rather than a person.',
			},
			assignedIssues: {
				$ref: 'IssueCollectionFilter',
				description:
					'Conditions on issues assigned to the user. Use some to find a user with a matching issue, or length to test the number of assigned issues.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			displayName: {
				$ref: 'StringComparator',
				description: "Comparator for the user's display name.",
			},
			email: {
				$ref: 'StringComparator',
				description: "Comparator for the user's email.",
			},
			id: {
				$ref: 'IDComparator',
				description:
					"Filters by the resource's stable UUID. Use `eq` for one ID or `in` for a list of IDs.",
			},
			invited: {
				$ref: 'BooleanComparator',
				description: "Comparator for the user's invited status.",
			},
			isInvited: {
				$ref: 'BooleanComparator',
				description: "Comparator for the user's invited status.",
			},
			isMe: {
				$ref: 'BooleanComparator',
				description:
					'Use { eq: true } for the authenticated user or { eq: false } for other users. The value is a BooleanComparator, not a bare boolean.',
			},
			name: {
				$ref: 'StringComparator',
				description: "Comparator for the user's name.",
			},
			null: {
				type: 'boolean',
				description:
					'True matches a missing relation; false requires a relation to be set. A direct null: true condition takes precedence over other property conditions in this filter.',
			},
			or: {
				type: 'array',
				items: { $ref: 'NullableUserFilter' },
				description:
					'At least one of these nested filters must match, in addition to the other conditions on this filter. An empty list is ignored.',
			},
			owner: {
				$ref: 'BooleanComparator',
				description:
					'Whether the user has the workspace owner role. This does not test ownership of a team.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters an optional relation to users. Use null to test whether the relation is set, or supply property conditions to filter the related object.',
	}),
	NumberComparator: () => ({
		type: 'object',
		properties: {
			eq: { type: 'number', description: 'Matches the given value.' },
			gt: {
				type: 'number',
				description: 'Matches values greater than the given value.',
			},
			gte: {
				type: 'number',
				description: 'Matches values greater than or equal to the given value.',
			},
			in: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Values to include in the match. For scalar comparisons, matches any listed value. An empty list matches nothing.',
			},
			lt: {
				type: 'number',
				description: 'Matches values less than the given value.',
			},
			lte: {
				type: 'number',
				description: 'Matches values less than or equal to the given value.',
			},
			neq: { type: 'number', description: 'Excludes the given value.' },
			nin: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Values to exclude from the match. For scalar comparisons, an empty list adds no restriction.',
			},
		},
		additionalProperties: false,
		description:
			"Compares numbers by equality, list membership, or range. Values must be between -2147483648 and 2147483647; fields representing counts may require integers. For a numeric field, combine bounds such as `{ gte: 1, lt: 5 }` to include 1 through values below 5. Collection aggregates may accept only one comparison; see the aggregate field's description.",
	}),
	OAuthApplication: () => ({
		type: 'object',
		properties: {
			clientId: {
				type: 'string',
				description: 'The client ID used during OAuth authorization flows.',
			},
			createdAt: {
				type: 'string',
				description: 'The time at which the OAuth application was created.',
			},
			description: {
				type: 'string',
				description:
					'Description shown during authorization, up to 1,000 characters. Null if not set.',
			},
			developer: {
				type: 'string',
				description:
					'Name of the developer or company that built the OAuth application.',
			},
			developerUrl: {
				type: 'string',
				description:
					"URL of the developer's website, homepage, or documentation.",
			},
			distribution: {
				$ref: 'OAuthApplicationDistribution',
				description:
					'Distribution setting for the OAuth application. Private applications are only installable by the owning workspace.',
			},
			grantTypes: {
				type: 'array',
				items: { $ref: 'OAuthApplicationGrantType' },
				description:
					'OAuth grant types supported by this application. authorization_code is always included.',
			},
			id: {
				type: 'string',
				description:
					'The application record’s UUID. Use this value as id in the management queries and mutations. It is distinct from clientId, which is used during OAuth authorization and token exchange.',
			},
			imageUrl: {
				type: 'string',
				description:
					'Linear upload URL for the application icon. Use fileUpload first; the image is resized and made public. Null if not set.',
			},
			name: {
				type: 'string',
				description: 'The human-readable name of the OAuth application.',
			},
			redirectUris: {
				type: 'array',
				items: { type: 'string' },
				description: 'Allowed redirect URIs for OAuth authorization flows.',
			},
			requireTokenBinding: {
				type: 'boolean',
				description:
					'Whether token requests for the OAuth application, including refresh token requests, must include a DPoP proof.',
			},
			updatedAt: {
				type: 'string',
				description:
					'The time at which the OAuth application was last updated.',
			},
			webhookEnabled: {
				type: 'boolean',
				description:
					'Whether webhook delivery is enabled for this OAuth application.',
			},
			webhookResourceTypes: {
				type: 'array',
				items: { $ref: 'WebhookResourceType' },
				description:
					'The event streams delivered to the application’s webhook endpoint. A nonempty list requires a webhook URL, and a supplied list replaces the previous selection. These subscriptions belong to the application; they are separate from webhooks you create manually with webhookCreate.',
			},
			webhookUrl: {
				type: 'string',
				description:
					'Webhook URL used for delivering webhook payloads. Null if not set.',
			},
		},
		description:
			'An OAuth application created and managed by another OAuth application through this API. id identifies the record for management mutations, while clientId identifies it in OAuth flows. The returned object includes branding, redirect URIs, grant capabilities, and webhook settings, but no secrets. Applications created here start private to the current workspace.',
	}),
	OAuthApplicationArchivePayload: () => ({
		type: 'object',
		properties: {
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of archiving an OAuth application.',
	}),
	OAuthApplicationCodingSessionTrustedSource: () => ({
		type: 'object',
		properties: {
			disabledReason: {
				$ref: 'CodingSessionsDisabledReason',
				description:
					'The first reason that enabled is false, or null when enabled is true. Checks run in this order: workspace availability, trusted external source availability, then application approval.',
			},
			enabled: {
				type: 'boolean',
				description:
					'Whether Coding Sessions are available and enabled in the workspace, trusted external sources are available, and the authenticated OAuth application is trusted. A true value does not guarantee that a specific session can start.',
			},
		},
		description:
			"The authenticated OAuth application's trusted-source status for Coding Sessions in the token's workspace. Combines workspace availability with the application's trust setting. This status does not grant permissions or account for team and repository access.",
	}),
	OAuthApplicationCreateInput: () => ({
		type: 'object',
		properties: {
			description: {
				type: 'string',
				description:
					'Description shown during authorization, up to 1,000 characters.',
			},
			developer: {
				type: 'string',
				description:
					'Name of the developer or company that built the OAuth application.',
			},
			developerUrl: {
				type: 'string',
				description:
					"URL of the developer's website, homepage, or documentation.",
			},
			grantTypes: {
				type: 'array',
				items: { $ref: 'OAuthApplicationGrantType' },
				description:
					'OAuth grant capabilities the app may use. authorization_code is required. Defaults to authorization_code.',
			},
			idempotencyKey: {
				type: 'string',
				description:
					'A nonempty retry key, up to 255 characters, scoped to the current workspace and managing OAuth application. Reusing it returns the existing unarchived application without changing its settings and without returning its secrets again. Keep the key stable when retrying an uncertain create result. Archived applications are not matched by the key.',
			},
			imageUrl: {
				type: 'string',
				description:
					'Linear upload URL for the application icon. Use fileUpload first; the image is resized and made public.',
			},
			name: {
				type: 'string',
				description:
					'Display name, from 2 to 80 characters. Must not contain a URL or the word Linear.',
			},
			redirectUris: {
				type: 'array',
				items: { type: 'string' },
				description: 'Allowed redirect URIs for OAuth authorization flows.',
			},
			requireTokenBinding: {
				type: 'boolean',
				description:
					'Whether token requests for the OAuth application, including refresh token requests, must include a DPoP proof. Defaults to false.',
			},
			webhookResourceTypes: {
				type: 'array',
				items: { $ref: 'WebhookResourceType' },
				description:
					'The event streams delivered to the application’s webhook endpoint. A nonempty list requires a webhook URL, and a supplied list replaces the previous selection. These subscriptions belong to the application; they are separate from webhooks you create manually with webhookCreate.',
			},
			webhookUrl: {
				type: 'string',
				description:
					'The public HTTPS endpoint that receives this application’s signed webhook requests. A URL requires at least one webhookResourceTypes entry, and resource types require a configured URL. On update, the existing URL is used when this field is omitted.',
			},
		},
		required: ['developer', 'name', 'redirectUris'],
		additionalProperties: false,
		description:
			'Configuration for a private OAuth application owned by the current workspace and managed by your calling OAuth application. Provide its name, developer, and allowed redirect URIs. To receive webhooks, provide both a webhook URL and at least one resource type. Use an idempotencyKey when retrying creation. The caller needs OAuth authentication and workspace API management permission.',
	}),
	OAuthApplicationCreatePayload: () => ({
		type: 'object',
		properties: {
			application: {
				$ref: 'OAuthApplication',
				description: 'The OAuth application that was created or updated.',
			},
			clientSecret: {
				type: 'string',
				description:
					'The client secret. Store this value securely because it cannot be retrieved later. Null when returning an existing OAuth application for an idempotency key.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
			webhookSecret: {
				type: 'string',
				description:
					'The webhook signing secret. Null if the OAuth application does not have a webhook configured or an existing OAuth application is returned for an idempotency key.',
			},
		},
		description: 'The result of creating an OAuth application.',
	}),
	OAuthApplicationDistribution: () => ({
		type: 'string',
		enum: ['private', 'public'],
		description: 'Distribution setting for an OAuth application.',
	}),
	OAuthApplicationGrantType: () => ({
		type: 'string',
		enum: ['authorization_code', 'client_credentials'],
		description: 'OAuth grant type supported by an OAuth application.',
	}),
	OAuthApplicationPayload: () => ({
		type: 'object',
		properties: {
			application: {
				$ref: 'OAuthApplication',
				description: 'The OAuth application that was created or updated.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of an OAuth application mutation.',
	}),
	OAuthApplicationRotateSecretPayload: () => ({
		type: 'object',
		properties: {
			clientSecret: {
				type: 'string',
				description:
					'The new client secret. Store this value securely because it cannot be retrieved later.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: "The result of rotating an OAuth application's client secret.",
	}),
	OAuthApplicationRotateWebhookSecretPayload: () => ({
		type: 'object',
		properties: {
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
			webhookSecret: {
				type: 'string',
				description: 'The new webhook signing secret.',
			},
		},
		description:
			"The result of rotating an OAuth application's webhook signing secret.",
	}),
	OAuthApplicationUpdateInput: () => ({
		type: 'object',
		properties: {
			description: {
				type: 'string',
				description:
					'Description shown during authorization, up to 1,000 characters.',
			},
			developer: {
				type: 'string',
				description:
					'Name of the developer or company that built the OAuth application.',
			},
			developerUrl: {
				type: 'string',
				description:
					"URL of the developer's website, homepage, or documentation.",
			},
			grantTypes: {
				type: 'array',
				items: { $ref: 'OAuthApplicationGrantType' },
				description:
					'OAuth grant capabilities the app may use. authorization_code is required. Omit to keep the existing grant types.',
			},
			imageUrl: {
				type: 'string',
				description:
					'Linear upload URL for the application icon. Use fileUpload first; the image is resized and made public.',
			},
			name: {
				type: 'string',
				description:
					'Display name, from 2 to 80 characters. Must not contain a URL or the word Linear.',
			},
			redirectUris: {
				type: 'array',
				items: { type: 'string' },
				description: 'Allowed redirect URIs for OAuth authorization flows.',
			},
			requireTokenBinding: {
				type: 'boolean',
				description:
					'Whether token requests for the OAuth application, including refresh token requests, must include a DPoP proof. Access tokens issued before this is enabled are not affected.',
			},
			webhookEnabled: {
				type: 'boolean',
				description:
					'Whether webhook delivery is enabled for this OAuth application.',
			},
			webhookResourceTypes: {
				type: 'array',
				items: { $ref: 'WebhookResourceType' },
				description:
					'The event streams delivered to the application’s webhook endpoint. A nonempty list requires a webhook URL, and a supplied list replaces the previous selection. These subscriptions belong to the application; they are separate from webhooks you create manually with webhookCreate.',
			},
			webhookUrl: {
				type: 'string',
				description:
					'The public HTTPS endpoint that receives this application’s signed webhook requests. A URL requires at least one webhookResourceTypes entry, and resource types require a configured URL. On update, the existing URL is used when this field is omitted.',
			},
		},
		additionalProperties: false,
		description:
			'Changes to an application created by the calling OAuth application. Omitted properties remain unchanged; supplied redirectUris, grantTypes, and webhookResourceTypes replace their full lists. Enabling client_credentials or changing the webhook URL requires permission to manage the application’s credentials, which depends on its private-team access.',
	}),
	Organization: () => ({
		type: 'object',
		properties: {
			aiDiscussionSummariesEnabled: {
				type: 'boolean',
				description:
					'Whether the workspace has enabled AI discussion summaries for issues.',
			},
			aiThreadSummariesEnabled: {
				type: 'boolean',
				description:
					'Whether the workspace has enabled resolved thread AI summaries.',
			},
			allowedFileUploadContentTypes: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Allowed file MIME types or patterns, such as application/pdf or text/*. Null means no workspace-specific restriction.',
			},
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			authSettings: {
				description:
					'Authentication settings, including allowed providers, administrator bypass rules, and workspace visibility during signup.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			createdIssueCount: {
				type: 'integer',
				description:
					'Approximate total number of issues created in the workspace, including archived ones. This count is cached and may not reflect the exact real-time count.',
			},
			customerCount: {
				type: 'integer',
				description:
					'The number of active (non-archived) customers tracked in the workspace.',
			},
			customersConfiguration: {
				description:
					'Configuration settings for the Customers feature, including revenue currency and other customer tracking preferences.',
			},
			customersEnabled: {
				type: 'boolean',
				description:
					'Whether the Customers feature is enabled and accessible for the workspace based on the current plan.',
			},
			defaultFeedSummarySchedule: {
				$ref: 'FeedSummarySchedule',
				description:
					'Default schedule for how often feed summaries are generated.',
			},
			defaultHomeView: {
				type: 'string',
				description:
					'The default home view for members of the workspace who have not chosen their own default.',
			},
			defaultHomeViewTargetId: {
				type: 'string',
				description:
					'The id of the specific initiative, project, view, dashboard, or page tab used as the default home view. The type of entity is given by defaultHomeView.',
			},
			deletionRequestedAt: {
				type: 'string',
				description:
					'The time at which deletion of the workspace was requested. Null if no deletion has been requested.',
			},
			feedEnabled: {
				type: 'boolean',
				description:
					'Whether the activity feed feature is enabled for the workspace.',
			},
			fiscalYearStartMonth: {
				type: 'number',
				description:
					'The zero-indexed month at which the fiscal year starts (0 = January, 11 = December). Defaults to 0 (January).',
			},
			gitBranchFormat: {
				type: 'string',
				description:
					"The template format for Git branch names created from issues. Supports template variables like {issueIdentifier} and {issueTitle}. If null, the default formatting will be used. To get an issue's branch name, read the issue's branchName field instead of rendering this format.",
			},
			gitLinkbackDescriptionsEnabled: {
				type: 'boolean',
				description:
					'Whether issue descriptions should be included in the Git integration linkback messages posted to pull requests.',
			},
			gitLinkbackMessagesEnabled: {
				type: 'boolean',
				description:
					'Whether the Git integration linkback messages should be posted as comments on pull requests in private repositories.',
			},
			gitPublicLinkbackMessagesEnabled: {
				type: 'boolean',
				description:
					'Whether the Git integration linkback messages should be posted as comments on pull requests in public repositories.',
			},
			hipaaComplianceEnabled: {
				type: 'boolean',
				description:
					'Whether HIPAA compliance is enabled for the workspace. When enabled, certain data processing features are restricted to meet compliance requirements.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			initiativeUpdateReminderFrequencyInWeeks: {
				type: 'number',
				description:
					'The workspace default interval between initiative update reminders, in weeks. Initiatives can override the schedule. Null disables the workspace default; accepted values range from 0 to 8.',
			},
			initiativeUpdateRemindersDay: {
				$ref: 'Day',
				description:
					'The day of the week on which initiative update reminders are sent.',
			},
			initiativeUpdateRemindersHour: {
				type: 'number',
				description:
					'The hour of the day (0-23) at which initiative update reminders are sent.',
			},
			logoUrl: {
				type: 'string',
				description:
					"The URL of the workspace's logo image. Null if no logo has been uploaded.",
			},
			name: { type: 'string', description: "The workspace's name." },
			periodUploadVolume: {
				type: 'number',
				description:
					'Rolling 30-day total file upload volume for the workspace, measured in megabytes. Used for enforcing upload quotas.',
			},
			previousUrlKeys: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Previously used URL keys for the workspace. The last 3 are kept and automatically redirected to the current URL key.',
			},
			projectStatuses: {
				type: 'array',
				items: { $ref: 'ProjectStatusSummary' },
				description:
					"The workspace's available project statuses, which define the lifecycle stages for projects.",
			},
			projectUpdateReminderFrequencyInWeeks: {
				type: 'number',
				description:
					'The workspace default interval between project update reminders, in weeks. Projects can override the schedule. Null disables the workspace default; accepted values range from 0 to 8.',
			},
			projectUpdateRemindersDay: {
				$ref: 'Day',
				description:
					'The day of the week on which project update reminders are sent.',
			},
			projectUpdateRemindersHour: {
				type: 'number',
				description:
					'The hour of the day (0-23) at which project update reminders are sent.',
			},
			pullRequestIssueMode: {
				type: 'string',
				description:
					"How Linear suggests and links issues for pull requests that have none linked: 'off', 'suggest', or 'autoOnMerge'.",
			},
			pullRequestTourEnabled: {
				type: 'boolean',
				description:
					'Whether the workspace generates AI Pull Request guides for new pull requests.',
			},
			releaseChannel: {
				$ref: 'ReleaseChannel',
				description:
					'The feature release channel the workspace belongs to, which controls access to pre-release features.',
			},
			releasesEnabled: {
				type: 'boolean',
				description: 'Whether release management is enabled for the workspace.',
			},
			roadmapEnabled: {
				type: 'boolean',
				description:
					'Whether initiatives are enabled for the workspace. This field retains its legacy roadmap name; new integrations should use the initiative APIs.',
			},
			samlEnabled: {
				type: 'boolean',
				description:
					'Whether SAML-based single sign-on authentication is enabled for the workspace.',
			},
			scimEnabled: {
				type: 'boolean',
				description:
					'Whether SCIM provisioning is enabled for the workspace, allowing automated user and team management from an identity provider.',
			},
			securitySettings: {
				description:
					'Security settings for the workspace, including role-based restrictions for invitations, team creation, label management, and other sensitive operations.',
			},
			slackProjectChannelIntegration: {
				$ref: 'IntegrationSummary',
				description:
					'The Slack integration used for auto-creating project channels.',
			},
			slackProjectChannelPrefix: {
				type: 'string',
				description: 'The prefix used for auto-created Slack project channels.',
			},
			subscription: {
				$ref: 'PaidSubscriptionSummary',
				description:
					'The workspace’s active billing subscription. Null if it has no active paid subscription.',
			},
			suggestedBranchNameEnabled: {
				type: 'boolean',
				description:
					'Whether the default prompt for copying an issue or opening it in a coding tool includes a suggested Git branch name.',
			},
			themeSettings: {
				description: '[ALPHA] Theme settings for the workspace.',
			},
			trialEndsAt: {
				type: 'string',
				description:
					'The time at which the current plan trial will end. Null if the workspace is not in a trial period.',
			},
			trialStartsAt: {
				type: 'string',
				description:
					'The time at which the current plan trial started. Null if the workspace is not in a trial period.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			urlKey: {
				type: 'string',
				description:
					"The workspace's unique URL key, used in URLs to identify the workspace.",
			},
			userCount: {
				type: 'integer',
				description:
					'The number of active (non-deactivated) users in the workspace.',
			},
		},
		description:
			'Your Linear workspace, named Organization in the API. It contains teams, members, projects, and shared configuration such as security settings, integrations, and update schedules. The organization query returns the workspace associated with your credentials.',
	}),
	OrganizationAcceptedOrExpiredInviteDetailsPayload: () => ({
		type: 'object',
		properties: {
			status: {
				$ref: 'OrganizationInviteStatus',
				description: 'The status of the invite.',
			},
		},
		description: 'Status of an invitation that can no longer be accepted.',
	}),
	OrganizationAuthSettingsInput: () => ({
		type: 'object',
		properties: {
			allowedAuthServices: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The replacement list of authentication providers allowed for sign-in. An empty array allows all providers. Omit to keep the existing list; restricting providers requires the corresponding plan feature.',
			},
			disableAuthServiceBypass: {
				type: 'boolean',
				description: 'Whether to disable admin/owner auth service bypass.',
			},
			hideNonPrimaryOrganizations: {
				type: 'boolean',
				description:
					'Whether to hide non-primary workspaces during signup for users with matching email domains.',
			},
		},
		additionalProperties: false,
		description:
			'Workspace authentication restrictions and sign-in behavior. Use allowedAuthServices to limit login providers and the bypass setting to control whether administrators can use other providers.',
	}),
	OrganizationExistsPayload: () => ({
		type: 'object',
		properties: {
			exists: {
				type: 'boolean',
				description: 'Whether the organization exists.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'Response for checking whether a workspace exists.',
	}),
	OrganizationInvite: () => ({
		type: 'object',
		properties: {
			acceptedAt: {
				type: 'string',
				description:
					'The time the invitation was accepted. Null if it has not been accepted, including expired invitations.',
			},
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			email: {
				type: 'string',
				description:
					'The email address of the person being invited to the workspace.',
			},
			expiresAt: {
				type: 'string',
				description:
					'The time at which the invite will expire and can no longer be accepted. Null if the invite does not have an expiration date.',
			},
			external: {
				type: 'boolean',
				description:
					"Whether the invite was sent to an email address outside the workspace's verified domains.",
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			invitee: {
				$ref: 'UserSummary',
				description:
					"The user who has accepted the invite. Null, if the invite hasn't been accepted.",
			},
			inviter: {
				$ref: 'UserSummary',
				description: 'The user who created the invitation.',
			},
			metadata: { description: 'Extra metadata associated with the invite.' },
			organization: {
				$ref: 'OrganizationSummary',
				description: 'The workspace that the invite is associated with.',
			},
			role: {
				$ref: 'UserRoleType',
				description:
					'The workspace role (admin, member, guest, or owner) that the invitee will receive upon accepting the invite.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
		},
		description:
			'An invitation for an email address to join the workspace with a role and optional team memberships. acceptedAt records acceptance; an unaccepted invitation is pending only while it has not expired. Revoking the invite prevents later acceptance.',
	}),
	OrganizationInviteConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'OrganizationInvite' },
				description:
					'The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction.',
			},
			pageInfo: {
				$ref: 'PageInfo',
				description:
					'Cursors and availability of pages before and after this one.',
			},
		},
		description:
			'A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size.',
	}),
	OrganizationInviteCreateInput: () => ({
		type: 'object',
		properties: {
			email: { type: 'string', description: 'The email of the invitee.' },
			id: {
				type: 'string',
				description:
					'The identifier in UUID v4 format. If none is provided, the backend will generate one.',
			},
			role: {
				$ref: 'UserRoleType',
				description: 'What user role the invite should grant.',
			},
			teamIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'UUIDs of the teams the invitee will join when accepting. Required and nonempty for guest invitations. The selected teams must be accessible and available for invitation.',
			},
		},
		required: ['email'],
		additionalProperties: false,
		description:
			'The email address, workspace role, and optional teams for an invitation. The default role is user. Guest invitations require at least one team, and Free workspaces only accept the admin role.',
	}),
	OrganizationInviteDetailsPayload: () => ({
		anyOf: [
			{ $ref: 'OrganizationAcceptedOrExpiredInviteDetailsPayload' },
			{ $ref: 'OrganizationInviteFullDetailsPayload' },
		],
		description:
			'One of: OrganizationAcceptedOrExpiredInviteDetailsPayload, OrganizationInviteFullDetailsPayload.',
	}),
	OrganizationInviteFullDetailsPayload: () => ({
		type: 'object',
		properties: {
			accepted: {
				type: 'boolean',
				description: 'Whether the invite has already been accepted.',
			},
			allowedAuthServices: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Sign-in services allowed for this invitation, such as email, google, or saml. An empty list imposes no provider restriction.',
			},
			createdAt: {
				type: 'string',
				description: 'When the invite was created.',
			},
			email: { type: 'string', description: 'The email of the invitee.' },
			expired: {
				type: 'boolean',
				description: 'Whether the invite has expired.',
			},
			inviter: { type: 'string', description: 'The name of the inviter.' },
			organizationId: {
				type: 'string',
				description: 'ID of the workspace the invite is for.',
			},
			organizationLogoUrl: {
				type: 'string',
				description: 'URL of the workspace logo the invite is for.',
			},
			organizationName: {
				type: 'string',
				description: 'Name of the workspace the invite is for.',
			},
			role: {
				$ref: 'UserRoleType',
				description: 'What user role the invite should grant.',
			},
			status: {
				$ref: 'OrganizationInviteStatus',
				description: 'The status of the invite.',
			},
		},
		description:
			'Details returned while a workspace invitation is pending. The email identifies the invited account and role is the membership role the invitation grants on acceptance. Use allowedAuthServices when choosing the sign-in flow.',
	}),
	OrganizationInvitePayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			organizationInvite: {
				$ref: 'OrganizationInvite',
				description: 'The workspace invitation that was created or updated.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'Workspace invite operation response.',
	}),
	OrganizationInviteStatus: () => ({
		type: 'string',
		enum: ['accepted', 'expired', 'pending'],
		description:
			'Whether a workspace invitation is pending, accepted, or expired.',
	}),
	OrganizationInviteUpdateInput: () => ({
		type: 'object',
		properties: {
			teamIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'Replaces the team UUIDs the invitee will join on acceptance.',
			},
		},
		required: ['teamIds'],
		additionalProperties: false,
		description:
			'Changes the team memberships granted when this invitation is accepted.',
	}),
	OrganizationPayload: () => ({
		type: 'object',
		properties: {
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			organization: {
				$ref: 'Organization',
				description: 'The workspace that was created or updated.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'Workspace update operation response.',
	}),
	OrganizationQuota: () => ({
		type: 'object',
		properties: {
			description: {
				type: 'string',
				description: 'The resource or operation restricted by this quota.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique, stable identifier. Use this value in queries and mutations that accept the resource's ID.",
			},
			key: { type: 'string', description: 'Stable quota key.' },
			limit: {
				type: 'number',
				description:
					'Effective quota limit, including workspace overrides. Scoped quotas apply this limit to each entity.',
			},
			name: { type: 'string', description: "The quota's display name." },
			scope: {
				$ref: 'OrganizationQuotaScope',
				description:
					'Whether the limit applies to the whole workspace or separately to each team, project, or initiative.',
			},
		},
		description:
			'A limit on the number of a particular resource that can be created. The scope tells you whether it applies to the whole workspace or separately to each team, project, or initiative. The effective limit includes workspace-specific overrides.',
	}),
	OrganizationQuotaConnection: () => ({
		type: 'object',
		properties: {
			nodes: {
				type: 'array',
				items: { $ref: 'OrganizationQuota' },
				description:
					'The resources on this page, in the same order as `edges`. Empty when no results match or no more results remain in the requested direction.',
			},
			pageInfo: {
				$ref: 'PageInfo',
				description:
					'Cursors and availability of pages before and after this one.',
			},
		},
		description:
			'A page of results. Read `nodes` for the resources, or `edges` if you also need a cursor for each result. Use `pageInfo` to fetch further pages; a connection may contain fewer results than the requested page size.',
	}),
	OrganizationQuotaFilter: () => ({
		type: 'object',
		properties: {
			and: {
				type: 'array',
				items: { $ref: 'OrganizationQuotaFilter' },
				description: 'Requires every listed filter to match.',
			},
			key: {
				$ref: 'StringComparator',
				description: 'Matches the stable quota key.',
			},
			or: {
				type: 'array',
				items: { $ref: 'OrganizationQuotaFilter' },
				description: 'Requires at least one listed filter to match.',
			},
			scope: {
				$ref: 'StringComparator',
				description:
					'Comparator for the quota scope: workspace, team, project, or initiative.',
			},
		},
		additionalProperties: false,
		description: 'Filter public workspace quotas by key or scope.',
	}),
	OrganizationQuotaScope: () => ({
		type: 'string',
		enum: ['initiative', 'project', 'team', 'workspace'],
		description: 'The entity that a quota limit applies to.',
	}),
	OrganizationSecuritySettingsInput: () => ({
		type: 'object',
		properties: {
			adminManagementRole: {
				$ref: 'UserRoleType',
				description:
					'The minimum role required to grant or revoke the workspace admin role.',
			},
			agentGuidanceRole: {
				$ref: 'UserRoleType',
				description:
					'The minimum role required to manage agent guidance prompts and settings.',
			},
			apiSettingsRole: {
				$ref: 'UserRoleType',
				description: 'The minimum role required to manage API settings.',
			},
			automationManagementRole: {
				$ref: 'UserRoleType',
				description: 'The minimum role required to manage workspace loops.',
			},
			importRole: {
				$ref: 'UserRoleType',
				description: 'The minimum role required to import data.',
			},
			integrationCreationRole: {
				$ref: 'UserRoleType',
				description:
					'The minimum role required to install and connect new integrations.',
			},
			invitationsRole: {
				$ref: 'UserRoleType',
				description: 'The minimum role required to invite users.',
			},
			labelManagementRole: {
				$ref: 'UserRoleType',
				description: 'The minimum role required to manage workspace labels.',
			},
			personalApiKeysRole: {
				$ref: 'UserRoleType',
				description: 'The minimum role required to create personal API keys.',
			},
			pinnedViewManagementRole: {
				$ref: 'UserRoleType',
				description:
					'The minimum role required to pin views to workspace pages and to change the views pinned there.',
			},
			teamCreationRole: {
				$ref: 'UserRoleType',
				description: 'The minimum role required to create teams.',
			},
			templateManagementRole: {
				$ref: 'UserRoleType',
				description: 'The minimum role required to manage workspace templates.',
			},
			workspaceInitiativesRole: {
				$ref: 'UserRoleType',
				description:
					'The minimum role required to create initiatives without a lead team or move initiatives between workspace and team scopes.',
			},
		},
		additionalProperties: false,
		description:
			'Minimum workspace roles required for individual actions, such as inviting members or creating API keys. These settings control who can perform the actions; they do not change users’ assigned roles.',
	}),
	OrganizationStartTrialInput: () => ({
		type: 'object',
		properties: {
			planType: { type: 'string', description: 'The plan type to trial.' },
		},
		required: ['planType'],
		additionalProperties: false,
		description: 'Input for starting a workspace trial on a specific plan.',
	}),
	OrganizationStartTrialPayload: () => ({
		type: 'object',
		properties: {
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'Workspace trial start response.',
	}),
	OrganizationSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			name: { type: 'string', description: "The workspace's name." },
		},
		description:
			'Your Linear workspace, named Organization in the API. It contains teams, members, projects, and shared configuration such as security settings, integrations, and update schedules. The organization query returns the workspace associated with your credentials.',
	}),
	OrganizationUpdateInput: () => ({
		type: 'object',
		properties: {
			aiDiscussionSummariesEnabled: {
				type: 'boolean',
				description:
					'Whether the workspace has enabled AI discussion summaries for issues.',
			},
			aiThreadSummariesEnabled: {
				type: 'boolean',
				description:
					'Whether the workspace has enabled resolved thread AI summaries.',
			},
			allowedFileUploadContentTypes: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The allowed file MIME types or patterns, such as application/pdf or text/*. This replaces the workspace’s upload restriction list. Use null to remove the workspace-specific restriction; configuring restrictions requires the corresponding plan feature.',
			},
			authSettings: {
				$ref: 'OrganizationAuthSettingsInput',
				description: 'The authentication settings for the workspace.',
			},
			defaultFeedSummarySchedule: {
				$ref: 'FeedSummarySchedule',
				description:
					'Default schedule for how often feed summaries are generated.',
			},
			defaultHomeView: {
				type: 'string',
				description:
					'The default home view for members of the workspace who have not chosen their own default.',
			},
			defaultHomeViewTargetId: {
				type: 'string',
				description:
					'The id of the specific initiative, project, view, or dashboard used as the default home view. The type of entity is given by defaultHomeView.',
			},
			feedEnabled: {
				type: 'boolean',
				description: 'Whether the workspace has enabled the feed feature.',
			},
			fiscalYearStartMonth: {
				type: 'number',
				description:
					'The fiscal year’s first month, from 0 for January to 11 for December.',
			},
			gitBranchFormat: {
				type: 'string',
				description:
					'How git branches are formatted. If null, default formatting will be used.',
			},
			gitLinkbackDescriptionsEnabled: {
				type: 'boolean',
				description:
					'Whether issue descriptions should be included in Git integration linkback messages.',
			},
			gitLinkbackMessagesEnabled: {
				type: 'boolean',
				description:
					'Whether the Git integration linkback messages should be sent for private repositories.',
			},
			gitPublicLinkbackMessagesEnabled: {
				type: 'boolean',
				description:
					'Whether the Git integration linkback messages should be sent for public repositories.',
			},
			hipaaComplianceEnabled: {
				type: 'boolean',
				description: 'Whether HIPAA compliance is enabled for the workspace.',
			},
			initiativeUpdateReminderFrequencyInWeeks: {
				type: 'number',
				description:
					'[ALPHA] Weeks between initiative update reminders, from 0 to 8. Null disables workspace reminders.',
			},
			initiativeUpdateRemindersDay: {
				$ref: 'Day',
				description: '[ALPHA] The day at which initiative updates are sent.',
			},
			initiativeUpdateRemindersHour: {
				type: 'number',
				description:
					'[ALPHA] The hour for initiative update reminders, from 0 to 23.',
			},
			logoUrl: {
				type: 'string',
				description: 'The logo URL of the workspace.',
			},
			name: { type: 'string', description: 'The name of the workspace.' },
			oauthAppReview: {
				type: 'boolean',
				description:
					'Whether the workspace has opted for having to approve all OAuth applications for install.',
			},
			projectUpdateReminderFrequencyInWeeks: {
				type: 'number',
				description:
					'Weeks between project update reminders, from 0 to 8. Null disables workspace reminders.',
			},
			projectUpdateRemindersDay: {
				$ref: 'Day',
				description: 'The day at which project updates are sent.',
			},
			projectUpdateRemindersHour: {
				type: 'number',
				description: 'The hour for project update reminders, from 0 to 23.',
			},
			pullRequestIssueMode: {
				type: 'string',
				description:
					"How Linear suggests and links issues for pull requests that have none linked: 'off', 'suggest', or 'autoOnMerge'.",
			},
			pullRequestTourEnabled: {
				type: 'boolean',
				description:
					'Whether the workspace generates AI Pull Request guides for new pull requests.',
			},
			reducedPersonalInformation: {
				type: 'boolean',
				description:
					'Whether the workspace has opted for reduced customer support attachment information.',
			},
			restrictAgentInvocationToMembers: {
				type: 'boolean',
				description:
					'Whether agent invocation is restricted to full workspace members.',
			},
			roadmapEnabled: {
				type: 'boolean',
				description:
					'Whether initiatives are enabled for the workspace. The field keeps its legacy roadmap name, but controls access to initiative creation.',
			},
			securitySettings: {
				$ref: 'OrganizationSecuritySettingsInput',
				description: 'The security settings for the workspace.',
			},
			slackProjectChannelIntegrationId: {
				type: 'string',
				description:
					'The ID of the Slack integration to use for auto-creating project channels.',
			},
			slackProjectChannelPrefix: {
				type: 'string',
				description:
					'The prefix to use for auto-created Slack project channels (p-, proj-, or project-).',
			},
			suggestedBranchNameEnabled: {
				type: 'boolean',
				description:
					'Whether the default prompt for copying an issue or opening it in a coding tool includes a suggested Git branch name.',
			},
			urlKey: { type: 'string', description: 'The URL key of the workspace.' },
		},
		additionalProperties: false,
		description:
			'Changes to the workspace associated with your credentials. Omitted fields keep their current values. Most settings require workspace-settings permission, while update reminder schedules require schedule-management permission.',
	}),
	OwnerSort: () => ({
		type: 'object',
		properties: {
			nulls: {
				$ref: 'PaginationNulls',
				description: 'Whether nulls should be sorted first or last',
			},
			order: {
				$ref: 'PaginationSortOrder',
				description: 'The order for the individual sort',
			},
		},
		additionalProperties: false,
		description: 'Customer owner sorting options.',
	}),
	PageInfo: () => ({
		type: 'object',
		properties: {
			endCursor: {
				type: 'string',
				description:
					'Cursor of the last result. Use with `after` to fetch the next page. Null for an empty page.',
			},
			hasNextPage: {
				type: 'boolean',
				description:
					"Whether more results are available in the forward direction when using `first`. If true, request the next page with this page's `endCursor` as `after`.",
			},
			hasPreviousPage: {
				type: 'boolean',
				description:
					'Whether more results are available in the backward direction when using `last`. A false value on a forward page does not always mean there are no earlier results.',
			},
			startCursor: {
				type: 'string',
				description:
					"The cursor of the first result in this page's returned order. Null for an empty page. The connection's ordering determines which boundary to use when changing pagination direction.",
			},
		},
		description:
			'Cursors and continuation flags for this page. To paginate forward, pass `endCursor` as `after` with `first` until `hasNextPage` is false. Use `hasPreviousPage` when paginating backward with `last`; connections do not always calculate availability in the opposite direction.',
	}),
	PaginationNulls: () => ({
		type: 'string',
		enum: ['first', 'last'],
		description: 'Whether null values sort before or after non-null values.',
	}),
	PaginationOrderBy: () => ({
		type: 'string',
		enum: ['createdAt', 'updatedAt'],
		description:
			'The timestamp used to order a paginated list. Forward pagination returns the newest results first.',
	}),
	PaginationSortOrder: () => ({
		type: 'string',
		enum: ['Ascending', 'Descending'],
		description: 'Whether values sort in ascending or descending order.',
	}),
	PaidSubscriptionSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
		},
		description:
			'A workspace’s billing subscription, including its plan, seat count, billing schedule, and pending cancellation or plan changes.',
	}),
	PartialNotificationChannelPreferencesInput: () => ({
		type: 'object',
		properties: {
			desktop: {
				type: 'boolean',
				description: 'Whether notifications are currently enabled for desktop.',
			},
			email: {
				type: 'boolean',
				description: 'Whether notifications are currently enabled for email.',
			},
			mobile: {
				type: 'boolean',
				description: 'Whether notifications are currently enabled for mobile.',
			},
			slack: {
				type: 'boolean',
				description: 'Whether notifications are currently enabled for Slack.',
			},
		},
		additionalProperties: false,
		description:
			'Channel preferences to change. Omitted channels retain their current settings.',
	}),
	PipelineTab: () => ({
		type: 'string',
		enum: ['releaseNotes', 'releases'],
		description: 'Different tabs available inside a release pipeline.',
	}),
	Project: () => ({
		type: 'object',
		properties: {
			archivedAt: {
				type: 'string',
				description:
					'When the resource was archived, in UTC. Null while active, including after unarchiving. Archived resources still exist but are normally excluded from lists unless `includeArchived` is true.',
			},
			autoArchivedAt: {
				type: 'string',
				description:
					'The time at which the project was automatically archived by the auto-pruning process. Null if the project has not been auto-archived.',
			},
			canceledAt: {
				type: 'string',
				description:
					'The time the project entered a canceled status. Moving to a backlog, planned, started, or completed status clears this value. Null when no cancellation time is recorded.',
			},
			color: {
				type: 'string',
				description:
					"The project's color as a HEX string. Used in the UI to visually identify the project.",
			},
			completedAt: {
				type: 'string',
				description:
					'The time the project entered a completed status. Moving to a backlog, planned, started, or canceled status clears this value. Null when no completion time is recorded.',
			},
			completedIssueCountHistory: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Weekly completed-issue counts since startedAt, in chronological order. Empty before the first full week.',
			},
			completedScopeHistory: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Weekly completed estimate-point totals since startedAt, in chronological order. Empty before the first full week.',
			},
			content: {
				type: 'string',
				description:
					'The full project overview in Markdown. Null if no overview has been set; description is the separate short summary.',
			},
			convertedFromIssue: {
				$ref: 'IssueSummary',
				description:
					'The issue that was converted into this project. Null if the project was not created from an issue.',
			},
			createdAt: {
				type: 'string',
				description:
					'The resource’s recorded creation time, in UTC. Imports may preserve an earlier creation time.',
			},
			creator: {
				$ref: 'UserSummary',
				description:
					'The user who created the project. Null when no user was recorded or the user is no longer available.',
			},
			description: {
				type: 'string',
				description:
					'A short plain-text summary of the project. Use content for the longer Markdown overview, and documents for additional project resources.',
			},
			documentContent: {
				$ref: 'DocumentContentSummary',
				description:
					'The document backing the project overview. Null if no overview has been set.',
			},
			favorite: {
				$ref: 'FavoriteSummary',
				description:
					'The authenticated user’s favorite for this project. Null if the user has not favorited it.',
			},
			frequencyResolution: {
				$ref: 'FrequencyResolutionType',
				description: 'The resolution of the reminder frequency.',
			},
			health: {
				$ref: 'ProjectUpdateHealthType',
				description:
					'The overall health of the project, derived from the most recent project update. Possible values are onTrack, atRisk, or offTrack. Null if no health has been reported.',
			},
			healthUpdatedAt: {
				type: 'string',
				description:
					'The time at which the project health was last updated, typically when a new project update is posted. Null if health has never been set.',
			},
			icon: {
				type: 'string',
				description:
					'The icon of the project. Can be an emoji or a decorative icon type.',
			},
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			inProgressScopeHistory: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Weekly started estimate-point totals since startedAt, in chronological order. Empty before the first full week.',
			},
			integrationsSettings: {
				$ref: 'IntegrationsSettingsSummary',
				description:
					'Settings for all integrations associated with that project.',
			},
			issueCountHistory: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Weekly issue-count snapshots since startedAt, excluding triage, canceled, and duplicate issues. Empty before the first full week.',
			},
			labelIds: {
				type: 'array',
				items: { type: 'string' },
				description:
					'The UUIDs of labels applied to this project. Use labels to read their names and colors. These are project labels, separate from labels applied to individual issues.',
			},
			lastAppliedTemplate: {
				$ref: 'TemplateSummary',
				description:
					'The most recently recorded project template. Null if no template is recorded or the template is no longer available. This is a reference to the template, not a snapshot of its contents.',
			},
			lastUpdate: {
				$ref: 'ProjectUpdateSummary',
				description:
					'The most recent status update posted for this project. Null if no updates have been posted.',
			},
			lead: {
				$ref: 'UserSummary',
				description:
					'The user responsible for the project and its status updates. Null if no lead is assigned.',
			},
			microsoftTeamsChannelId: {
				type: 'string',
				description:
					'The ID of the Microsoft Teams channel connected to the project, if any.',
			},
			name: { type: 'string', description: 'The name of the project.' },
			priority: {
				type: 'integer',
				description:
					'The priority of the project. 0 = No priority, 1 = Urgent, 2 = High, 3 = Medium, 4 = Low.',
			},
			priorityLabel: {
				type: 'string',
				description:
					'The display label for priority: No priority, Urgent, High, Medium, or Low. Use priority for the corresponding numeric value.',
			},
			prioritySortOrder: {
				type: 'number',
				description:
					'The sort order for the project within the workspace when ordered by priority.',
			},
			progress: {
				type: 'number',
				description:
					'Completion fraction from 0 to 1. Started issues contribute 25% of their estimates; issue counts are used when total estimates are zero. Excludes triage, canceled, and duplicate issues. Returns 0 when no issues remain in the calculation, and 0.999 instead of 1 when unfinished issues with zero estimates remain.',
			},
			projectUpdateRemindersPausedUntilAt: {
				type: 'string',
				description:
					'The time until which update reminders are paused. Null means no project-specific pause is set.',
			},
			resourceCount: {
				type: 'integer',
				description:
					'The number of resources associated with the project, including documents, external links, and attachments.',
			},
			scope: {
				type: 'number',
				description:
					'Total estimate points, excluding triage, canceled, and duplicate issues. Archived projects use their last stored scope snapshot.',
			},
			scopeHistory: {
				type: 'array',
				items: { type: 'number' },
				description:
					'Weekly estimate-point totals since startedAt, excluding triage, canceled, and duplicate issues. Empty before the first full week.',
			},
			slackChannelId: {
				type: 'string',
				description:
					'The ID of the Slack channel connected to the project, if any.',
			},
			slugId: {
				type: 'string',
				description:
					"The project's unique URL slug, used to construct human-readable URLs.",
			},
			sortOrder: {
				type: 'number',
				description:
					'The sort order for the project within the workspace. Used for manual ordering in list views.',
			},
			startDate: {
				type: 'string',
				description:
					'The estimated start date of the project. Null if no start date is set.',
			},
			startDateResolution: {
				$ref: 'DateResolutionType',
				description:
					'The precision of startDate: month, quarter, halfYear, or year. Null means an exact date or no start date.',
			},
			startedAt: {
				type: 'string',
				description:
					'The time the project first entered a started status. Moving back to backlog or planned keeps this time and the progress history. Null if the project has not been started.',
			},
			status: {
				$ref: 'ProjectStatusSummary',
				description:
					'The current project status. Its type places the project in a lifecycle stage, such as planned, started, or completed. Changing the status also updates the corresponding lifecycle timestamps.',
			},
			syncedWith: {
				type: 'array',
				items: { $ref: 'ExternalEntityInfoSummary' },
				description: 'The external services the project is synced with.',
			},
			targetDate: {
				type: 'string',
				description:
					'The estimated completion date of the project. Null if no target date is set.',
			},
			targetDateResolution: {
				$ref: 'DateResolutionType',
				description:
					'The precision of targetDate: month, quarter, halfYear, or year. Null means an exact date or no target date.',
			},
			trashed: {
				type: 'boolean',
				description:
					'Whether the project is in the trash. Trashed projects are also archived and can be restored with projectUnarchive while they remain available. Null means the project is not trashed.',
			},
			updateReminderFrequency: {
				type: 'number',
				description:
					'The frequency at which to prompt for updates. When not set, reminders are inherited from workspace.',
			},
			updateReminderFrequencyInWeeks: {
				type: 'number',
				description:
					'The n-weekly frequency at which to prompt for updates. When not set, reminders are inherited from workspace.',
			},
			updateRemindersDay: {
				$ref: 'Day',
				description: 'The day at which to prompt for updates.',
			},
			updateRemindersHour: {
				type: 'number',
				description: 'The hour at which to prompt for updates.',
			},
			updatedAt: {
				type: 'string',
				description:
					'When the resource was last meaningfully updated, in UTC. Some background or housekeeping changes do not advance this timestamp.',
			},
			url: { type: 'string', description: 'The project’s URL in Linear.' },
		},
		description:
			'A group of issues that work toward a shared outcome. A project belongs to one or more teams and can be included in initiatives. Use its overview, milestones, status updates, and progress to plan and communicate work across those teams.',
	}),
	ProjectArchivePayload: () => ({
		type: 'object',
		properties: {
			entity: {
				$ref: 'Project',
				description:
					"The resource after the operation, when returned. This can be null when the mutation does not return a resource, including after deletion. Check `success` for the operation's result.",
			},
			lastSyncId: {
				type: 'number',
				description:
					'Synchronization cursor used by Linear clients. External integrations can ignore this field.',
			},
			success: {
				type: 'boolean',
				description: 'Whether the operation was successful.',
			},
		},
		description: 'The result of archiving or restoring a resource.',
	}),
	ProjectAttachmentSummary: () => ({
		type: 'object',
		properties: {
			id: {
				type: 'string',
				description:
					"The resource's unique UUID. This stays unchanged when the resource is renamed or moved; use it for stored references and mutations.",
			},
			title: { type: 'string', description: 'Title of the attachment.' },
		},
		description:
			'An external resource attached to a project, such as a link or an item from an integration. The title and subtitle describe it in Linear, while url opens the resource and metadata can provide additional display details.',
	}),
	ProjectCollectionFilter: () => ({
		type: 'object',
		properties: {
			accessibleTeams: {
				$ref: 'TeamCollectionFilter',
				description:
					'Conditions on the project’s associated teams that you can access. This can match any associated team, not just the lead team.',
			},
			activityType: {
				$ref: 'StringComparator',
				description:
					'[ALPHA] Comparator for the project activity type: buzzin, active, some, none',
			},
			and: {
				type: 'array',
				items: { $ref: 'ProjectCollectionFilter' },
				description:
					'All of these collection conditions must match. Each can test a different member of the collection.',
			},
			canceledAt: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the project cancelation date.',
			},
			completedAt: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the project completion date.',
			},
			completedProjectMilestones: {
				$ref: 'ProjectMilestoneCollectionFilter',
				description:
					'Conditions on milestones with at least one unarchived issue and no open, non-triage issues. Canceled and completed issues do not keep a milestone open.',
			},
			createdAt: {
				$ref: 'DateComparator',
				description:
					'Filters by creation time. Use a fixed timestamp or a relative duration, such as `{ gte: "-P7D" }` for resources created in the last seven days.',
			},
			creator: {
				$ref: 'UserFilter',
				description: 'Filters that the projects creator must satisfy.',
			},
			customIdentifier: {
				$ref: 'NullableStringComparator',
				description: "Comparator for the project's custom identifier.",
			},
			customerCount: {
				$ref: 'NumberComparator',
				description:
					'The number of distinct customers with unarchived needs associated with this project. Several needs from the same customer count once.',
			},
			customerImportantCount: {
				$ref: 'NumberComparator',
				description:
					'The number of distinct customers with unarchived needs associated with this project and priority of at least 1. Several qualifying needs from one customer count once.',
			},
			every: {
				$ref: 'ProjectFilter',
				description: 'Filters that needs to be matched by all projects.',
			},
			hasBlockedByRelations: {
				$ref: 'RelationExistsComparator',
				description: 'Comparator for filtering projects which are blocked.',
			},
			hasBlockingRelations: {
				$ref: 'RelationExistsComparator',
				description: 'Comparator for filtering projects which are blocking.',
			},
			hasDependedOnByRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'[Deprecated] Comparator for filtering projects which this is depended on by.',
			},
			hasDependsOnRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'[Deprecated]Comparator for filtering projects which this depends on.',
			},
			hasRelatedRelations: {
				$ref: 'RelationExistsComparator',
				description: 'Comparator for filtering projects with relations.',
			},
			hasViolatedRelations: {
				$ref: 'RelationExistsComparator',
				description:
					'Comparator for filtering projects with violated dependencies.',
			},
			health: {
				$ref: 'StringComparator',
				description:
					'Comparator for the project health: onTrack, atRisk, offTrack',
			},
			healthWithAge: {
				$ref: 'StringComparator',
				description:
					'The project’s health after accounting for the age of its latest update and its reminder schedule. Accepts onTrack, atRisk, offTrack, outdated, or noUpdate.',
			},
			id: {
				$ref: 'EntityIdentifierIDComparator',
				description: 'Comparator for the identifier.',
			},
			initiatives: {
				$ref: 'InitiativeCollectionFilter',
				description: 'Filters that the projects initiatives must satisfy.',
			},
			issues: {
				$ref: 'IssueCollectionFilter',
				description: 'Filters that the projects issues must satisfy.',
			},
			labels: {
				$ref: 'ProjectLabelCollectionFilter',
				description: 'Filters that project labels must satisfy.',
			},
			lastAppliedTemplate: {
				$ref: 'NullableTemplateFilter',
				description: 'Filters that the last applied template must satisfy.',
			},
			lead: {
				$ref: 'NullableUserFilter',
				description: 'Filters that the projects lead must satisfy.',
			},
			leadTeam: {
				$ref: 'NullableTeamFilter',
				description:
					"[ALPHA] Filters that the project's lead team must satisfy.",
			},
			length: {
				$ref: 'NumberComparator',
				description:
					'The number of related objects, before applying some or every. Use { eq: 0 } to find an empty collection.',
			},
			members: {
				$ref: 'UserCollectionFilter',
				description: 'Filters that the projects members must satisfy.',
			},
			name: {
				$ref: 'StringComparator',
				description: 'Comparator for the project name.',
			},
			needs: {
				$ref: 'CustomerNeedCollectionFilter',
				description: "Filters that the project's customer needs must satisfy.",
			},
			nextProjectMilestone: {
				$ref: 'ProjectMilestoneFilter',
				description: "Filters that the project's next milestone must satisfy.",
			},
			or: {
				type: 'array',
				items: { $ref: 'ProjectCollectionFilter' },
				description: 'At least one of these collection conditions must match.',
			},
			priority: {
				$ref: 'NullableNumberComparator',
				description:
					'The project priority: 0 for no priority, 1 for Urgent, 2 for High, 3 for Medium, or 4 for Low.',
			},
			projectMilestones: {
				$ref: 'ProjectMilestoneCollectionFilter',
				description: "Filters that the project's milestones must satisfy.",
			},
			projectUpdates: {
				$ref: 'ProjectUpdatesCollectionFilter',
				description:
					'Conditions on updates published directly to this project. Use some to find a matching update or length to test whether updates exist.',
			},
			roadmaps: {
				$ref: 'RoadmapCollectionFilter',
				description: 'Filters that the projects roadmaps must satisfy.',
			},
			searchableContent: {
				$ref: 'ContentComparator',
				description: "Comparator for the project's content.",
			},
			slugId: {
				$ref: 'StringComparator',
				description: 'Comparator for the project slug ID.',
			},
			some: {
				$ref: 'ProjectFilter',
				description: 'Filters that needs to be matched by some projects.',
			},
			startDate: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the project start date.',
			},
			startedAt: {
				$ref: 'NullableDateComparator',
				description:
					'Comparator for the project started date (when it was moved to an "In Progress" status).',
			},
			state: {
				$ref: 'StringComparator',
				description: '[DEPRECATED] Comparator for the project state.',
			},
			status: {
				$ref: 'ProjectStatusFilter',
				description: 'Filters that the project status must satisfy.',
			},
			targetDate: {
				$ref: 'NullableDateComparator',
				description: 'Comparator for the project target date.',
			},
			updatedAt: {
				$ref: 'DateComparator',
				description:
					'Filters by the last meaningful update time. Some background changes do not advance it. Use `gte` and `lt` together to select a time window.',
			},
		},
		additionalProperties: false,
		description:
			'Filters a related collection of projects. Use some or every to test its members and length to test its size, for example length: { eq: 0 } for an empty collection. Direct property filters act as some only when no collection clause is supplied.',
	}),
};
