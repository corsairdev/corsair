// Generated from linear/linear@63a5eabc37c5 (packages/sdk/src/schema.graphql, 2026-12-02). Run the Linear generator to update.
// Entries are LinearOperation values; manifest.ts reads them (generated.test.ts checks every one).
export const operationData2: Record<string, () => unknown> = {
	'notifications.list': () => ({
		id: 'notifications.list',
		kind: 'query',
		field: 'notifications',
		document:
			'query NotificationsList($after: String, $before: String, $filter: NotificationFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { notifications(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { __typename actor { id name title } archivedAt botActor { id name } category createdAt emailedAt externalUserActor { id name } id readAt snoozedUntilAt type unsnoozedAt updatedAt user { id name title } } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'NotificationFilter',
					description: 'Filters returned notifications.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'NotificationConnection' },
	}),
	'notifications.listInbox': () => ({
		id: 'notifications.listInbox',
		kind: 'query',
		field: 'inboxNotifications',
		document:
			'query NotificationsListInbox($after: String, $first: Int, $unreadOnly: Boolean) { inboxNotifications(after: $after, first: $first, unreadOnly: $unreadOnly) { nodes { __typename actor { id name title } archivedAt botActor { id name } category createdAt emailedAt externalUserActor { id name } id readAt snoozedUntilAt type unsnoozedAt updatedAt user { id name title } } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						'The cursor after which to return inbox notification stacks.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of inbox notification stacks to return. Defaults to 50.',
				},
				unreadOnly: {
					type: 'boolean',
					description:
						'Whether to return only unread inbox notification stacks.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'NotificationConnection' },
	}),
	'notifications.markReadAll': () => ({
		id: 'notifications.markReadAll',
		kind: 'mutation',
		field: 'notificationMarkReadAll',
		document:
			'mutation NotificationsMarkReadAll($input: NotificationEntityInput!, $readAt: DateTime!) { notificationMarkReadAll(input: $input, readAt: $readAt) { lastSyncId notifications { __typename actor { id name title } archivedAt botActor { id name } category createdAt emailedAt externalUserActor { id name } id readAt snoozedUntilAt type unsnoozedAt updatedAt user { id name title } } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'NotificationEntityInput',
					description:
						'The entity or notification group whose notifications to change. Supply exactly one identifier.',
				},
				readAt: {
					type: 'string',
					description: 'The time when notification was marked as read.',
				},
			},
			additionalProperties: false,
			required: ['input', 'readAt'],
		},
		output: { $ref: 'NotificationBatchActionPayload' },
	}),
	'notifications.markUnreadAll': () => ({
		id: 'notifications.markUnreadAll',
		kind: 'mutation',
		field: 'notificationMarkUnreadAll',
		document:
			'mutation NotificationsMarkUnreadAll($input: NotificationEntityInput!) { notificationMarkUnreadAll(input: $input) { lastSyncId notifications { __typename actor { id name title } archivedAt botActor { id name } category createdAt emailedAt externalUserActor { id name } id readAt snoozedUntilAt type unsnoozedAt updatedAt user { id name title } } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'NotificationEntityInput',
					description:
						'The entity or notification group whose notifications to change. Supply exactly one identifier.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'NotificationBatchActionPayload' },
	}),
	'notifications.snoozeAll': () => ({
		id: 'notifications.snoozeAll',
		kind: 'mutation',
		field: 'notificationSnoozeAll',
		document:
			'mutation NotificationsSnoozeAll($input: NotificationEntityInput!, $snoozedUntilAt: DateTime!) { notificationSnoozeAll(input: $input, snoozedUntilAt: $snoozedUntilAt) { lastSyncId notifications { __typename actor { id name title } archivedAt botActor { id name } category createdAt emailedAt externalUserActor { id name } id readAt snoozedUntilAt type unsnoozedAt updatedAt user { id name title } } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'NotificationEntityInput',
					description:
						'The entity or notification group whose notifications to change. Supply exactly one identifier.',
				},
				snoozedUntilAt: {
					type: 'string',
					description:
						'The time until a notification will be snoozed. After that it will appear in the inbox again.',
				},
			},
			additionalProperties: false,
			required: ['input', 'snoozedUntilAt'],
		},
		output: { $ref: 'NotificationBatchActionPayload' },
	}),
	'notifications.unarchive': () => ({
		id: 'notifications.unarchive',
		kind: 'mutation',
		field: 'notificationUnarchive',
		document:
			'mutation NotificationsUnarchive($id: String!) { notificationUnarchive(id: $id) { entity { __typename actor { id name title } archivedAt botActor { id name } category createdAt emailedAt externalUserActor { id name } id readAt snoozedUntilAt type unsnoozedAt updatedAt user { id name title } } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The id of the notification to unarchive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'NotificationArchivePayload' },
	}),
	'notifications.unsnoozeAll': () => ({
		id: 'notifications.unsnoozeAll',
		kind: 'mutation',
		field: 'notificationUnsnoozeAll',
		document:
			'mutation NotificationsUnsnoozeAll($input: NotificationEntityInput!, $unsnoozedAt: DateTime!) { notificationUnsnoozeAll(input: $input, unsnoozedAt: $unsnoozedAt) { lastSyncId notifications { __typename actor { id name title } archivedAt botActor { id name } category createdAt emailedAt externalUserActor { id name } id readAt snoozedUntilAt type unsnoozedAt updatedAt user { id name title } } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'NotificationEntityInput',
					description:
						'The entity or notification group whose notifications to change. Supply exactly one identifier.',
				},
				unsnoozedAt: {
					type: 'string',
					description: 'The time when the notification was unsnoozed.',
				},
			},
			additionalProperties: false,
			required: ['input', 'unsnoozedAt'],
		},
		output: { $ref: 'NotificationBatchActionPayload' },
	}),
	'notifications.update': () => ({
		id: 'notifications.update',
		kind: 'mutation',
		field: 'notificationUpdate',
		document:
			'mutation NotificationsUpdate($id: String!, $input: NotificationUpdateInput!) { notificationUpdate(id: $id, input: $input) { lastSyncId notification { __typename actor { id name title } archivedAt botActor { id name } category createdAt emailedAt externalUserActor { id name } id readAt snoozedUntilAt type unsnoozedAt updatedAt user { id name title } } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the notification to update.',
				},
				input: {
					$ref: 'NotificationUpdateInput',
					description:
						'A partial notification object to update the notification with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'NotificationPayload' },
	}),
	'notifications.updateInbox': () => ({
		id: 'notifications.updateInbox',
		kind: 'mutation',
		field: 'inboxNotificationUpdate',
		document:
			'mutation NotificationsUpdateInbox($id: String!, $input: InboxNotificationUpdateInput!) { inboxNotificationUpdate(id: $id, input: $input) { lastSyncId notification { __typename actor { id name title } archivedAt botActor { id name } category createdAt emailedAt externalUserActor { id name } id readAt snoozedUntilAt type unsnoozedAt updatedAt user { id name title } } success updatedNotifications { __typename actor { id name title } archivedAt botActor { id name } category createdAt emailedAt externalUserActor { id name } id readAt snoozedUntilAt type unsnoozedAt updatedAt user { id name title } } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the inbox notification to update.',
				},
				input: {
					$ref: 'InboxNotificationUpdateInput',
					description: 'The inbox state changes to apply.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'InboxNotificationUpdatePayload' },
	}),
	'oauthApplications.archive': () => ({
		id: 'oauthApplications.archive',
		kind: 'mutation',
		field: 'oauthApplicationArchive',
		document:
			'mutation OauthApplicationsArchive($id: String!) { oauthApplicationArchive(id: $id) { success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the OAuth application to archive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'OAuthApplicationArchivePayload' },
	}),
	'oauthApplications.codingSessionTrustedSource': () => ({
		id: 'oauthApplications.codingSessionTrustedSource',
		kind: 'query',
		field: 'oauthApplicationCodingSessionTrustedSource',
		document:
			'query OauthApplicationsCodingSessionTrustedSource { oauthApplicationCodingSessionTrustedSource { disabledReason enabled } }',
		input: { type: 'object', properties: {}, additionalProperties: false },
		output: { $ref: 'OAuthApplicationCodingSessionTrustedSource' },
	}),
	'oauthApplications.create': () => ({
		id: 'oauthApplications.create',
		kind: 'mutation',
		field: 'oauthApplicationCreate',
		document:
			'mutation OauthApplicationsCreate($input: OAuthApplicationCreateInput!) { oauthApplicationCreate(input: $input) { application { clientId createdAt description developer developerUrl distribution grantTypes id imageUrl name redirectUris requireTokenBinding updatedAt webhookEnabled webhookResourceTypes webhookUrl } clientSecret success webhookSecret } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'OAuthApplicationCreateInput',
					description: 'The OAuth application object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'OAuthApplicationCreatePayload' },
	}),
	'oauthApplications.get': () => ({
		id: 'oauthApplications.get',
		kind: 'query',
		field: 'oauthApplication',
		document:
			'query OauthApplicationsGet($id: String!) { oauthApplication(id: $id) { clientId createdAt description developer developerUrl distribution grantTypes id imageUrl name redirectUris requireTokenBinding updatedAt webhookEnabled webhookResourceTypes webhookUrl } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the OAuth application to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'OAuthApplication' },
	}),
	'oauthApplications.list': () => ({
		id: 'oauthApplications.list',
		kind: 'query',
		field: 'oauthApplications',
		document:
			'query OauthApplicationsList { oauthApplications { clientId createdAt description developer developerUrl distribution grantTypes id imageUrl name redirectUris requireTokenBinding updatedAt webhookEnabled webhookResourceTypes webhookUrl } }',
		input: { type: 'object', properties: {}, additionalProperties: false },
		output: { type: 'array', items: { $ref: 'OAuthApplication' } },
	}),
	'oauthApplications.rotateSecret': () => ({
		id: 'oauthApplications.rotateSecret',
		kind: 'mutation',
		field: 'oauthApplicationRotateSecret',
		document:
			'mutation OauthApplicationsRotateSecret($id: String!) { oauthApplicationRotateSecret(id: $id) { clientSecret success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the OAuth application for which to rotate the secret.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'OAuthApplicationRotateSecretPayload' },
	}),
	'oauthApplications.rotateWebhookSecret': () => ({
		id: 'oauthApplications.rotateWebhookSecret',
		kind: 'mutation',
		field: 'oauthApplicationRotateWebhookSecret',
		document:
			'mutation OauthApplicationsRotateWebhookSecret($id: String!) { oauthApplicationRotateWebhookSecret(id: $id) { success webhookSecret } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the OAuth application for which to rotate the webhook secret.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'OAuthApplicationRotateWebhookSecretPayload' },
	}),
	'oauthApplications.update': () => ({
		id: 'oauthApplications.update',
		kind: 'mutation',
		field: 'oauthApplicationUpdate',
		document:
			'mutation OauthApplicationsUpdate($id: String!, $input: OAuthApplicationUpdateInput!) { oauthApplicationUpdate(id: $id, input: $input) { application { clientId createdAt description developer developerUrl distribution grantTypes id imageUrl name redirectUris requireTokenBinding updatedAt webhookEnabled webhookResourceTypes webhookUrl } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the OAuth application to update.',
				},
				input: {
					$ref: 'OAuthApplicationUpdateInput',
					description: 'A partial OAuth application object to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'OAuthApplicationPayload' },
	}),
	'organizationDomains.delete': () => ({
		id: 'organizationDomains.delete',
		kind: 'mutation',
		field: 'organizationDomainDelete',
		document:
			'mutation OrganizationDomainsDelete($id: String!) { organizationDomainDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the domain to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'organizationInvites.create': () => ({
		id: 'organizationInvites.create',
		kind: 'mutation',
		field: 'organizationInviteCreate',
		document:
			'mutation OrganizationInvitesCreate($input: OrganizationInviteCreateInput!) { organizationInviteCreate(input: $input) { lastSyncId organizationInvite { acceptedAt archivedAt createdAt email expiresAt external id invitee { id name title } inviter { id name title } metadata organization { id name } role updatedAt } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'OrganizationInviteCreateInput',
					description: 'The organization invite object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'OrganizationInvitePayload' },
	}),
	'organizationInvites.delete': () => ({
		id: 'organizationInvites.delete',
		kind: 'mutation',
		field: 'organizationInviteDelete',
		document:
			'mutation OrganizationInvitesDelete($id: String!) { organizationInviteDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the organization invite to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'organizationInvites.details': () => ({
		id: 'organizationInvites.details',
		kind: 'query',
		field: 'organizationInviteDetails',
		document:
			'query OrganizationInvitesDetails($id: String!) { organizationInviteDetails(id: $id) { __typename ... on OrganizationAcceptedOrExpiredInviteDetailsPayload { __typename status } ... on OrganizationInviteFullDetailsPayload { __typename accepted allowedAuthServices createdAt email expired inviter organizationId organizationLogoUrl organizationName role status } } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the invite to retrieve details for.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'OrganizationInviteDetailsPayload' },
	}),
	'organizationInvites.get': () => ({
		id: 'organizationInvites.get',
		kind: 'query',
		field: 'organizationInvite',
		document:
			'query OrganizationInvitesGet($id: String!) { organizationInvite(id: $id) { acceptedAt archivedAt createdAt email expiresAt external id invitee { id name title } inviter { id name title } metadata organization { id name } role updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the invite to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'OrganizationInvite' },
	}),
	'organizationInvites.list': () => ({
		id: 'organizationInvites.list',
		kind: 'query',
		field: 'organizationInvites',
		document:
			'query OrganizationInvitesList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { organizationInvites(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { acceptedAt archivedAt createdAt email expiresAt external id invitee { id name title } inviter { id name title } metadata organization { id name } role updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'OrganizationInviteConnection' },
	}),
	'organizationInvites.resend': () => ({
		id: 'organizationInvites.resend',
		kind: 'mutation',
		field: 'resendOrganizationInvite',
		document:
			'mutation OrganizationInvitesResend($id: String!) { resendOrganizationInvite(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the organization invite to re-send.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'organizationInvites.resendByEmail': () => ({
		id: 'organizationInvites.resendByEmail',
		kind: 'mutation',
		field: 'resendOrganizationInviteByEmail',
		document:
			'mutation OrganizationInvitesResendByEmail($email: String!) { resendOrganizationInviteByEmail(email: $email) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				email: {
					type: 'string',
					description:
						'The email address tied to the organization invite to re-send.',
				},
			},
			additionalProperties: false,
			required: ['email'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'organizationInvites.update': () => ({
		id: 'organizationInvites.update',
		kind: 'mutation',
		field: 'organizationInviteUpdate',
		document:
			'mutation OrganizationInvitesUpdate($id: String!, $input: OrganizationInviteUpdateInput!) { organizationInviteUpdate(id: $id, input: $input) { lastSyncId organizationInvite { acceptedAt archivedAt createdAt email expiresAt external id invitee { id name title } inviter { id name title } metadata organization { id name } role updatedAt } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the organization invite to update.',
				},
				input: {
					$ref: 'OrganizationInviteUpdateInput',
					description: 'The updates to make to the organization invite object.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'OrganizationInvitePayload' },
	}),
	'organizations.exists': () => ({
		id: 'organizations.exists',
		kind: 'query',
		field: 'organizationExists',
		document:
			'query OrganizationsExists($urlKey: String!) { organizationExists(urlKey: $urlKey) { exists success } }',
		input: {
			type: 'object',
			properties: {
				urlKey: {
					type: 'string',
					description: 'The URL key of the workspace to check.',
				},
			},
			additionalProperties: false,
			required: ['urlKey'],
		},
		output: { $ref: 'OrganizationExistsPayload' },
	}),
	'organizations.get': () => ({
		id: 'organizations.get',
		kind: 'query',
		field: 'organization',
		document:
			'query OrganizationsGet { organization { aiDiscussionSummariesEnabled aiThreadSummariesEnabled allowedFileUploadContentTypes archivedAt authSettings createdAt createdIssueCount customerCount customersConfiguration customersEnabled defaultFeedSummarySchedule defaultHomeView defaultHomeViewTargetId deletionRequestedAt feedEnabled fiscalYearStartMonth gitBranchFormat gitLinkbackDescriptionsEnabled gitLinkbackMessagesEnabled gitPublicLinkbackMessagesEnabled hipaaComplianceEnabled id initiativeUpdateReminderFrequencyInWeeks initiativeUpdateRemindersDay initiativeUpdateRemindersHour logoUrl name periodUploadVolume previousUrlKeys projectStatuses { id name } projectUpdateReminderFrequencyInWeeks projectUpdateRemindersDay projectUpdateRemindersHour pullRequestIssueMode pullRequestTourEnabled releaseChannel releasesEnabled roadmapEnabled samlEnabled scimEnabled securitySettings slackProjectChannelIntegration { id } slackProjectChannelPrefix subscription { id } suggestedBranchNameEnabled themeSettings trialEndsAt trialStartsAt updatedAt urlKey userCount } }',
		input: { type: 'object', properties: {}, additionalProperties: false },
		output: { $ref: 'Organization' },
	}),
	'organizations.quotas': () => ({
		id: 'organizations.quotas',
		kind: 'query',
		field: 'quotas',
		document:
			'query OrganizationsQuotas($after: String, $before: String, $filter: OrganizationQuotaFilter, $first: Int, $last: Int) { quotas(after: $after, before: $before, filter: $filter, first: $first, last: $last) { nodes { description id key limit name scope } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'OrganizationQuotaFilter',
					description: 'Limits the returned quotas by key or scope.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'OrganizationQuotaConnection' },
	}),
	'organizations.startTrialForPlan': () => ({
		id: 'organizations.startTrialForPlan',
		kind: 'mutation',
		field: 'organizationStartTrialForPlan',
		document:
			'mutation OrganizationsStartTrialForPlan($input: OrganizationStartTrialInput!) { organizationStartTrialForPlan(input: $input) { success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'OrganizationStartTrialInput',
					description: 'Plan details for trial',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'OrganizationStartTrialPayload' },
	}),
	'organizations.update': () => ({
		id: 'organizations.update',
		kind: 'mutation',
		field: 'organizationUpdate',
		document:
			'mutation OrganizationsUpdate($input: OrganizationUpdateInput!) { organizationUpdate(input: $input) { lastSyncId organization { aiDiscussionSummariesEnabled aiThreadSummariesEnabled allowedFileUploadContentTypes archivedAt authSettings createdAt createdIssueCount customerCount customersConfiguration customersEnabled defaultFeedSummarySchedule defaultHomeView defaultHomeViewTargetId deletionRequestedAt feedEnabled fiscalYearStartMonth gitBranchFormat gitLinkbackDescriptionsEnabled gitLinkbackMessagesEnabled gitPublicLinkbackMessagesEnabled hipaaComplianceEnabled id initiativeUpdateReminderFrequencyInWeeks initiativeUpdateRemindersDay initiativeUpdateRemindersHour logoUrl name periodUploadVolume previousUrlKeys projectStatuses { id name } projectUpdateReminderFrequencyInWeeks projectUpdateRemindersDay projectUpdateRemindersHour pullRequestIssueMode pullRequestTourEnabled releaseChannel releasesEnabled roadmapEnabled samlEnabled scimEnabled securitySettings slackProjectChannelIntegration { id } slackProjectChannelPrefix subscription { id } suggestedBranchNameEnabled themeSettings trialEndsAt trialStartsAt updatedAt urlKey userCount } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'OrganizationUpdateInput',
					description:
						'A partial workspace object to update the workspace with.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'OrganizationPayload' },
	}),
	'projectLabels.create': () => ({
		id: 'projectLabels.create',
		kind: 'mutation',
		field: 'projectLabelCreate',
		document:
			'mutation ProjectLabelsCreate($input: ProjectLabelCreateInput!, $replaceTeamLabels: Boolean) { projectLabelCreate(input: $input, replaceTeamLabels: $replaceTeamLabels) { lastSyncId projectLabel { archivedAt color createdAt creator { id name title } description groupType id inheritedFrom { id name } isGroup lastAppliedAt name organization { id name } parent { id name } retiredBy { id name title } team { id key name } updatedAt } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'ProjectLabelCreateInput',
					description: 'The project label to create.',
				},
				replaceTeamLabels: {
					type: 'boolean',
					description:
						'Whether to replace all team-specific labels with the same name with this newly created workspace label (default: false).',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'ProjectLabelPayload' },
	}),
	'projectLabels.delete': () => ({
		id: 'projectLabels.delete',
		kind: 'mutation',
		field: 'projectLabelDelete',
		document:
			'mutation ProjectLabelsDelete($id: String!) { projectLabelDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the label to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'projectLabels.get': () => ({
		id: 'projectLabels.get',
		kind: 'query',
		field: 'projectLabel',
		document:
			'query ProjectLabelsGet($id: String!) { projectLabel(id: $id) { archivedAt color createdAt creator { id name title } description groupType id inheritedFrom { id name } isGroup lastAppliedAt name organization { id name } parent { id name } retiredBy { id name title } team { id key name } updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The UUID of the project label.' },
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ProjectLabel' },
	}),
	'projectLabels.list': () => ({
		id: 'projectLabels.list',
		kind: 'query',
		field: 'projectLabels',
		document:
			'query ProjectLabelsList($after: String, $before: String, $filter: ProjectLabelFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { projectLabels(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt color createdAt creator { id name title } description groupType id inheritedFrom { id name } isGroup lastAppliedAt name organization { id name } parent { id name } retiredBy { id name title } team { id key name } updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'ProjectLabelFilter',
					description: 'Filter returned project labels.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'ProjectLabelConnection' },
	}),
	'projectLabels.restore': () => ({
		id: 'projectLabels.restore',
		kind: 'mutation',
		field: 'projectLabelRestore',
		document:
			'mutation ProjectLabelsRestore($id: String!) { projectLabelRestore(id: $id) { lastSyncId projectLabel { archivedAt color createdAt creator { id name title } description groupType id inheritedFrom { id name } isGroup lastAppliedAt name organization { id name } parent { id name } retiredBy { id name title } team { id key name } updatedAt } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the label to restore.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ProjectLabelPayload' },
	}),
	'projectLabels.retire': () => ({
		id: 'projectLabels.retire',
		kind: 'mutation',
		field: 'projectLabelRetire',
		document:
			'mutation ProjectLabelsRetire($id: String!) { projectLabelRetire(id: $id) { lastSyncId projectLabel { archivedAt color createdAt creator { id name title } description groupType id inheritedFrom { id name } isGroup lastAppliedAt name organization { id name } parent { id name } retiredBy { id name title } team { id key name } updatedAt } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the label to retire.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ProjectLabelPayload' },
	}),
	'projectLabels.update': () => ({
		id: 'projectLabels.update',
		kind: 'mutation',
		field: 'projectLabelUpdate',
		document:
			'mutation ProjectLabelsUpdate($id: String!, $input: ProjectLabelUpdateInput!, $replaceTeamLabels: Boolean) { projectLabelUpdate(id: $id, input: $input, replaceTeamLabels: $replaceTeamLabels) { lastSyncId projectLabel { archivedAt color createdAt creator { id name title } description groupType id inheritedFrom { id name } isGroup lastAppliedAt name organization { id name } parent { id name } retiredBy { id name title } team { id key name } updatedAt } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the label to update.',
				},
				input: {
					$ref: 'ProjectLabelUpdateInput',
					description: 'A partial label object to update.',
				},
				replaceTeamLabels: {
					type: 'boolean',
					description:
						'Whether to replace all team-specific labels with the same name with this updated workspace label (default: false).',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'ProjectLabelPayload' },
	}),
	'projectMilestones.create': () => ({
		id: 'projectMilestones.create',
		kind: 'mutation',
		field: 'projectMilestoneCreate',
		document:
			'mutation ProjectMilestonesCreate($input: ProjectMilestoneCreateInput!) { projectMilestoneCreate(input: $input) { lastSyncId projectMilestone { archivedAt createdAt description documentContent { id } id name progress project { id name } sortOrder status targetDate updatedAt } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'ProjectMilestoneCreateInput',
					description: 'The project milestone to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'ProjectMilestonePayload' },
	}),
	'projectMilestones.delete': () => ({
		id: 'projectMilestones.delete',
		kind: 'mutation',
		field: 'projectMilestoneDelete',
		document:
			'mutation ProjectMilestonesDelete($id: String!) { projectMilestoneDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the project milestone to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'projectMilestones.get': () => ({
		id: 'projectMilestones.get',
		kind: 'query',
		field: 'projectMilestone',
		document:
			'query ProjectMilestonesGet($id: String!) { projectMilestone(id: $id) { archivedAt createdAt description documentContent { id } id name progress project { id name } sortOrder status targetDate updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The UUID of the milestone.' },
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ProjectMilestone' },
	}),
	'projectMilestones.list': () => ({
		id: 'projectMilestones.list',
		kind: 'query',
		field: 'projectMilestones',
		document:
			'query ProjectMilestonesList($after: String, $before: String, $filter: ProjectMilestoneFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { projectMilestones(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt createdAt description documentContent { id } id name progress project { id name } sortOrder status targetDate updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'ProjectMilestoneFilter',
					description: 'Filter returned project milestones.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'ProjectMilestoneConnection' },
	}),
	'projectMilestones.move': () => ({
		id: 'projectMilestones.move',
		kind: 'mutation',
		field: 'projectMilestoneMove',
		document:
			'mutation ProjectMilestonesMove($id: String!, $input: ProjectMilestoneMoveInput!) { projectMilestoneMove(id: $id, input: $input) { lastSyncId previousIssueTeamIds { issueId teamId } previousProjectTeamIds { projectId teamIds } projectMilestone { archivedAt createdAt description documentContent { id } id name progress project { id name } sortOrder status targetDate updatedAt } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the project milestone to move.',
				},
				input: {
					$ref: 'ProjectMilestoneMoveInput',
					description:
						'The project to move the milestone to, as well as any additional options need to make a successful move, or undo a previous move.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'ProjectMilestoneMovePayload' },
	}),
	'projectMilestones.update': () => ({
		id: 'projectMilestones.update',
		kind: 'mutation',
		field: 'projectMilestoneUpdate',
		document:
			'mutation ProjectMilestonesUpdate($id: String!, $input: ProjectMilestoneUpdateInput!) { projectMilestoneUpdate(id: $id, input: $input) { lastSyncId projectMilestone { archivedAt createdAt description documentContent { id } id name progress project { id name } sortOrder status targetDate updatedAt } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the project milestone to update. Also the identifier from the URL is accepted.',
				},
				input: {
					$ref: 'ProjectMilestoneUpdateInput',
					description: 'A partial object to update the project milestone with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'ProjectMilestonePayload' },
	}),
	'projectRelations.create': () => ({
		id: 'projectRelations.create',
		kind: 'mutation',
		field: 'projectRelationCreate',
		document:
			'mutation ProjectRelationsCreate($input: ProjectRelationCreateInput!) { projectRelationCreate(input: $input) { lastSyncId projectRelation { anchorType archivedAt createdAt id project { id name } projectMilestone { id name } relatedAnchorType relatedProject { id name } relatedProjectMilestone { id name } type updatedAt user { id name title } } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'ProjectRelationCreateInput',
					description: 'The project relation to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'ProjectRelationPayload' },
	}),
	'projectRelations.delete': () => ({
		id: 'projectRelations.delete',
		kind: 'mutation',
		field: 'projectRelationDelete',
		document:
			'mutation ProjectRelationsDelete($id: String!) { projectRelationDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the project relation to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'projectRelations.get': () => ({
		id: 'projectRelations.get',
		kind: 'query',
		field: 'projectRelation',
		document:
			'query ProjectRelationsGet($id: String!) { projectRelation(id: $id) { anchorType archivedAt createdAt id project { id name } projectMilestone { id name } relatedAnchorType relatedProject { id name } relatedProjectMilestone { id name } type updatedAt user { id name title } } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The UUID of the project relation.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ProjectRelation' },
	}),
	'projectRelations.list': () => ({
		id: 'projectRelations.list',
		kind: 'query',
		field: 'projectRelations',
		document:
			'query ProjectRelationsList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { projectRelations(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { anchorType archivedAt createdAt id project { id name } projectMilestone { id name } relatedAnchorType relatedProject { id name } relatedProjectMilestone { id name } type updatedAt user { id name title } } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'ProjectRelationConnection' },
	}),
	'projectRelations.update': () => ({
		id: 'projectRelations.update',
		kind: 'mutation',
		field: 'projectRelationUpdate',
		document:
			'mutation ProjectRelationsUpdate($id: String!, $input: ProjectRelationUpdateInput!) { projectRelationUpdate(id: $id, input: $input) { lastSyncId projectRelation { anchorType archivedAt createdAt id project { id name } projectMilestone { id name } relatedAnchorType relatedProject { id name } relatedProjectMilestone { id name } type updatedAt user { id name title } } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the project relation to update.',
				},
				input: {
					$ref: 'ProjectRelationUpdateInput',
					description: 'The properties of the project relation to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'ProjectRelationPayload' },
	}),
	'projectStatuses.archive': () => ({
		id: 'projectStatuses.archive',
		kind: 'mutation',
		field: 'projectStatusArchive',
		document:
			'mutation ProjectStatusesArchive($id: String!) { projectStatusArchive(id: $id) { entity { archivedAt color createdAt description id indefinite name position type updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the project status to archive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ProjectStatusArchivePayload' },
	}),
	'projectStatuses.create': () => ({
		id: 'projectStatuses.create',
		kind: 'mutation',
		field: 'projectStatusCreate',
		document:
			'mutation ProjectStatusesCreate($input: ProjectStatusCreateInput!) { projectStatusCreate(input: $input) { lastSyncId status { archivedAt color createdAt description id indefinite name position type updatedAt } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'ProjectStatusCreateInput',
					description: 'The ProjectStatus object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'ProjectStatusPayload' },
	}),
	'projectStatuses.get': () => ({
		id: 'projectStatuses.get',
		kind: 'query',
		field: 'projectStatus',
		document:
			'query ProjectStatusesGet($id: String!) { projectStatus(id: $id) { archivedAt color createdAt description id indefinite name position type updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The UUID of the project status.' },
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ProjectStatus' },
	}),
	'projectStatuses.list': () => ({
		id: 'projectStatuses.list',
		kind: 'query',
		field: 'projectStatuses',
		document:
			'query ProjectStatusesList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { projectStatuses(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt color createdAt description id indefinite name position type updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'ProjectStatusConnection' },
	}),
	'projectStatuses.unarchive': () => ({
		id: 'projectStatuses.unarchive',
		kind: 'mutation',
		field: 'projectStatusUnarchive',
		document:
			'mutation ProjectStatusesUnarchive($id: String!) { projectStatusUnarchive(id: $id) { entity { archivedAt color createdAt description id indefinite name position type updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the project status to unarchive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ProjectStatusArchivePayload' },
	}),
	'projectStatuses.update': () => ({
		id: 'projectStatuses.update',
		kind: 'mutation',
		field: 'projectStatusUpdate',
		document:
			'mutation ProjectStatusesUpdate($id: String!, $input: ProjectStatusUpdateInput!) { projectStatusUpdate(id: $id, input: $input) { lastSyncId status { archivedAt color createdAt description id indefinite name position type updatedAt } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the project status to update.',
				},
				input: {
					$ref: 'ProjectStatusUpdateInput',
					description:
						'A partial ProjectStatus object to update the ProjectStatus with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'ProjectStatusPayload' },
	}),
	'projectUpdates.archive': () => ({
		id: 'projectUpdates.archive',
		kind: 'mutation',
		field: 'projectUpdateArchive',
		document:
			'mutation ProjectUpdatesArchive($id: String!) { projectUpdateArchive(id: $id) { entity { archivedAt body commentCount createdAt diff diffMarkdown editedAt health id isDiffHidden isStale project { id name } reactionData reactions { id } shortSummary slugId updatedAt url user { id name title } } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the project update to archive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ProjectUpdateArchivePayload' },
	}),
	'projectUpdates.create': () => ({
		id: 'projectUpdates.create',
		kind: 'mutation',
		field: 'projectUpdateCreate',
		document:
			'mutation ProjectUpdatesCreate($input: ProjectUpdateCreateInput!) { projectUpdateCreate(input: $input) { lastSyncId projectUpdate { archivedAt body commentCount createdAt diff diffMarkdown editedAt health id isDiffHidden isStale project { id name } reactionData reactions { id } shortSummary slugId updatedAt url user { id name title } } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'ProjectUpdateCreateInput',
					description: 'Data for the project update to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'ProjectUpdatePayload' },
	}),
	'projectUpdates.get': () => ({
		id: 'projectUpdates.get',
		kind: 'query',
		field: 'projectUpdate',
		document:
			'query ProjectUpdatesGet($id: String!, $projectId: String) { projectUpdate(id: $id, projectId: $projectId) { archivedAt body commentCount createdAt diff diffMarkdown editedAt health id isDiffHidden isStale project { id name } reactionData reactions { id } shortSummary slugId updatedAt url user { id name title } } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the project update to retrieve.',
				},
				projectId: {
					type: 'string',
					description:
						'The id or URL slug of the project containing the update. When provided, the update is resolved by id or URL slug within that project.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ProjectUpdate' },
	}),
	'projectUpdates.list': () => ({
		id: 'projectUpdates.list',
		kind: 'query',
		field: 'projectUpdates',
		document:
			'query ProjectUpdatesList($after: String, $before: String, $filter: ProjectUpdateFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { projectUpdates(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt body commentCount createdAt diff diffMarkdown editedAt health id isDiffHidden isStale project { id name } reactionData reactions { id } shortSummary slugId updatedAt url user { id name title } } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'ProjectUpdateFilter',
					description: 'Filter returned project updates.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'ProjectUpdateConnection' },
	}),
	'projectUpdates.unarchive': () => ({
		id: 'projectUpdates.unarchive',
		kind: 'mutation',
		field: 'projectUpdateUnarchive',
		document:
			'mutation ProjectUpdatesUnarchive($id: String!) { projectUpdateUnarchive(id: $id) { entity { archivedAt body commentCount createdAt diff diffMarkdown editedAt health id isDiffHidden isStale project { id name } reactionData reactions { id } shortSummary slugId updatedAt url user { id name title } } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the project update to unarchive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ProjectUpdateArchivePayload' },
	}),
	'projectUpdates.update': () => ({
		id: 'projectUpdates.update',
		kind: 'mutation',
		field: 'projectUpdateUpdate',
		document:
			'mutation ProjectUpdatesUpdate($id: String!, $input: ProjectUpdateUpdateInput!) { projectUpdateUpdate(id: $id, input: $input) { lastSyncId projectUpdate { archivedAt body commentCount createdAt diff diffMarkdown editedAt health id isDiffHidden isStale project { id name } reactionData reactions { id } shortSummary slugId updatedAt url user { id name title } } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the project update to update.',
				},
				input: {
					$ref: 'ProjectUpdateUpdateInput',
					description: 'The properties of the project update to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'ProjectUpdatePayload' },
	}),
	'projects.addLabel': () => ({
		id: 'projects.addLabel',
		kind: 'mutation',
		field: 'projectAddLabel',
		document:
			'mutation ProjectsAddLabel($id: String!, $labelId: String!) { projectAddLabel(id: $id, labelId: $labelId) { lastSyncId project { archivedAt autoArchivedAt canceledAt color completedAt completedIssueCountHistory completedScopeHistory content convertedFromIssue { id identifier title } createdAt creator { id name title } description documentContent { id } favorite { id } frequencyResolution health healthUpdatedAt icon id inProgressScopeHistory integrationsSettings { id } issueCountHistory labelIds lastAppliedTemplate { id name } lastUpdate { id } lead { id name title } microsoftTeamsChannelId name priority priorityLabel prioritySortOrder progress projectUpdateRemindersPausedUntilAt resourceCount scope scopeHistory slackChannelId slugId sortOrder startDate startDateResolution startedAt status { id name } syncedWith { id } targetDate targetDateResolution trashed updateReminderFrequency updateReminderFrequencyInWeeks updateRemindersDay updateRemindersHour updatedAt url } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the project to add the label to.',
				},
				labelId: {
					type: 'string',
					description: 'The identifier of the label to add.',
				},
			},
			additionalProperties: false,
			required: ['id', 'labelId'],
		},
		output: { $ref: 'ProjectPayload' },
	}),
	'projects.createUpdateReminder': () => ({
		id: 'projects.createUpdateReminder',
		kind: 'mutation',
		field: 'createProjectUpdateReminder',
		document:
			'mutation ProjectsCreateUpdateReminder($projectId: String!, $userId: String) { createProjectUpdateReminder(projectId: $projectId, userId: $userId) { lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				projectId: {
					type: 'string',
					description: 'The identifier of the project to remind about.',
				},
				userId: {
					type: 'string',
					description:
						'The user identifier to whom the notification will be sent. By default, it is set to the project lead.',
				},
			},
			additionalProperties: false,
			required: ['projectId'],
		},
		output: { $ref: 'ProjectUpdateReminderPayload' },
	}),
	'projects.externalSyncDisable': () => ({
		id: 'projects.externalSyncDisable',
		kind: 'mutation',
		field: 'projectExternalSyncDisable',
		document:
			'mutation ProjectsExternalSyncDisable($projectId: String!, $syncSource: ExternalSyncService!) { projectExternalSyncDisable(projectId: $projectId, syncSource: $syncSource) { lastSyncId project { archivedAt autoArchivedAt canceledAt color completedAt completedIssueCountHistory completedScopeHistory content convertedFromIssue { id identifier title } createdAt creator { id name title } description documentContent { id } favorite { id } frequencyResolution health healthUpdatedAt icon id inProgressScopeHistory integrationsSettings { id } issueCountHistory labelIds lastAppliedTemplate { id name } lastUpdate { id } lead { id name title } microsoftTeamsChannelId name priority priorityLabel prioritySortOrder progress projectUpdateRemindersPausedUntilAt resourceCount scope scopeHistory slackChannelId slugId sortOrder startDate startDateResolution startedAt status { id name } syncedWith { id } targetDate targetDateResolution trashed updateReminderFrequency updateReminderFrequencyInWeeks updateRemindersDay updateRemindersHour updatedAt url } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				projectId: {
					type: 'string',
					description: 'The ID of the project to disable external sync for.',
				},
				syncSource: {
					$ref: 'ExternalSyncService',
					description: 'The source of the external sync to disable.',
				},
			},
			additionalProperties: false,
			required: ['projectId', 'syncSource'],
		},
		output: { $ref: 'ProjectPayload' },
	}),
	'projects.filterSuggestion': () => ({
		id: 'projects.filterSuggestion',
		kind: 'query',
		field: 'projectFilterSuggestion',
		document:
			'query ProjectsFilterSuggestion($prompt: String!, $teamId: String) { projectFilterSuggestion(prompt: $prompt, teamId: $teamId) { filter logId } }',
		input: {
			type: 'object',
			properties: {
				prompt: {
					type: 'string',
					description: 'Text describing the projects to match.',
				},
				teamId: {
					type: 'string',
					description:
						'[Internal] The ID of the team if filtering a team view.',
				},
			},
			additionalProperties: false,
			required: ['prompt'],
		},
		output: { $ref: 'ProjectFilterSuggestionPayload' },
	}),
	'projects.removeLabel': () => ({
		id: 'projects.removeLabel',
		kind: 'mutation',
		field: 'projectRemoveLabel',
		document:
			'mutation ProjectsRemoveLabel($id: String!, $labelId: String!) { projectRemoveLabel(id: $id, labelId: $labelId) { lastSyncId project { archivedAt autoArchivedAt canceledAt color completedAt completedIssueCountHistory completedScopeHistory content convertedFromIssue { id identifier title } createdAt creator { id name title } description documentContent { id } favorite { id } frequencyResolution health healthUpdatedAt icon id inProgressScopeHistory integrationsSettings { id } issueCountHistory labelIds lastAppliedTemplate { id name } lastUpdate { id } lead { id name title } microsoftTeamsChannelId name priority priorityLabel prioritySortOrder progress projectUpdateRemindersPausedUntilAt resourceCount scope scopeHistory slackChannelId slugId sortOrder startDate startDateResolution startedAt status { id name } syncedWith { id } targetDate targetDateResolution trashed updateReminderFrequency updateReminderFrequencyInWeeks updateRemindersDay updateRemindersHour updatedAt url } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the project to remove the label from.',
				},
				labelId: {
					type: 'string',
					description: 'The identifier of the label to remove.',
				},
			},
			additionalProperties: false,
			required: ['id', 'labelId'],
		},
		output: { $ref: 'ProjectPayload' },
	}),
	'projects.search': () => ({
		id: 'projects.search',
		kind: 'query',
		field: 'searchProjects',
		document:
			'query ProjectsSearch($after: String, $before: String, $first: Int, $includeArchived: Boolean, $includeComments: Boolean, $last: Int, $orderBy: PaginationOrderBy, $teamId: String, $term: String!) { searchProjects(after: $after, before: $before, first: $first, includeArchived: $includeArchived, includeComments: $includeComments, last: $last, orderBy: $orderBy, teamId: $teamId, term: $term) { archivePayload { archive databaseVersion includesDependencies totalCount } nodes { archivedAt autoArchivedAt canceledAt color completedAt completedIssueCountHistory completedScopeHistory content convertedFromIssue { id identifier title } createdAt creator { id name title } description documentContent { id } favorite { id } frequencyResolution health healthUpdatedAt icon id inProgressScopeHistory integrationsSettings { id } issueCountHistory labelIds lastAppliedTemplate { id name } lastUpdate { id } lead { id name title } metadata microsoftTeamsChannelId name priority priorityLabel prioritySortOrder progress projectUpdateRemindersPausedUntilAt resourceCount scope scopeHistory slackChannelId slugId sortOrder startDate startDateResolution startedAt status { id name } syncedWith { id } targetDate targetDateResolution trashed updateReminderFrequency updateReminderFrequencyInWeeks updateRemindersDay updateRemindersHour updatedAt url } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } totalCount } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				includeComments: {
					type: 'boolean',
					description:
						'Include comment text when searching issues. Defaults to false; ignored for project and document searches.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
				teamId: {
					type: 'string',
					description:
						'UUID of a team to restrict results to. Omit or pass null to search all accessible teams.',
				},
				term: {
					type: 'string',
					description:
						'The text to search for, from 1 to 1024 characters. You can use keywords or a natural-language description; search combines text matching with relevance by meaning.',
				},
			},
			additionalProperties: false,
			required: ['term'],
		},
		output: { $ref: 'ProjectSearchPayload' },
	}),
	'projects.unarchive': () => ({
		id: 'projects.unarchive',
		kind: 'mutation',
		field: 'projectUnarchive',
		document:
			'mutation ProjectsUnarchive($id: String!) { projectUnarchive(id: $id) { entity { archivedAt autoArchivedAt canceledAt color completedAt completedIssueCountHistory completedScopeHistory content convertedFromIssue { id identifier title } createdAt creator { id name title } description documentContent { id } favorite { id } frequencyResolution health healthUpdatedAt icon id inProgressScopeHistory integrationsSettings { id } issueCountHistory labelIds lastAppliedTemplate { id name } lastUpdate { id } lead { id name title } microsoftTeamsChannelId name priority priorityLabel prioritySortOrder progress projectUpdateRemindersPausedUntilAt resourceCount scope scopeHistory slackChannelId slugId sortOrder startDate startDateResolution startedAt status { id name } syncedWith { id } targetDate targetDateResolution trashed updateReminderFrequency updateReminderFrequencyInWeeks updateRemindersDay updateRemindersHour updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the project to restore. Also the identifier from the URL is accepted.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ProjectArchivePayload' },
	}),
	'rateLimitStatus.get': () => ({
		id: 'rateLimitStatus.get',
		kind: 'query',
		field: 'rateLimitStatus',
		document:
			'query RateLimitStatusGet { rateLimitStatus { identifier kind limits { allowedAmount period remainingAmount requestedAmount reset type } } }',
		input: { type: 'object', properties: {}, additionalProperties: false },
		output: { $ref: 'RateLimitPayload' },
	}),
	'reactions.create': () => ({
		id: 'reactions.create',
		kind: 'mutation',
		field: 'reactionCreate',
		document:
			'mutation ReactionsCreate($input: ReactionCreateInput!) { reactionCreate(input: $input) { lastSyncId reaction { archivedAt comment { id } createdAt emoji externalUser { id name } id initiativeUpdate { id } issue { id identifier title } projectUpdate { id } updatedAt user { id name title } } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'ReactionCreateInput',
					description: 'The reaction object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'ReactionPayload' },
	}),
	'reactions.delete': () => ({
		id: 'reactions.delete',
		kind: 'mutation',
		field: 'reactionDelete',
		document:
			'mutation ReactionsDelete($id: String!) { reactionDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the reaction to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'releaseNotes.create': () => ({
		id: 'releaseNotes.create',
		kind: 'mutation',
		field: 'releaseNoteCreate',
		document:
			'mutation ReleaseNotesCreate($input: ReleaseNoteCreateInput!) { releaseNoteCreate(input: $input) { lastSyncId releaseNote { archivedAt createdAt documentContent { id } firstRelease { id name } generationStatus id lastRelease { id name } pipeline { id name } releaseCount releases { id name } slugId title updatedAt url } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'ReleaseNoteCreateInput',
					description: 'The release note fields.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'ReleaseNotePayload' },
	}),
	'releaseNotes.delete': () => ({
		id: 'releaseNotes.delete',
		kind: 'mutation',
		field: 'releaseNoteDelete',
		document:
			'mutation ReleaseNotesDelete($id: String!) { releaseNoteDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the release note to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'releaseNotes.get': () => ({
		id: 'releaseNotes.get',
		kind: 'query',
		field: 'releaseNote',
		document:
			'query ReleaseNotesGet($id: String!) { releaseNote(id: $id) { archivedAt createdAt documentContent { id } firstRelease { id name } generationStatus id lastRelease { id name } pipeline { id name } releaseCount releases { id name } slugId title updatedAt url } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The release note UUID or slug ID.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ReleaseNote' },
	}),
	'releaseNotes.list': () => ({
		id: 'releaseNotes.list',
		kind: 'query',
		field: 'releaseNotes',
		document:
			'query ReleaseNotesList($after: String, $before: String, $filter: ReleaseNoteFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { releaseNotes(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt createdAt documentContent { id } firstRelease { id name } generationStatus id lastRelease { id name } pipeline { id name } releaseCount releases { id name } slugId title updatedAt url } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'ReleaseNoteFilter',
					description: 'Filter returned release notes.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'ReleaseNoteConnection' },
	}),
	'releaseNotes.update': () => ({
		id: 'releaseNotes.update',
		kind: 'mutation',
		field: 'releaseNoteUpdate',
		document:
			'mutation ReleaseNotesUpdate($id: String!, $input: ReleaseNoteUpdateInput!) { releaseNoteUpdate(id: $id, input: $input) { lastSyncId releaseNote { archivedAt createdAt documentContent { id } firstRelease { id name } generationStatus id lastRelease { id name } pipeline { id name } releaseCount releases { id name } slugId title updatedAt url } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the release note to update.',
				},
				input: {
					$ref: 'ReleaseNoteUpdateInput',
					description: 'The fields to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'ReleaseNotePayload' },
	}),
	'releasePipelines.archive': () => ({
		id: 'releasePipelines.archive',
		kind: 'mutation',
		field: 'releasePipelineArchive',
		document:
			'mutation ReleasePipelinesArchive($id: String!) { releasePipelineArchive(id: $id) { entity { approximateReleaseCount archivedAt autoGenerateReleaseNotesOnCompletion createdAt id includePathPatterns isProduction latestReleaseNote { id title } name releaseNoteTemplate { id name } rolloverIssuesOnCompletion slugId trashed type updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the release pipeline to archive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ReleasePipelineArchivePayload' },
	}),
	'releasePipelines.create': () => ({
		id: 'releasePipelines.create',
		kind: 'mutation',
		field: 'releasePipelineCreate',
		document:
			'mutation ReleasePipelinesCreate($input: ReleasePipelineCreateInput!) { releasePipelineCreate(input: $input) { lastSyncId releasePipeline { approximateReleaseCount archivedAt autoGenerateReleaseNotesOnCompletion createdAt id includePathPatterns isProduction latestReleaseNote { id title } name releaseNoteTemplate { id name } rolloverIssuesOnCompletion slugId trashed type updatedAt url } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'ReleasePipelineCreateInput',
					description: 'The ReleasePipeline object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'ReleasePipelinePayload' },
	}),
	'releasePipelines.delete': () => ({
		id: 'releasePipelines.delete',
		kind: 'mutation',
		field: 'releasePipelineDelete',
		document:
			'mutation ReleasePipelinesDelete($id: String!) { releasePipelineDelete(id: $id) { entity { approximateReleaseCount archivedAt autoGenerateReleaseNotesOnCompletion createdAt id includePathPatterns isProduction latestReleaseNote { id title } name releaseNoteTemplate { id name } rolloverIssuesOnCompletion slugId trashed type updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the release pipeline to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ReleasePipelineArchivePayload' },
	}),
	'releasePipelines.get': () => ({
		id: 'releasePipelines.get',
		kind: 'query',
		field: 'releasePipeline',
		document:
			'query ReleasePipelinesGet($id: String!) { releasePipeline(id: $id) { approximateReleaseCount archivedAt autoGenerateReleaseNotesOnCompletion createdAt id includePathPatterns isProduction latestReleaseNote { id title } name releaseNoteTemplate { id name } rolloverIssuesOnCompletion slugId trashed type updatedAt url } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The release pipeline UUID or slug ID.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ReleasePipeline' },
	}),
	'releasePipelines.list': () => ({
		id: 'releasePipelines.list',
		kind: 'query',
		field: 'releasePipelines',
		document:
			'query ReleasePipelinesList($after: String, $before: String, $filter: ReleasePipelineFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy, $sort: [ReleasePipelineSortInput!]) { releasePipelines(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy, sort: $sort) { nodes { approximateReleaseCount archivedAt autoGenerateReleaseNotesOnCompletion createdAt id includePathPatterns isProduction latestReleaseNote { id title } name releaseNoteTemplate { id name } rolloverIssuesOnCompletion slugId trashed type updatedAt url } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'ReleasePipelineFilter',
					description: 'Filter returned release pipelines.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
				sort: {
					type: 'array',
					items: { $ref: 'ReleasePipelineSortInput' },
					description: 'Sort returned release pipelines.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'ReleasePipelineConnection' },
	}),
	'releasePipelines.unarchive': () => ({
		id: 'releasePipelines.unarchive',
		kind: 'mutation',
		field: 'releasePipelineUnarchive',
		document:
			'mutation ReleasePipelinesUnarchive($id: String!) { releasePipelineUnarchive(id: $id) { entity { approximateReleaseCount archivedAt autoGenerateReleaseNotesOnCompletion createdAt id includePathPatterns isProduction latestReleaseNote { id title } name releaseNoteTemplate { id name } rolloverIssuesOnCompletion slugId trashed type updatedAt url } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the release pipeline to unarchive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ReleasePipelineArchivePayload' },
	}),
	'releasePipelines.update': () => ({
		id: 'releasePipelines.update',
		kind: 'mutation',
		field: 'releasePipelineUpdate',
		document:
			'mutation ReleasePipelinesUpdate($id: String!, $input: ReleasePipelineUpdateInput!) { releasePipelineUpdate(id: $id, input: $input) { lastSyncId releasePipeline { approximateReleaseCount archivedAt autoGenerateReleaseNotesOnCompletion createdAt id includePathPatterns isProduction latestReleaseNote { id title } name releaseNoteTemplate { id name } rolloverIssuesOnCompletion slugId trashed type updatedAt url } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the release pipeline to update.',
				},
				input: {
					$ref: 'ReleasePipelineUpdateInput',
					description:
						'A partial ReleasePipeline object to update the ReleasePipeline with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'ReleasePipelinePayload' },
	}),
	'releaseStages.archive': () => ({
		id: 'releaseStages.archive',
		kind: 'mutation',
		field: 'releaseStageArchive',
		document:
			'mutation ReleaseStagesArchive($id: String!) { releaseStageArchive(id: $id) { entity { archivedAt color createdAt frozen id name pipeline { id name } position type updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the release stage to archive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ReleaseStageArchivePayload' },
	}),
	'releaseStages.create': () => ({
		id: 'releaseStages.create',
		kind: 'mutation',
		field: 'releaseStageCreate',
		document:
			'mutation ReleaseStagesCreate($input: ReleaseStageCreateInput!) { releaseStageCreate(input: $input) { lastSyncId releaseStage { archivedAt color createdAt frozen id name pipeline { id name } position type updatedAt } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'ReleaseStageCreateInput',
					description: 'The ReleaseStage object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'ReleaseStagePayload' },
	}),
	'releaseStages.get': () => ({
		id: 'releaseStages.get',
		kind: 'query',
		field: 'releaseStage',
		document:
			'query ReleaseStagesGet($id: String!) { releaseStage(id: $id) { archivedAt color createdAt frozen id name pipeline { id name } position type updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The UUID of the release stage.' },
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ReleaseStage' },
	}),
	'releaseStages.list': () => ({
		id: 'releaseStages.list',
		kind: 'query',
		field: 'releaseStages',
		document:
			'query ReleaseStagesList($after: String, $before: String, $filter: ReleaseStageFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { releaseStages(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt color createdAt frozen id name pipeline { id name } position type updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'ReleaseStageFilter',
					description: 'Filter returned release stages.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'ReleaseStageConnection' },
	}),
	'releaseStages.unarchive': () => ({
		id: 'releaseStages.unarchive',
		kind: 'mutation',
		field: 'releaseStageUnarchive',
		document:
			'mutation ReleaseStagesUnarchive($id: String!) { releaseStageUnarchive(id: $id) { entity { archivedAt color createdAt frozen id name pipeline { id name } position type updatedAt } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the release stage to unarchive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ReleaseStageArchivePayload' },
	}),
	'releaseStages.update': () => ({
		id: 'releaseStages.update',
		kind: 'mutation',
		field: 'releaseStageUpdate',
		document:
			'mutation ReleaseStagesUpdate($id: String!, $input: ReleaseStageUpdateInput!) { releaseStageUpdate(id: $id, input: $input) { lastSyncId releaseStage { archivedAt color createdAt frozen id name pipeline { id name } position type updatedAt } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the release stage to update.',
				},
				input: {
					$ref: 'ReleaseStageUpdateInput',
					description:
						'A partial ReleaseStage object to update the ReleaseStage with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'ReleaseStagePayload' },
	}),
	'releases.archive': () => ({
		id: 'releases.archive',
		kind: 'mutation',
		field: 'releaseArchive',
		document:
			'mutation ReleasesArchive($id: String!) { releaseArchive(id: $id) { entity { archivedAt autoArchivedAt canceledAt commitSha completedAt createdAt creator { id name title } currentProgress description id issueCount name pipeline { id name } progressHistory releaseNotes { id title } slugId stage { id name } startDate startedAt targetDate trashed updatedAt url version } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the release to archive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ReleaseArchivePayload' },
	}),
	'releases.complete': () => ({
		id: 'releases.complete',
		kind: 'mutation',
		field: 'releaseComplete',
		document:
			'mutation ReleasesComplete($input: ReleaseCompleteInput!) { releaseComplete(input: $input) { lastSyncId release { archivedAt autoArchivedAt canceledAt commitSha completedAt createdAt creator { id name title } currentProgress description id issueCount name pipeline { id name } progressHistory releaseNotes { id title } slugId stage { id name } startDate startedAt targetDate trashed updatedAt url version } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'ReleaseCompleteInput',
					description:
						'The input containing the pipeline ID and optional version.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'ReleasePayload' },
	}),
	'releases.create': () => ({
		id: 'releases.create',
		kind: 'mutation',
		field: 'releaseCreate',
		document:
			'mutation ReleasesCreate($input: ReleaseCreateInput!) { releaseCreate(input: $input) { lastSyncId release { archivedAt autoArchivedAt canceledAt commitSha completedAt createdAt creator { id name title } currentProgress description id issueCount name pipeline { id name } progressHistory releaseNotes { id title } slugId stage { id name } startDate startedAt targetDate trashed updatedAt url version } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'ReleaseCreateInput',
					description: 'The release to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'ReleasePayload' },
	}),
	'releases.delete': () => ({
		id: 'releases.delete',
		kind: 'mutation',
		field: 'releaseDelete',
		document:
			'mutation ReleasesDelete($id: String!) { releaseDelete(id: $id) { entity { archivedAt autoArchivedAt canceledAt commitSha completedAt createdAt creator { id name title } currentProgress description id issueCount name pipeline { id name } progressHistory releaseNotes { id title } slugId stage { id name } startDate startedAt targetDate trashed updatedAt url version } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the release to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ReleaseArchivePayload' },
	}),
	'releases.get': () => ({
		id: 'releases.get',
		kind: 'query',
		field: 'release',
		document:
			'query ReleasesGet($id: String!) { release(id: $id) { archivedAt autoArchivedAt canceledAt commitSha completedAt createdAt creator { id name title } currentProgress description id issueCount name pipeline { id name } progressHistory releaseNotes { id title } slugId stage { id name } startDate startedAt targetDate trashed updatedAt url version } }',
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The release UUID or slug ID.' },
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'Release' },
	}),
	'releases.list': () => ({
		id: 'releases.list',
		kind: 'query',
		field: 'releases',
		document:
			'query ReleasesList($after: String, $before: String, $filter: ReleaseFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy, $sort: [ReleaseSortInput!]) { releases(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy, sort: $sort) { nodes { archivedAt autoArchivedAt canceledAt commitSha completedAt createdAt creator { id name title } currentProgress description id issueCount name pipeline { id name } progressHistory releaseNotes { id title } slugId stage { id name } startDate startedAt targetDate trashed updatedAt url version } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'ReleaseFilter',
					description: 'Filter returned releases.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
				sort: {
					type: 'array',
					items: { $ref: 'ReleaseSortInput' },
					description: 'Sort returned releases.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'ReleaseConnection' },
	}),
	'releases.search': () => ({
		id: 'releases.search',
		kind: 'query',
		field: 'releaseSearch',
		document:
			'query ReleasesSearch($filter: ReleaseFilter, $first: Int, $term: String) { releaseSearch(filter: $filter, first: $first, term: $term) { archivedAt autoArchivedAt canceledAt commitSha completedAt createdAt creator { id name title } currentProgress description id issueCount name pipeline { id name } progressHistory releaseNotes { id title } slugId stage { id name } startDate startedAt targetDate trashed updatedAt url version } }',
		input: {
			type: 'object',
			properties: {
				filter: {
					$ref: 'ReleaseFilter',
					description: 'Filter to apply to the release results.',
				},
				first: {
					type: 'integer',
					description: 'Maximum results. Capped at 50.',
				},
				term: {
					type: 'string',
					description:
						'Search term to match against release name, version, and pipeline name. When omitted, returns releases ordered by stage priority.',
				},
			},
			additionalProperties: false,
		},
		output: { type: 'array', items: { $ref: 'Release' } },
	}),
	'releases.sync': () => ({
		id: 'releases.sync',
		kind: 'mutation',
		field: 'releaseSync',
		document:
			'mutation ReleasesSync($input: ReleaseSyncInput!) { releaseSync(input: $input) { lastSyncId release { archivedAt autoArchivedAt canceledAt commitSha completedAt createdAt creator { id name title } currentProgress description id issueCount name pipeline { id name } progressHistory releaseNotes { id title } slugId stage { id name } startDate startedAt targetDate trashed updatedAt url version } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'ReleaseSyncInput',
					description: 'The release data to sync.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'ReleasePayload' },
	}),
	'releases.unarchive': () => ({
		id: 'releases.unarchive',
		kind: 'mutation',
		field: 'releaseUnarchive',
		document:
			'mutation ReleasesUnarchive($id: String!) { releaseUnarchive(id: $id) { entity { archivedAt autoArchivedAt canceledAt commitSha completedAt createdAt creator { id name title } currentProgress description id issueCount name pipeline { id name } progressHistory releaseNotes { id title } slugId stage { id name } startDate startedAt targetDate trashed updatedAt url version } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the release to unarchive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'ReleaseArchivePayload' },
	}),
	'releases.update': () => ({
		id: 'releases.update',
		kind: 'mutation',
		field: 'releaseUpdate',
		document:
			'mutation ReleasesUpdate($id: String!, $input: ReleaseUpdateInput!) { releaseUpdate(id: $id, input: $input) { lastSyncId release { archivedAt autoArchivedAt canceledAt commitSha completedAt createdAt creator { id name title } currentProgress description id issueCount name pipeline { id name } progressHistory releaseNotes { id title } slugId stage { id name } startDate startedAt targetDate trashed updatedAt url version } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the release to update.',
				},
				input: {
					$ref: 'ReleaseUpdateInput',
					description: 'A partial Release object to update the Release with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'ReleasePayload' },
	}),
	'releases.updateByPipeline': () => ({
		id: 'releases.updateByPipeline',
		kind: 'mutation',
		field: 'releaseUpdateByPipeline',
		document:
			'mutation ReleasesUpdateByPipeline($input: ReleaseUpdateByPipelineInput!) { releaseUpdateByPipeline(input: $input) { lastSyncId release { archivedAt autoArchivedAt canceledAt commitSha completedAt createdAt creator { id name title } currentProgress description id issueCount name pipeline { id name } progressHistory releaseNotes { id title } slugId stage { id name } startDate startedAt targetDate trashed updatedAt url version } success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'ReleaseUpdateByPipelineInput',
					description:
						'The input containing the pipeline ID, optional version, and optional stage name.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'ReleasePayload' },
	}),
	'search.semantic': () => ({
		id: 'search.semantic',
		kind: 'query',
		field: 'semanticSearch',
		document:
			'query SearchSemantic($filters: SemanticSearchFilters, $includeArchived: Boolean, $maxResults: Int, $query: String!, $types: [SemanticSearchResultType!]) { semanticSearch(filters: $filters, includeArchived: $includeArchived, maxResults: $maxResults, query: $query, types: $types) { results { document { id title } id initiative { id name } issue { id identifier title } project { id name } type } } }',
		input: {
			type: 'object',
			properties: {
				filters: {
					$ref: 'SemanticSearchFilters',
					description:
						'Filters to apply to the semantic search results of each type.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Whether to include archived results in the search (default: false).',
				},
				maxResults: {
					type: 'integer',
					description:
						'The requested number of ranked search results, from 1 to 50; defaults to 50. Exact matches and original issues for matching duplicates can add results beyond this number.',
				},
				query: {
					type: 'string',
					description:
						'A search phrase or natural-language description of what you are looking for, from 1 to 1024 characters. Results combine text matching with relevance by meaning.',
				},
				types: {
					type: 'array',
					items: { $ref: 'SemanticSearchResultType' },
					description: 'The types of results to return (default: all).',
				},
			},
			additionalProperties: false,
			required: ['query'],
		},
		output: { $ref: 'SemanticSearchPayload' },
	}),
	'teamKeys.delete': () => ({
		id: 'teamKeys.delete',
		kind: 'mutation',
		field: 'teamKeyDelete',
		document:
			'mutation TeamKeysDelete($id: String!) { teamKeyDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the team key to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'teamMemberships.create': () => ({
		id: 'teamMemberships.create',
		kind: 'mutation',
		field: 'teamMembershipCreate',
		document:
			'mutation TeamMembershipsCreate($input: TeamMembershipCreateInput!) { teamMembershipCreate(input: $input) { lastSyncId success teamMembership { archivedAt createdAt id owner sortOrder team { id key name } updatedAt user { id name title } } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'TeamMembershipCreateInput',
					description: 'The team membership object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'TeamMembershipPayload' },
	}),
	'teamMemberships.delete': () => ({
		id: 'teamMemberships.delete',
		kind: 'mutation',
		field: 'teamMembershipDelete',
		document:
			'mutation TeamMembershipsDelete($alsoLeaveParentTeams: Boolean, $id: String!) { teamMembershipDelete(alsoLeaveParentTeams: $alsoLeaveParentTeams, id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				alsoLeaveParentTeams: {
					type: 'boolean',
					description: 'Whether to leave the parent teams.',
				},
				id: {
					type: 'string',
					description: 'The identifier of the team membership to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'teamMemberships.get': () => ({
		id: 'teamMemberships.get',
		kind: 'query',
		field: 'teamMembership',
		document:
			'query TeamMembershipsGet($id: String!) { teamMembership(id: $id) { archivedAt createdAt id owner sortOrder team { id key name } updatedAt user { id name title } } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the team membership to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'TeamMembership' },
	}),
	'teamMemberships.list': () => ({
		id: 'teamMemberships.list',
		kind: 'query',
		field: 'teamMemberships',
		document:
			'query TeamMembershipsList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { teamMemberships(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt createdAt id owner sortOrder team { id key name } updatedAt user { id name title } } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'TeamMembershipConnection' },
	}),
	'teamMemberships.update': () => ({
		id: 'teamMemberships.update',
		kind: 'mutation',
		field: 'teamMembershipUpdate',
		document:
			'mutation TeamMembershipsUpdate($id: String!, $input: TeamMembershipUpdateInput!) { teamMembershipUpdate(id: $id, input: $input) { lastSyncId success teamMembership { archivedAt createdAt id owner sortOrder team { id key name } updatedAt user { id name title } } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the team membership to update.',
				},
				input: {
					$ref: 'TeamMembershipUpdateInput',
					description:
						'A partial team membership object to update the team membership with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'TeamMembershipPayload' },
	}),
	'teams.create': () => ({
		id: 'teams.create',
		kind: 'mutation',
		field: 'teamCreate',
		document:
			'mutation TeamsCreate($copySettingsFromTeamId: String, $input: TeamCreateInput!) { teamCreate(copySettingsFromTeamId: $copySettingsFromTeamId, input: $input) { lastSyncId success team { activeCycle { id name } aiDiscussionSummariesEnabled aiThreadSummariesEnabled allMembersCanJoin archivedAt autoArchivePeriod autoCloseChildIssues autoCloseParentIssues autoClosePeriod autoCloseStateId color createdAt cycleCalenderUrl cycleCooldownTime cycleDuration cycleIssueAutoAssignCompleted cycleIssueAutoAssignStarted cycleLockToActive cycleStartDay cyclesEnabled defaultIssueEstimate defaultIssueState { id name } defaultProjectTemplate { id name } defaultTemplateForMembers { id name } defaultTemplateForNonMembers { id name } description displayName groupIssueHistory icon id inheritIssueEstimation inheritWorkflowStatuses initiativesEnabled integrationsSettings { id } issueCount issueEstimationAllowZero issueEstimationExtended issueEstimationType key ledInitiativeCount name organization { id name } parent { id key name } requirePriorityToLeaveTriage retiredAt scimGroupName scimManaged securitySettings setIssueSortOrderOnStateChange timezone triageEnabled triageIssueState { id name } triageResponsibility { id } upcomingCycleCount updatedAt viewerCanJoin viewerCanLeave viewerMembership { id } visibility } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				copySettingsFromTeamId: {
					type: 'string',
					description: 'The team id to copy settings from, if any.',
				},
				input: {
					$ref: 'TeamCreateInput',
					description: 'The team object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'TeamPayload' },
	}),
	'teams.delete': () => ({
		id: 'teams.delete',
		kind: 'mutation',
		field: 'teamDelete',
		document:
			'mutation TeamsDelete($id: String!) { teamDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the team to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'teams.deleteCycles': () => ({
		id: 'teams.deleteCycles',
		kind: 'mutation',
		field: 'teamCyclesDelete',
		document:
			'mutation TeamsDeleteCycles($id: String!) { teamCyclesDelete(id: $id) { lastSyncId success team { activeCycle { id name } aiDiscussionSummariesEnabled aiThreadSummariesEnabled allMembersCanJoin archivedAt autoArchivePeriod autoCloseChildIssues autoCloseParentIssues autoClosePeriod autoCloseStateId color createdAt cycleCalenderUrl cycleCooldownTime cycleDuration cycleIssueAutoAssignCompleted cycleIssueAutoAssignStarted cycleLockToActive cycleStartDay cyclesEnabled defaultIssueEstimate defaultIssueState { id name } defaultProjectTemplate { id name } defaultTemplateForMembers { id name } defaultTemplateForNonMembers { id name } description displayName groupIssueHistory icon id inheritIssueEstimation inheritWorkflowStatuses initiativesEnabled integrationsSettings { id } issueCount issueEstimationAllowZero issueEstimationExtended issueEstimationType key ledInitiativeCount name organization { id name } parent { id key name } requirePriorityToLeaveTriage retiredAt scimGroupName scimManaged securitySettings setIssueSortOrderOnStateChange timezone triageEnabled triageIssueState { id name } triageResponsibility { id } upcomingCycleCount updatedAt viewerCanJoin viewerCanLeave viewerMembership { id } visibility } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the team, which cycles will be deleted.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'TeamPayload' },
	}),
	'teams.listAdministrable': () => ({
		id: 'teams.listAdministrable',
		kind: 'query',
		field: 'administrableTeams',
		document:
			'query TeamsListAdministrable($after: String, $before: String, $filter: TeamFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { administrableTeams(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { activeCycle { id name } aiDiscussionSummariesEnabled aiThreadSummariesEnabled allMembersCanJoin archivedAt autoArchivePeriod autoCloseChildIssues autoCloseParentIssues autoClosePeriod autoCloseStateId color createdAt cycleCalenderUrl cycleCooldownTime cycleDuration cycleIssueAutoAssignCompleted cycleIssueAutoAssignStarted cycleLockToActive cycleStartDay cyclesEnabled defaultIssueEstimate defaultIssueState { id name } defaultProjectTemplate { id name } defaultTemplateForMembers { id name } defaultTemplateForNonMembers { id name } description displayName groupIssueHistory icon id inheritIssueEstimation inheritWorkflowStatuses initiativesEnabled integrationsSettings { id } issueCount issueEstimationAllowZero issueEstimationExtended issueEstimationType key ledInitiativeCount name organization { id name } parent { id key name } requirePriorityToLeaveTriage retiredAt scimGroupName scimManaged securitySettings setIssueSortOrderOnStateChange timezone triageEnabled triageIssueState { id name } triageResponsibility { id } upcomingCycleCount updatedAt viewerCanJoin viewerCanLeave viewerMembership { id } visibility } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: { $ref: 'TeamFilter', description: 'Filter returned teams.' },
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'TeamConnection' },
	}),
	'teams.slaConfigurations': () => ({
		id: 'teams.slaConfigurations',
		kind: 'query',
		field: 'slaConfigurations',
		document:
			'query TeamsSlaConfigurations($teamId: String!) { slaConfigurations(teamId: $teamId) { conditions id name removesSla sla slaType startMode } }',
		input: {
			type: 'object',
			properties: {
				teamId: {
					type: 'string',
					description:
						'The identifier or key of the team to evaluate SLA rules against.',
				},
			},
			additionalProperties: false,
			required: ['teamId'],
		},
		output: { type: 'array', items: { $ref: 'SlaConfiguration' } },
	}),
	'teams.unarchive': () => ({
		id: 'teams.unarchive',
		kind: 'mutation',
		field: 'teamUnarchive',
		document:
			'mutation TeamsUnarchive($id: String!) { teamUnarchive(id: $id) { entity { activeCycle { id name } aiDiscussionSummariesEnabled aiThreadSummariesEnabled allMembersCanJoin archivedAt autoArchivePeriod autoCloseChildIssues autoCloseParentIssues autoClosePeriod autoCloseStateId color createdAt cycleCalenderUrl cycleCooldownTime cycleDuration cycleIssueAutoAssignCompleted cycleIssueAutoAssignStarted cycleLockToActive cycleStartDay cyclesEnabled defaultIssueEstimate defaultIssueState { id name } defaultProjectTemplate { id name } defaultTemplateForMembers { id name } defaultTemplateForNonMembers { id name } description displayName groupIssueHistory icon id inheritIssueEstimation inheritWorkflowStatuses initiativesEnabled integrationsSettings { id } issueCount issueEstimationAllowZero issueEstimationExtended issueEstimationType key ledInitiativeCount name organization { id name } parent { id key name } requirePriorityToLeaveTriage retiredAt scimGroupName scimManaged securitySettings setIssueSortOrderOnStateChange timezone triageEnabled triageIssueState { id name } triageResponsibility { id } upcomingCycleCount updatedAt viewerCanJoin viewerCanLeave viewerMembership { id } visibility } lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the team to unarchive.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'TeamArchivePayload' },
	}),
	'teams.update': () => ({
		id: 'teams.update',
		kind: 'mutation',
		field: 'teamUpdate',
		document:
			'mutation TeamsUpdate($id: String!, $input: TeamUpdateInput!, $mapping: InheritanceEntityMapping) { teamUpdate(id: $id, input: $input, mapping: $mapping) { lastSyncId success team { activeCycle { id name } aiDiscussionSummariesEnabled aiThreadSummariesEnabled allMembersCanJoin archivedAt autoArchivePeriod autoCloseChildIssues autoCloseParentIssues autoClosePeriod autoCloseStateId color createdAt cycleCalenderUrl cycleCooldownTime cycleDuration cycleIssueAutoAssignCompleted cycleIssueAutoAssignStarted cycleLockToActive cycleStartDay cyclesEnabled defaultIssueEstimate defaultIssueState { id name } defaultProjectTemplate { id name } defaultTemplateForMembers { id name } defaultTemplateForNonMembers { id name } description displayName groupIssueHistory icon id inheritIssueEstimation inheritWorkflowStatuses initiativesEnabled integrationsSettings { id } issueCount issueEstimationAllowZero issueEstimationExtended issueEstimationType key ledInitiativeCount name organization { id name } parent { id key name } requirePriorityToLeaveTriage retiredAt scimGroupName scimManaged securitySettings setIssueSortOrderOnStateChange timezone triageEnabled triageIssueState { id name } triageResponsibility { id } upcomingCycleCount updatedAt viewerCanJoin viewerCanLeave viewerMembership { id } visibility } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the team to update.',
				},
				input: {
					$ref: 'TeamUpdateInput',
					description: 'A partial team object to update the team with.',
				},
				mapping: {
					$ref: 'InheritanceEntityMapping',
					description:
						'[INTERNAL] Mapping of existing team entities to those inherited from the parent team',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'TeamPayload' },
	}),
	'templates.create': () => ({
		id: 'templates.create',
		kind: 'mutation',
		field: 'templateCreate',
		document:
			'mutation TemplatesCreate($input: TemplateCreateInput!) { templateCreate(input: $input) { lastSyncId success template { archivedAt color content createdAt creator { id name title } description hasFormFields icon id inheritedFrom { id name } lastAppliedAt lastUpdatedBy { id name title } name organization { id name } pipeline { id name } sortOrder team { id key name } templateData type updatedAt } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'TemplateCreateInput',
					description: 'The template object to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'TemplatePayload' },
	}),
	'templates.delete': () => ({
		id: 'templates.delete',
		kind: 'mutation',
		field: 'templateDelete',
		document:
			'mutation TemplatesDelete($id: String!) { templateDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the template to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'templates.get': () => ({
		id: 'templates.get',
		kind: 'query',
		field: 'template',
		document:
			'query TemplatesGet($id: String!) { template(id: $id) { archivedAt color content createdAt creator { id name title } description hasFormFields icon id inheritedFrom { id name } lastAppliedAt lastUpdatedBy { id name title } name organization { id name } pipeline { id name } sortOrder team { id key name } templateData type updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the template to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'Template' },
	}),
	'templates.list': () => ({
		id: 'templates.list',
		kind: 'query',
		field: 'templates',
		document:
			'query TemplatesList { templates { archivedAt color content createdAt creator { id name title } description hasFormFields icon id inheritedFrom { id name } lastAppliedAt lastUpdatedBy { id name title } name organization { id name } pipeline { id name } sortOrder team { id key name } templateData type updatedAt } }',
		input: { type: 'object', properties: {}, additionalProperties: false },
		output: { type: 'array', items: { $ref: 'Template' } },
	}),
	'templates.listForIntegration': () => ({
		id: 'templates.listForIntegration',
		kind: 'query',
		field: 'templatesForIntegration',
		document:
			'query TemplatesListForIntegration($integrationType: String!) { templatesForIntegration(integrationType: $integrationType) { archivedAt color content createdAt creator { id name title } description hasFormFields icon id inheritedFrom { id name } lastAppliedAt lastUpdatedBy { id name title } name organization { id name } pipeline { id name } sortOrder team { id key name } templateData type updatedAt } }',
		input: {
			type: 'object',
			properties: {
				integrationType: {
					type: 'string',
					description:
						'The type of integration for which to return associated templates.',
				},
			},
			additionalProperties: false,
			required: ['integrationType'],
		},
		output: { type: 'array', items: { $ref: 'Template' } },
	}),
	'templates.search': () => ({
		id: 'templates.search',
		kind: 'query',
		field: 'templateSearch',
		document:
			'query TemplatesSearch($filter: TemplateFilter, $first: Int, $includeArchived: Boolean) { templateSearch(filter: $filter, first: $first, includeArchived: $includeArchived) { archivedAt color content createdAt creator { id name title } description hasFormFields icon id inheritedFrom { id name } lastAppliedAt lastUpdatedBy { id name title } name organization { id name } pipeline { id name } sortOrder team { id key name } templateData type updatedAt } }',
		input: {
			type: 'object',
			properties: {
				filter: {
					$ref: 'TemplateFilter',
					description: 'Filter to apply to the template results.',
				},
				first: {
					type: 'integer',
					description: 'Maximum results. Capped at 250.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Should archived resources be included (default: false).',
				},
			},
			additionalProperties: false,
		},
		output: { type: 'array', items: { $ref: 'Template' } },
	}),
	'templates.update': () => ({
		id: 'templates.update',
		kind: 'mutation',
		field: 'templateUpdate',
		document:
			'mutation TemplatesUpdate($id: String!, $input: TemplateUpdateInput!) { templateUpdate(id: $id, input: $input) { lastSyncId success template { archivedAt color content createdAt creator { id name title } description hasFormFields icon id inheritedFrom { id name } lastAppliedAt lastUpdatedBy { id name title } name organization { id name } pipeline { id name } sortOrder team { id key name } templateData type updatedAt } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The identifier of the template.' },
				input: {
					$ref: 'TemplateUpdateInput',
					description: 'The properties of the template to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'TemplatePayload' },
	}),
	'timeSchedules.create': () => ({
		id: 'timeSchedules.create',
		kind: 'mutation',
		field: 'timeScheduleCreate',
		document:
			'mutation TimeSchedulesCreate($input: TimeScheduleCreateInput!) { timeScheduleCreate(input: $input) { lastSyncId success timeSchedule { archivedAt config { nextShiftByUserId } createdAt entries { endsAt startsAt userEmail userId } externalId externalUrl id integration { id } name organization { id name } updatedAt } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'TimeScheduleCreateInput',
					description: 'The properties of the time schedule to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'TimeSchedulePayload' },
	}),
	'timeSchedules.delete': () => ({
		id: 'timeSchedules.delete',
		kind: 'mutation',
		field: 'timeScheduleDelete',
		document:
			'mutation TimeSchedulesDelete($id: String!) { timeScheduleDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the time schedule to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'timeSchedules.get': () => ({
		id: 'timeSchedules.get',
		kind: 'query',
		field: 'timeSchedule',
		document:
			'query TimeSchedulesGet($id: String!) { timeSchedule(id: $id) { archivedAt config { nextShiftByUserId } createdAt entries { endsAt startsAt userEmail userId } externalId externalUrl id integration { id } name organization { id name } updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the time schedule to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'TimeSchedule' },
	}),
	'timeSchedules.list': () => ({
		id: 'timeSchedules.list',
		kind: 'query',
		field: 'timeSchedules',
		document:
			'query TimeSchedulesList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { timeSchedules(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt config { nextShiftByUserId } createdAt entries { endsAt startsAt userEmail userId } externalId externalUrl id integration { id } name organization { id name } updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'TimeScheduleConnection' },
	}),
	'timeSchedules.refreshIntegrationSchedule': () => ({
		id: 'timeSchedules.refreshIntegrationSchedule',
		kind: 'mutation',
		field: 'timeScheduleRefreshIntegrationSchedule',
		document:
			'mutation TimeSchedulesRefreshIntegrationSchedule($id: String!) { timeScheduleRefreshIntegrationSchedule(id: $id) { lastSyncId success timeSchedule { archivedAt config { nextShiftByUserId } createdAt entries { endsAt startsAt userEmail userId } externalId externalUrl id integration { id } name organization { id name } updatedAt } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the time schedule to refresh.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'TimeSchedulePayload' },
	}),
	'timeSchedules.update': () => ({
		id: 'timeSchedules.update',
		kind: 'mutation',
		field: 'timeScheduleUpdate',
		document:
			'mutation TimeSchedulesUpdate($id: String!, $input: TimeScheduleUpdateInput!) { timeScheduleUpdate(id: $id, input: $input) { lastSyncId success timeSchedule { archivedAt config { nextShiftByUserId } createdAt entries { endsAt startsAt userEmail userId } externalId externalUrl id integration { id } name organization { id name } updatedAt } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the time schedule to update.',
				},
				input: {
					$ref: 'TimeScheduleUpdateInput',
					description: 'The properties of the time schedule to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'TimeSchedulePayload' },
	}),
	'timeSchedules.upsertExternal': () => ({
		id: 'timeSchedules.upsertExternal',
		kind: 'mutation',
		field: 'timeScheduleUpsertExternal',
		document:
			'mutation TimeSchedulesUpsertExternal($externalId: String!, $input: TimeScheduleUpdateInput!) { timeScheduleUpsertExternal(externalId: $externalId, input: $input) { lastSyncId success timeSchedule { archivedAt config { nextShiftByUserId } createdAt entries { endsAt startsAt userEmail userId } externalId externalUrl id integration { id } name organization { id name } updatedAt } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				externalId: {
					type: 'string',
					description:
						'Schedule identifier in the external service, unique within the workspace.',
				},
				input: {
					$ref: 'TimeScheduleUpdateInput',
					description:
						'The properties of the time schedule to insert or update.',
				},
			},
			additionalProperties: false,
			required: ['externalId', 'input'],
		},
		output: { $ref: 'TimeSchedulePayload' },
	}),
	'triageResponsibilities.create': () => ({
		id: 'triageResponsibilities.create',
		kind: 'mutation',
		field: 'triageResponsibilityCreate',
		document:
			'mutation TriageResponsibilitiesCreate($input: TriageResponsibilityCreateInput!) { triageResponsibilityCreate(input: $input) { lastSyncId success triageResponsibility { action archivedAt createdAt currentUser { id name title } id manualSelection { userIds } team { id key name } timeSchedule { id name } updatedAt } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				input: {
					$ref: 'TriageResponsibilityCreateInput',
					description: 'The properties of the triage responsibility to create.',
				},
			},
			additionalProperties: false,
			required: ['input'],
		},
		output: { $ref: 'TriageResponsibilityPayload' },
	}),
	'triageResponsibilities.delete': () => ({
		id: 'triageResponsibilities.delete',
		kind: 'mutation',
		field: 'triageResponsibilityDelete',
		document:
			'mutation TriageResponsibilitiesDelete($id: String!) { triageResponsibilityDelete(id: $id) { entityId lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the triage responsibility to delete.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'DeletePayload' },
	}),
	'triageResponsibilities.get': () => ({
		id: 'triageResponsibilities.get',
		kind: 'query',
		field: 'triageResponsibility',
		document:
			'query TriageResponsibilitiesGet($id: String!) { triageResponsibility(id: $id) { action archivedAt createdAt currentUser { id name title } id manualSelection { userIds } team { id key name } timeSchedule { id name } updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the triage responsibility to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'TriageResponsibility' },
	}),
	'triageResponsibilities.list': () => ({
		id: 'triageResponsibilities.list',
		kind: 'query',
		field: 'triageResponsibilities',
		document:
			'query TriageResponsibilitiesList($after: String, $before: String, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { triageResponsibilities(after: $after, before: $before, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { action archivedAt createdAt currentUser { id name title } id manualSelection { userIds } team { id key name } timeSchedule { id name } updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'TriageResponsibilityConnection' },
	}),
	'triageResponsibilities.update': () => ({
		id: 'triageResponsibilities.update',
		kind: 'mutation',
		field: 'triageResponsibilityUpdate',
		document:
			'mutation TriageResponsibilitiesUpdate($id: String!, $input: TriageResponsibilityUpdateInput!) { triageResponsibilityUpdate(id: $id, input: $input) { lastSyncId success triageResponsibility { action archivedAt createdAt currentUser { id name title } id manualSelection { userIds } team { id key name } timeSchedule { id name } updatedAt } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the triage responsibility to update.',
				},
				input: {
					$ref: 'TriageResponsibilityUpdateInput',
					description: 'The properties of the triage responsibility to update.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'TriageResponsibilityPayload' },
	}),
	'usageAlerts.get': () => ({
		id: 'usageAlerts.get',
		kind: 'query',
		field: 'usageAlert',
		document:
			'query UsageAlertsGet($id: String!) { usageAlert(id: $id) { archivedAt createdAt id metadata resolvedAt type updatedAt } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the usage alert to retrieve.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'UsageAlert' },
	}),
	'usageAlerts.list': () => ({
		id: 'usageAlerts.list',
		kind: 'query',
		field: 'usageAlerts',
		document:
			'query UsageAlertsList($after: String, $before: String, $filter: UsageAlertFilter, $first: Int, $includeArchived: Boolean, $last: Int, $orderBy: PaginationOrderBy) { usageAlerts(after: $after, before: $before, filter: $filter, first: $first, includeArchived: $includeArchived, last: $last, orderBy: $orderBy) { nodes { archivedAt createdAt id metadata resolvedAt type updatedAt } pageInfo { endCursor hasNextPage hasPreviousPage startCursor } } }',
		connection: true,
		input: {
			type: 'object',
			properties: {
				after: {
					type: 'string',
					description:
						"Returns results after this cursor. Pair with `first` and the previous page's `endCursor` to fetch the next page. Keep the filters and ordering unchanged between pages. Cannot be combined with `last` or `before`.",
				},
				before: {
					type: 'string',
					description:
						'Returns results before this cursor. Pair with `last` to paginate backward, using a cursor returned by the same connection. Keep the filters and ordering unchanged between pages. Cannot be combined with `first` or `after`.',
				},
				filter: {
					$ref: 'UsageAlertFilter',
					description: 'Filter returned usage alerts.',
				},
				first: {
					type: 'integer',
					description:
						'The maximum number of results to return, starting after `after` if supplied. Between 1 and 250. Defaults to 50 when neither `first` nor `last` is supplied. Cannot be combined with `last` or `before`.',
				},
				includeArchived: {
					type: 'boolean',
					description:
						'Includes archived resources alongside active ones. Defaults to false, which returns only active resources. This does not include deleted resources.',
				},
				last: {
					type: 'integer',
					description:
						'The maximum number of results to return, ending before `before` if supplied. Between 1 and 250. Cannot be combined with `first` or `after`.',
				},
				orderBy: {
					$ref: 'PaginationOrderBy',
					description:
						'Orders results by creation time or last meaningful update time. Defaults to `createdAt`. Results are newest first with `first` and oldest first with `last`; use the returned `endCursor` as `before` to continue backward. Cannot be combined with custom `sort` options on fields that support them.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'UsageAlertConnection' },
	}),
	'userSettings.get': () => ({
		id: 'userSettings.get',
		kind: 'query',
		field: 'userSettings',
		document:
			'query UserSettingsGet { userSettings { archivedAt autoAssignToSelf calendarHash createdAt feedLastSeenTime feedSummarySchedule id notificationChannelPreferences { desktop email mobile slack } showCodeBlockLineNumbers showFullUserNames subscribedToChangelog subscribedToDPA subscribedToInviteAccepted subscribedToPrivacyLegalUpdates theme { preset } updatedAt user { id name title } } }',
		input: { type: 'object', properties: {}, additionalProperties: false },
		output: { $ref: 'UserSettings' },
	}),
	'userSettings.resetFlags': () => ({
		id: 'userSettings.resetFlags',
		kind: 'mutation',
		field: 'userSettingsFlagsReset',
		document:
			'mutation UserSettingsResetFlags($flags: [UserFlagType!]) { userSettingsFlagsReset(flags: $flags) { lastSyncId success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				flags: {
					type: 'array',
					items: { $ref: 'UserFlagType' },
					description:
						'The flags to reset. If not provided all flags will be reset.',
				},
			},
			additionalProperties: false,
		},
		output: { $ref: 'UserSettingsFlagsResetPayload' },
	}),
	'userSettings.update': () => ({
		id: 'userSettings.update',
		kind: 'mutation',
		field: 'userSettingsUpdate',
		document:
			'mutation UserSettingsUpdate($id: String!, $input: UserSettingsUpdateInput!) { userSettingsUpdate(id: $id, input: $input) { lastSyncId success userSettings { archivedAt autoAssignToSelf calendarHash createdAt feedLastSeenTime feedSummarySchedule id notificationChannelPreferences { desktop email mobile slack } showCodeBlockLineNumbers showFullUserNames subscribedToChangelog subscribedToDPA subscribedToInviteAccepted subscribedToPrivacyLegalUpdates theme { preset } updatedAt user { id name title } } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the userSettings to update.',
				},
				input: {
					$ref: 'UserSettingsUpdateInput',
					description:
						'A partial notification object to update the settings with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'UserSettingsPayload' },
	}),
	'userSettings.updateFlag': () => ({
		id: 'userSettings.updateFlag',
		kind: 'mutation',
		field: 'userFlagUpdate',
		document:
			'mutation UserSettingsUpdateFlag($flag: UserFlagType!, $operation: UserFlagUpdateOperation!) { userFlagUpdate(flag: $flag, operation: $operation) { flag lastSyncId success value } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				flag: {
					$ref: 'UserFlagType',
					description: 'Settings flag to increment.',
				},
				operation: {
					$ref: 'UserFlagUpdateOperation',
					description: 'Flag operation to perform.',
				},
			},
			additionalProperties: false,
			required: ['flag', 'operation'],
		},
		output: { $ref: 'UserSettingsFlagPayload' },
	}),
	'userSettings.updateNotificationChannel': () => ({
		id: 'userSettings.updateNotificationChannel',
		kind: 'mutation',
		field: 'notificationCategoryChannelSubscriptionUpdate',
		document:
			'mutation UserSettingsUpdateNotificationChannel($category: NotificationCategory!, $channel: NotificationChannel!, $subscribe: Boolean!) { notificationCategoryChannelSubscriptionUpdate(category: $category, channel: $channel, subscribe: $subscribe) { lastSyncId success userSettings { archivedAt autoAssignToSelf calendarHash createdAt feedLastSeenTime feedSummarySchedule id notificationChannelPreferences { desktop email mobile slack } showCodeBlockLineNumbers showFullUserNames subscribedToChangelog subscribedToDPA subscribedToInviteAccepted subscribedToPrivacyLegalUpdates theme { preset } updatedAt user { id name title } } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				category: {
					$ref: 'NotificationCategory',
					description:
						'The notification category to subscribe to or unsubscribe from',
				},
				channel: {
					$ref: 'NotificationChannel',
					description:
						'The notification channel in which to subscribe to or unsubscribe from the category',
				},
				subscribe: {
					type: 'boolean',
					description:
						'True if the user wants to subscribe, false if the user wants to unsubscribe',
				},
			},
			additionalProperties: false,
			required: ['category', 'channel', 'subscribe'],
		},
		output: { $ref: 'UserSettingsPayload' },
	}),
	'users.changeRole': () => ({
		id: 'users.changeRole',
		kind: 'mutation',
		field: 'userChangeRole',
		document:
			'mutation UsersChangeRole($id: String!, $role: UserRoleType!) { userChangeRole(id: $id, role: $role) { success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: { type: 'string', description: 'The identifier of the user' },
				role: {
					$ref: 'UserRoleType',
					description: 'The new role for the user.',
				},
			},
			additionalProperties: false,
			required: ['id', 'role'],
		},
		output: { $ref: 'UserAdminPayload' },
	}),
	'users.disconnectExternalUser': () => ({
		id: 'users.disconnectExternalUser',
		kind: 'mutation',
		field: 'userExternalUserDisconnect',
		document:
			'mutation UsersDisconnectExternalUser($service: String!, $workspaceIntegrationId: String) { userExternalUserDisconnect(service: $service, workspaceIntegrationId: $workspaceIntegrationId) { lastSyncId success user { active admin app archivedAt avatarBackgroundColor avatarUrl calendarHash canAccessAnyPublicTeam createdAt createdIssueCount description disableReason displayName email gitHubUserId guest id initials isAssignable isMe isMentionable lastSeen name organization { id name } owner statusEmoji statusLabel statusUntilAt supportsAgentSessions timezone title updatedAt url } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				service: {
					type: 'string',
					description: 'The external service to disconnect.',
				},
				workspaceIntegrationId: {
					type: 'string',
					description:
						'The workspace Jira integration whose account mapping to remove. If omitted, removes all Jira mappings without a personal connection.',
				},
			},
			additionalProperties: false,
			required: ['service'],
		},
		output: { $ref: 'UserPayload' },
	}),
	'users.listMySessions': () => ({
		id: 'users.listMySessions',
		kind: 'query',
		field: 'authenticationSessions',
		document:
			'query UsersListMySessions { authenticationSessions { browserType client countryCodes createdAt detailedName id ip isCurrentSession lastActiveAt location locationCity locationCountry locationCountryCode locationRegionCode name operatingSystem service type updatedAt userAgent } }',
		input: { type: 'object', properties: {}, additionalProperties: false },
		output: { type: 'array', items: { $ref: 'AuthenticationSessionResponse' } },
	}),
	'users.listSessions': () => ({
		id: 'users.listSessions',
		kind: 'query',
		field: 'userSessions',
		document:
			'query UsersListSessions($id: String!) { userSessions(id: $id) { browserType client countryCodes createdAt detailedName id ip isCurrentSession lastActiveAt location locationCity locationCountry locationCountryCode locationRegionCode name operatingSystem service type updatedAt userAgent } }',
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the user to list sessions of.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { type: 'array', items: { $ref: 'AuthenticationSessionResponse' } },
	}),
	'users.me': () => ({
		id: 'users.me',
		kind: 'query',
		field: 'viewer',
		document:
			'query UsersMe { viewer { active admin app archivedAt avatarBackgroundColor avatarUrl calendarHash canAccessAnyPublicTeam createdAt createdIssueCount description disableReason displayName email gitHubUserId guest id initials isAssignable isMe isMentionable lastSeen name organization { id name } owner statusEmoji statusLabel statusUntilAt supportsAgentSessions timezone title updatedAt url } }',
		input: { type: 'object', properties: {}, additionalProperties: false },
		output: { $ref: 'User' },
	}),
	'users.revokeAllSessions': () => ({
		id: 'users.revokeAllSessions',
		kind: 'mutation',
		field: 'userRevokeAllSessions',
		document:
			'mutation UsersRevokeAllSessions($id: String!) { userRevokeAllSessions(id: $id) { success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the user to logout all sessions of.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'UserAdminPayload' },
	}),
	'users.revokeSession': () => ({
		id: 'users.revokeSession',
		kind: 'mutation',
		field: 'userRevokeSession',
		document:
			'mutation UsersRevokeSession($id: String!, $sessionId: String!) { userRevokeSession(id: $id, sessionId: $sessionId) { success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'The identifier of the user whose session to revoke.',
				},
				sessionId: {
					type: 'string',
					description: 'The identifier of the session to revoke.',
				},
			},
			additionalProperties: false,
			required: ['id', 'sessionId'],
		},
		output: { $ref: 'UserAdminPayload' },
	}),
	'users.suspend': () => ({
		id: 'users.suspend',
		kind: 'mutation',
		field: 'userSuspend',
		document:
			'mutation UsersSuspend($forceBypassScimRestrictions: Boolean, $id: String!) { userSuspend(forceBypassScimRestrictions: $forceBypassScimRestrictions, id: $id) { success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				forceBypassScimRestrictions: {
					type: 'boolean',
					description:
						'[INTERNAL] Whether to bypass SCIM restrictions when suspending. Use with caution — this overrides identity provider management.',
				},
				id: {
					type: 'string',
					description: 'The identifier of the user to suspend.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'UserAdminPayload' },
	}),
	'users.unlinkFromIdentityProvider': () => ({
		id: 'users.unlinkFromIdentityProvider',
		kind: 'mutation',
		field: 'userUnlinkFromIdentityProvider',
		document:
			'mutation UsersUnlinkFromIdentityProvider($id: String!) { userUnlinkFromIdentityProvider(id: $id) { success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the guest user to unlink from their identity provider.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'UserAdminPayload' },
	}),
	'users.unsuspend': () => ({
		id: 'users.unsuspend',
		kind: 'mutation',
		field: 'userUnsuspend',
		document:
			'mutation UsersUnsuspend($forceBypassScimRestrictions: Boolean, $id: String!) { userUnsuspend(forceBypassScimRestrictions: $forceBypassScimRestrictions, id: $id) { success } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				forceBypassScimRestrictions: {
					type: 'boolean',
					description:
						'[INTERNAL] Whether to bypass SCIM restrictions when unsuspending. Use with caution — this overrides identity provider management.',
				},
				id: {
					type: 'string',
					description: 'The identifier of the user to unsuspend.',
				},
			},
			additionalProperties: false,
			required: ['id'],
		},
		output: { $ref: 'UserAdminPayload' },
	}),
	'users.update': () => ({
		id: 'users.update',
		kind: 'mutation',
		field: 'userUpdate',
		document:
			'mutation UsersUpdate($id: String!, $input: UserUpdateInput!) { userUpdate(id: $id, input: $input) { lastSyncId success user { active admin app archivedAt avatarBackgroundColor avatarUrl calendarHash canAccessAnyPublicTeam createdAt createdIssueCount description disableReason displayName email gitHubUserId guest id initials isAssignable isMe isMentionable lastSeen name organization { id name } owner statusEmoji statusLabel statusUntilAt supportsAgentSessions timezone title updatedAt url } } }',
		payload: true,
		input: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The identifier of the user to update. Use `me` to reference currently authenticated user.',
				},
				input: {
					$ref: 'UserUpdateInput',
					description: 'A partial user object to update the user with.',
				},
			},
			additionalProperties: false,
			required: ['id', 'input'],
		},
		output: { $ref: 'UserPayload' },
	}),
};
