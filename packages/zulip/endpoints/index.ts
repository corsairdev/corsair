import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { ZulipContext } from '../index';

function operation<
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: Parameters<typeof send>[1],
	path: string,
	input: I,
	output: O,
	description: string,
	riskLevel: 'read' | 'write' | 'destructive',
	emptyStatus?: number,
) {
	const endpoint: CorsairEndpoint<
		ZulipContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success)
			throw new Error(
				'Invalid Zulip ' +
					id +
					' input at ' +
					(parsed.error.issues[0]?.path.join('.') || 'root'),
			);
		const response = await send(
			ctx.key,
			method,
			path,
			parsed.data,
			emptyStatus,
		);
		const result = output.safeParse(response);
		if (!result.success) throw new Error('Invalid Zulip ' + id + ' response');
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const outputEventIdSchema = z.number().refine(Number.isInteger);
const outputDefaultPushNotifications = z.boolean();
const outputFolderId = z.number().refine(Number.isInteger).nullable();
const outputDefaultCodeBlockLanguage = z.string();
const outputTopicsPolicy = z.enum([
	'inherit',
	'allow_empty_topic',
	'disable_empty_topic',
	'empty_topic_only',
]);
const outputChannelCanAddSubscribersGroup = z.union([
	z.number().refine(Number.isInteger),
	z
		.object({
			direct_members: z.array(z.number().refine(Number.isInteger)).optional(),
			direct_subgroups: z.array(z.number().refine(Number.isInteger)).optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
]);
const outputCanRemoveSubscribersGroup = z.union([
	z.number().refine(Number.isInteger),
	z
		.object({
			direct_members: z.array(z.number().refine(Number.isInteger)).optional(),
			direct_subgroups: z.array(z.number().refine(Number.isInteger)).optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
]);
const outputCanAdministerChannelGroup = z.union([
	z.number().refine(Number.isInteger),
	z
		.object({
			direct_members: z.array(z.number().refine(Number.isInteger)).optional(),
			direct_subgroups: z.array(z.number().refine(Number.isInteger)).optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
]);
const outputCanDeleteAnyMessageGroup = z.union([
	z.number().refine(Number.isInteger),
	z
		.object({
			direct_members: z.array(z.number().refine(Number.isInteger)).optional(),
			direct_subgroups: z.array(z.number().refine(Number.isInteger)).optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
]);
const outputCanDeleteOwnMessageGroup = z.union([
	z.number().refine(Number.isInteger),
	z
		.object({
			direct_members: z.array(z.number().refine(Number.isInteger)).optional(),
			direct_subgroups: z.array(z.number().refine(Number.isInteger)).optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
]);
const outputCanMoveMessagesOutOfChannelGroup = z.union([
	z.number().refine(Number.isInteger),
	z
		.object({
			direct_members: z.array(z.number().refine(Number.isInteger)).optional(),
			direct_subgroups: z.array(z.number().refine(Number.isInteger)).optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
]);
const outputCanMoveMessagesWithinChannelGroup = z.union([
	z.number().refine(Number.isInteger),
	z
		.object({
			direct_members: z.array(z.number().refine(Number.isInteger)).optional(),
			direct_subgroups: z.array(z.number().refine(Number.isInteger)).optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
]);
const outputCanSendMessageGroup = z.union([
	z.number().refine(Number.isInteger),
	z
		.object({
			direct_members: z.array(z.number().refine(Number.isInteger)).optional(),
			direct_subgroups: z.array(z.number().refine(Number.isInteger)).optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
]);
const outputCanSubscribeGroup = z.union([
	z.number().refine(Number.isInteger),
	z
		.object({
			direct_members: z.array(z.number().refine(Number.isInteger)).optional(),
			direct_subgroups: z.array(z.number().refine(Number.isInteger)).optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
]);
const outputCanResolveTopicsGroup = z.union([
	z.number().refine(Number.isInteger),
	z
		.object({
			direct_members: z.array(z.number().refine(Number.isInteger)).optional(),
			direct_subgroups: z.array(z.number().refine(Number.isInteger)).optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
]);
const outputCanCreateTopicGroup = z.union([
	z.number().refine(Number.isInteger),
	z
		.object({
			direct_members: z.array(z.number().refine(Number.isInteger)).optional(),
			direct_subgroups: z.array(z.number().refine(Number.isInteger)).optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
]);
const outputSubscription = z
	.object({
		stream_id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		description: z.string().optional(),
		rendered_description: z.string().optional(),
		date_created: z.number().refine(Number.isInteger).optional(),
		creator_id: z.number().refine(Number.isInteger).nullable().optional(),
		invite_only: z.boolean().optional(),
		subscribers: z.array(z.number().refine(Number.isInteger)).optional(),
		partial_subscribers: z
			.array(z.number().refine(Number.isInteger))
			.optional(),
		desktop_notifications: z.boolean().nullable().optional(),
		email_notifications: z.boolean().nullable().optional(),
		wildcard_mentions_notify: z.boolean().nullable().optional(),
		push_notifications: z.boolean().nullable().optional(),
		audible_notifications: z.boolean().nullable().optional(),
		pin_to_top: z.boolean().optional(),
		is_muted: z.boolean().optional(),
		web_left_sidebar_topics_order: z
			.number()
			.refine(Number.isInteger)
			.optional(),
		in_home_view: z.boolean().optional(),
		is_announcement_only: z.boolean().optional(),
		is_web_public: z.boolean().optional(),
		color: z.string().optional(),
		stream_post_policy: z.number().refine(Number.isInteger).optional(),
		message_retention_days: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		default_push_notifications: outputDefaultPushNotifications.optional(),
		history_public_to_subscribers: z.boolean().optional(),
		first_message_id: z.number().refine(Number.isInteger).nullable().optional(),
		folder_id: outputFolderId.optional(),
		default_code_block_language: outputDefaultCodeBlockLanguage.optional(),
		topics_policy: outputTopicsPolicy.optional(),
		is_recently_active: z.boolean().optional(),
		stream_weekly_traffic: z
			.number()
			.refine(Number.isInteger)
			.nullable()
			.optional(),
		can_add_subscribers_group: outputChannelCanAddSubscribersGroup.optional(),
		can_remove_subscribers_group: outputCanRemoveSubscribersGroup.optional(),
		can_administer_channel_group: outputCanAdministerChannelGroup.optional(),
		can_delete_any_message_group: outputCanDeleteAnyMessageGroup.optional(),
		can_delete_own_message_group: outputCanDeleteOwnMessageGroup.optional(),
		can_move_messages_out_of_channel_group:
			outputCanMoveMessagesOutOfChannelGroup.optional(),
		can_move_messages_within_channel_group:
			outputCanMoveMessagesWithinChannelGroup.optional(),
		can_send_message_group: outputCanSendMessageGroup.optional(),
		can_subscribe_group: outputCanSubscribeGroup.optional(),
		can_resolve_topics_group: outputCanResolveTopicsGroup.optional(),
		can_create_topic_group: outputCanCreateTopicGroup.optional(),
		is_archived: z.boolean().optional(),
		subscriber_count: z.number().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputMessagesEvent = z
	.object({
		avatar_url: z.json().nullable().optional(),
		client: z.json().optional(),
		content: z.json().optional(),
		content_type: z.json().optional(),
		display_recipient: z.json().optional(),
		edit_history: z.json().optional(),
		id: z.json().optional(),
		is_me_message: z.json().optional(),
		last_edit_timestamp: z.json().optional(),
		last_moved_timestamp: z.json().optional(),
		reactions: z.json().optional(),
		recipient_id: z.json().optional(),
		sender_email: z.json().optional(),
		sender_full_name: z.json().optional(),
		sender_id: z.json().optional(),
		sender_realm_str: z.json().optional(),
		stream_id: z.json().optional(),
		subject: z.json().optional(),
		submessages: z.json().optional(),
		timestamp: z.json().optional(),
		topic_links: z.json().optional(),
		type: z.json().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputProfileData = z.record(
	z.string(),
	z
		.object({
			value: z.string().optional(),
			rendered_value: z.string().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
);
const outputUser = z
	.object({
		user_id: z.json().optional(),
		delivery_email: z.json().nullable().optional(),
		email: z.json().optional(),
		full_name: z.json().optional(),
		date_joined: z.json().optional(),
		is_active: z.json().optional(),
		is_owner: z.json().optional(),
		is_admin: z.json().optional(),
		is_guest: z.json().optional(),
		is_bot: z.json().optional(),
		bot_type: z.json().nullable().optional(),
		bot_owner_id: z.json().nullable().optional(),
		role: z.json().optional(),
		timezone: z.json().optional(),
		avatar_url: z.json().nullable().optional(),
		avatar_version: z.json().optional(),
		is_imported_stub: z.json().optional(),
		is_deleted: z.json().optional(),
		profile_data: outputProfileData.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputModernPresenceFormat = z
	.object({
		active_timestamp: z.number().refine(Number.isInteger).optional(),
		idle_timestamp: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBasicChannel = z.object({
	stream_id: z.json(),
	name: z.json(),
	is_archived: z.json(),
	description: z.json(),
	date_created: z.json(),
	creator_id: z.json().nullable(),
	invite_only: z.json(),
	rendered_description: z.json(),
	is_web_public: z.json(),
	stream_post_policy: z.json(),
	message_retention_days: z.json().nullable(),
	default_push_notifications: z.json(),
	history_public_to_subscribers: z.json(),
	topics_policy: z.json().optional(),
	first_message_id: z.json().nullable(),
	folder_id: z.json().nullable(),
	default_code_block_language: z.json().optional(),
	is_recently_active: z.json(),
	is_announcement_only: z.json(),
	can_add_subscribers_group: z.json().optional(),
	can_remove_subscribers_group: z.json(),
	can_administer_channel_group: z.json().optional(),
	can_delete_any_message_group: z.json().optional(),
	can_delete_own_message_group: z.json().optional(),
	can_move_messages_out_of_channel_group: z.json().optional(),
	can_move_messages_within_channel_group: z.json().optional(),
	can_send_message_group: z.json().optional(),
	can_subscribe_group: z.json(),
	can_resolve_topics_group: z.json().optional(),
	can_create_topic_group: z.json().optional(),
	subscriber_count: z.json(),
	stream_weekly_traffic: z.number().refine(Number.isInteger).nullable(),
});
const outputAttachment = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		path_id: z.string().optional(),
		size: z.number().refine(Number.isInteger).optional(),
		create_time: z.number().refine(Number.isInteger).optional(),
		message_ids: z.array(z.number().refine(Number.isInteger)).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputCustomProfileField = z.object({
	id: z.number().refine(Number.isInteger),
	type: z.number().refine(Number.isInteger),
	order: z.number().refine(Number.isInteger),
	name: z.string(),
	hint: z.string(),
	field_data: z.string().optional(),
	display_in_profile_summary: z.boolean().optional(),
	required: z.boolean(),
	editable_by_user: z.boolean(),
	use_for_user_matching: z.boolean().optional(),
});
const outputDefaultChannelGroup = z
	.object({
		name: z.string().optional(),
		description: z.string().optional(),
		id: z.number().refine(Number.isInteger).optional(),
		streams: z.array(z.number().refine(Number.isInteger)).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputOnboardingStep = z
	.object({ type: z.string().optional(), name: z.string().optional() })
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputUserGroup = z
	.object({
		name: z.string().optional(),
		date_created: z.number().refine(Number.isInteger).nullable().optional(),
		creator_id: z.number().refine(Number.isInteger).nullable().optional(),
		description: z.string().optional(),
		members: z.array(z.number().refine(Number.isInteger)).optional(),
		direct_subgroup_ids: z
			.array(z.number().refine(Number.isInteger))
			.optional(),
		id: z.number().refine(Number.isInteger).optional(),
		is_system_group: z.boolean().optional(),
		can_add_members_group: z
			.union([
				z.number().refine(Number.isInteger),
				z
					.object({
						direct_members: z
							.array(z.number().refine(Number.isInteger))
							.optional(),
						direct_subgroups: z
							.array(z.number().refine(Number.isInteger))
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			])
			.optional(),
		can_join_group: z
			.union([
				z.number().refine(Number.isInteger),
				z
					.object({
						direct_members: z
							.array(z.number().refine(Number.isInteger))
							.optional(),
						direct_subgroups: z
							.array(z.number().refine(Number.isInteger))
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			])
			.optional(),
		can_leave_group: z
			.union([
				z.number().refine(Number.isInteger),
				z
					.object({
						direct_members: z
							.array(z.number().refine(Number.isInteger))
							.optional(),
						direct_subgroups: z
							.array(z.number().refine(Number.isInteger))
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			])
			.optional(),
		can_manage_group: z
			.union([
				z.number().refine(Number.isInteger),
				z
					.object({
						direct_members: z
							.array(z.number().refine(Number.isInteger))
							.optional(),
						direct_subgroups: z
							.array(z.number().refine(Number.isInteger))
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			])
			.optional(),
		can_mention_group: z
			.union([
				z.number().refine(Number.isInteger),
				z
					.object({
						direct_members: z
							.array(z.number().refine(Number.isInteger))
							.optional(),
						direct_subgroups: z
							.array(z.number().refine(Number.isInteger))
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			])
			.optional(),
		can_remove_members_group: z
			.union([
				z.number().refine(Number.isInteger),
				z
					.object({
						direct_members: z
							.array(z.number().refine(Number.isInteger))
							.optional(),
						direct_subgroups: z
							.array(z.number().refine(Number.isInteger))
							.optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			])
			.optional(),
		deactivated: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputRealmPlayground = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		pygments_language: z.string().optional(),
		url_template: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputRealmEmoji = z
	.object({
		id: z.string().optional(),
		name: z.string().optional(),
		source_url: z.string().optional(),
		still_url: z.string().nullable().optional(),
		deactivated: z.boolean().optional(),
		author_id: z.number().refine(Number.isInteger).nullable().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputRealmExport = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		acting_user_id: z.number().refine(Number.isInteger).optional(),
		export_time: z.number().optional(),
		deleted_timestamp: z.number().nullable().optional(),
		failed_timestamp: z.number().nullable().optional(),
		export_url: z.string().nullable().optional(),
		pending: z.boolean().optional(),
		export_from_prior_server: z.boolean().optional(),
		export_type: z
			.enum(['public', 'full_with_consent', 'full_without_consent'])
			.optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputBot = z
	.object({
		user_id: z.json().optional(),
		default_sending_stream: z.json().nullable().optional(),
		default_events_register_stream: z.json().nullable().optional(),
		default_all_public_streams: z.json().optional(),
		services: z.json().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputRealmAuthenticationMethod = z
	.object({
		enabled: z.boolean().optional(),
		available: z.boolean().optional(),
		unavailable_reason: z.string().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputDraft = z.object({
	id: z.number().refine(Number.isInteger).optional(),
	type: z.enum(['', 'stream', 'private']),
	to: z.array(z.number().refine(Number.isInteger)),
	topic: z.string(),
	content: z.string(),
	timestamp: z.number().refine(Number.isInteger).optional(),
});
const outputNavigationView = z.object({
	fragment: z.string(),
	is_pinned: z.boolean(),
	name: z.string().nullable().optional(),
});
const outputSavedSnippet = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		title: z.string().optional(),
		content: z.string().optional(),
		date_created: z.number().refine(Number.isInteger).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputReminder = z.object({
	reminder_id: z.number().refine(Number.isInteger),
	type: z.enum(['private']),
	to: z.array(z.number().refine(Number.isInteger)),
	content: z.string(),
	rendered_content: z.string(),
	scheduled_delivery_timestamp: z.number().refine(Number.isInteger),
	failed: z.boolean(),
	reminder_target_message_id: z.number().refine(Number.isInteger),
});
const outputScheduledMessage = z.object({
	scheduled_message_id: z.json(),
	type: z.json(),
	to: z.json(),
	topic: z.json().optional(),
	content: z.json(),
	rendered_content: z.json(),
	scheduled_delivery_timestamp: z.json(),
	failed: z.json(),
});
const outputChannelFolder = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		name: z.string().optional(),
		order: z.number().refine(Number.isInteger).optional(),
		date_created: z.number().refine(Number.isInteger).nullable().optional(),
		creator_id: z.number().refine(Number.isInteger).nullable().optional(),
		description: z.string().optional(),
		rendered_description: z.string().optional(),
		is_archived: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const outputJsonSuccess = z.object({
	result: z.json(),
	msg: z.json(),
	ignored_parameters_unsupported: z.json().optional(),
});
const inputDraft = z.strictObject({
	type: z.enum(['', 'stream', 'private']),
	to: z.array(z.int()),
	topic: z.string(),
	content: z.string(),
	timestamp: z.int().optional(),
});
const outputIgnoredParametersUnsupported = z.array(z.string());
const inputNavigationView = z.strictObject({
	fragment: z.string(),
	is_pinned: z.boolean(),
	name: z.string().nullable().optional(),
});
const inputRequiredContent = z.string();
const inputAnchor = z.string();
const inputEmojiCode = z.string();
const inputReactionType = z.string();
const inputOptionalContent = z.string();
const outputLegacyPresenceFormat = z
	.object({
		client: z.string().optional(),
		status: z.enum(['idle', 'active']).optional(),
		timestamp: z.number().refine(Number.isInteger).optional(),
		pushable: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputProfileDataUpdate = z.strictObject({
	id: z.int(),
	value: z.union([z.string().nullable(), z.array(z.int())]),
});
const inputPrincipals = z.union([z.array(z.string()), z.array(z.int())]);
const inputHistoryPublicToSubscribers = z.boolean();
const inputMessageRetentionDays = z.union([z.string(), z.int()]);
const inputDefaultPushNotifications = z.boolean();
const inputTopicsPolicy = z.enum([
	'inherit',
	'allow_empty_topic',
	'disable_empty_topic',
	'empty_topic_only',
]);
const inputChannelCanAddSubscribersGroup = z.union([
	z.int(),
	z.strictObject({
		direct_members: z.array(z.int()).optional(),
		direct_subgroups: z.array(z.int()).optional(),
	}),
]);
const inputCanRemoveSubscribersGroup = z.union([
	z.int(),
	z.strictObject({
		direct_members: z.array(z.int()).optional(),
		direct_subgroups: z.array(z.int()).optional(),
	}),
]);
const inputCanAdministerChannelGroup = z.union([
	z.int(),
	z.strictObject({
		direct_members: z.array(z.int()).optional(),
		direct_subgroups: z.array(z.int()).optional(),
	}),
]);
const inputCanDeleteAnyMessageGroup = z.union([
	z.int(),
	z.strictObject({
		direct_members: z.array(z.int()).optional(),
		direct_subgroups: z.array(z.int()).optional(),
	}),
]);
const inputCanDeleteOwnMessageGroup = z.union([
	z.int(),
	z.strictObject({
		direct_members: z.array(z.int()).optional(),
		direct_subgroups: z.array(z.int()).optional(),
	}),
]);
const inputCanMoveMessagesOutOfChannelGroup = z.union([
	z.int(),
	z.strictObject({
		direct_members: z.array(z.int()).optional(),
		direct_subgroups: z.array(z.int()).optional(),
	}),
]);
const inputCanMoveMessagesWithinChannelGroup = z.union([
	z.int(),
	z.strictObject({
		direct_members: z.array(z.int()).optional(),
		direct_subgroups: z.array(z.int()).optional(),
	}),
]);
const inputCanSendMessageGroup = z.union([
	z.int(),
	z.strictObject({
		direct_members: z.array(z.int()).optional(),
		direct_subgroups: z.array(z.int()).optional(),
	}),
]);
const inputCanSubscribeGroup = z.union([
	z.int(),
	z.strictObject({
		direct_members: z.array(z.int()).optional(),
		direct_subgroups: z.array(z.int()).optional(),
	}),
]);
const inputCanResolveTopicsGroup = z.union([
	z.int(),
	z.strictObject({
		direct_members: z.array(z.int()).optional(),
		direct_subgroups: z.array(z.int()).optional(),
	}),
]);
const inputCanCreateTopicGroup = z.union([
	z.int(),
	z.strictObject({
		direct_members: z.array(z.int()).optional(),
		direct_subgroups: z.array(z.int()).optional(),
	}),
]);
const inputSendNewSubscriptionMessages = z.boolean();
const inputDefaultCodeBlockLanguage = z.string();
const outputRealmDomain = z.object({
	domain: z.string(),
	allow_subdomains: z.boolean(),
});
const inputCustomProfileFieldHintSchema = z.string();
const inputCustomProfileFieldDataSchema = z.record(z.string(), z.json());
const inputCustomProfileFieldDisplayInProfileSummarySchema = z.boolean();
const inputCustomProfileFieldRequiredSchema = z.boolean();
const inputCustomProfileFieldEditableByUserSchema = z.boolean();
const inputCustomProfileFieldUseForUserMatchingSchema = z.boolean();
const inputSubscriptionProperty = z.enum([
	'color',
	'is_muted',
	'in_home_view',
	'pin_to_top',
	'desktop_notifications',
	'audible_notifications',
	'push_notifications',
	'email_notifications',
	'wildcard_mentions_notify',
	'web_left_sidebar_topics_order',
]);
const inputSubscriptionPropertyValue = z.union([
	z.boolean(),
	z.int(),
	z.string(),
]);
const inputLinkifierPattern = z.string();
const inputLinkifierURLTemplate = z.string();
const outputEmailAddressVisibility = z.number().refine(Number.isInteger);
const outputInvite = z
	.object({
		id: z.number().refine(Number.isInteger).optional(),
		invited_by_user_id: z.number().refine(Number.isInteger).optional(),
		invited: z.number().refine(Number.isInteger).optional(),
		expiry_date: z.number().refine(Number.isInteger).nullable().optional(),
		invited_as: z.number().refine(Number.isInteger).optional(),
		email: z.string().optional(),
		notify_referrer_on_join: z.boolean().optional(),
		link_url: z.string().optional(),
		is_multiuse: z.boolean().optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const inputInviteExpirationParameter = z.int().nullable();
const inputInviteRoleParameter = z.int();
const inputEventtypes = z.array(z.string());
const inputAllPublicChannels = z.boolean();
const inputNarrow = z.array(z.array(z.string()));
const outputBotConfiguration = z.record(z.string(), z.string());
const outputWebhookConfigOption = z.array(
	z
		.object({
			key: z.string().optional(),
			label: z.string().optional(),
			validator: z.string().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
);
const outputWebhookUrlOption = z.array(
	z
		.object({
			key: z.string().optional(),
			label: z.string().optional(),
			input_type: z.string().optional(),
		})
		.refine((value) => Object.keys(value).length > 0, 'Missing result fields'),
);
const outputGroupPermissionSetting = z
	.object({
		require_system_group: z.boolean().optional(),
		allow_internet_group: z.boolean().optional(),
		allow_nobody_group: z.boolean().optional(),
		allow_everyone_group: z.boolean().optional(),
		default_group_name: z.string().optional(),
		default_for_system_groups: z.string().nullable().optional(),
		allowed_system_groups: z.array(z.string()).optional(),
	})
	.refine((value) => Object.keys(value).length > 0, 'Missing result fields');
const operations = {
	'bots.getBotStorage': operation(
		'bots.getBotStorage',
		'GET',
		'/api/v1/bot_storage',
		z.strictObject({ keys: z.json().optional() }),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			storage: z.record(z.string(), z.string()).optional(),
		}),
		"Get a bot's stored data",
		'read',
	),
	'bots.removeBotStorage': operation(
		'bots.removeBotStorage',
		'DELETE',
		'/api/v1/bot_storage',
		z.strictObject({
			body: z.strictObject({ keys: z.array(z.string()).optional() }),
		}),
		outputJsonSuccess,
		"Remove a bot's stored data",
		'destructive',
	),
	'bots.updateBotStorage': operation(
		'bots.updateBotStorage',
		'PUT',
		'/api/v1/bot_storage',
		z.strictObject({
			body: z.strictObject({ storage: z.record(z.string(), z.string()) }),
		}),
		outputJsonSuccess,
		"Update a bot's stored data",
		'write',
	),
	'channels.addDefaultStream': operation(
		'channels.addDefaultStream',
		'POST',
		'/api/v1/default_streams',
		z.strictObject({ body: z.strictObject({ stream_id: z.int() }) }),
		outputJsonSuccess,
		'Add a default channel',
		'write',
	),
	'channels.archiveStream': operation(
		'channels.archiveStream',
		'DELETE',
		'/api/v1/streams/{stream_id}',
		z.strictObject({
			stream_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Archive a channel',
		'destructive',
	),
	'channels.createBigBlueButtonVideoCall': operation(
		'channels.createBigBlueButtonVideoCall',
		'GET',
		'/api/v1/calls/bigbluebutton/create',
		z.strictObject({
			meeting_name: z.string(),
			voice_only: z.boolean().optional(),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			url: z.string().optional(),
		}),
		'Create BigBlueButton video call',
		'read',
	),
	'channels.createChannel': operation(
		'channels.createChannel',
		'POST',
		'/api/v1/channels/create',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				description: z.string().optional(),
				subscribers: z.array(z.int()),
				announce: z.boolean().optional(),
				invite_only: z.boolean().optional(),
				is_web_public: z.boolean().optional(),
				is_default_stream: z.boolean().optional(),
				folder_id: z.int().optional(),
				topics_policy: inputTopicsPolicy.optional(),
				history_public_to_subscribers:
					inputHistoryPublicToSubscribers.optional(),
				message_retention_days: inputMessageRetentionDays.optional(),
				can_add_subscribers_group:
					inputChannelCanAddSubscribersGroup.optional(),
				can_create_topic_group: inputCanCreateTopicGroup.optional(),
				can_delete_any_message_group: inputCanDeleteAnyMessageGroup.optional(),
				can_delete_own_message_group: inputCanDeleteOwnMessageGroup.optional(),
				can_remove_subscribers_group: inputCanRemoveSubscribersGroup.optional(),
				can_administer_channel_group: inputCanAdministerChannelGroup.optional(),
				can_move_messages_out_of_channel_group:
					inputCanMoveMessagesOutOfChannelGroup.optional(),
				can_move_messages_within_channel_group:
					inputCanMoveMessagesWithinChannelGroup.optional(),
				can_send_message_group: inputCanSendMessageGroup.optional(),
				can_subscribe_group: inputCanSubscribeGroup.optional(),
				can_resolve_topics_group: inputCanResolveTopicsGroup.optional(),
				default_push_notifications: inputDefaultPushNotifications.optional(),
				default_code_block_language: inputDefaultCodeBlockLanguage.optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			id: z.number().refine(Number.isInteger).optional(),
		}),
		'Create a channel',
		'destructive',
	),
	'channels.createChannelFolder': operation(
		'channels.createChannelFolder',
		'POST',
		'/api/v1/channel_folders/create',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				description: z.string().optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			channel_folder_id: z.number().refine(Number.isInteger),
		}),
		'Create a channel folder',
		'destructive',
	),
	'channels.createConstructorGroupsVideoCall': operation(
		'channels.createConstructorGroupsVideoCall',
		'POST',
		'/api/v1/calls/constructorgroups/create',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			url: z.string().optional(),
		}),
		'Create Constructor Groups video call',
		'destructive',
	),
	'channels.createGoogleMeetVideoCall': operation(
		'channels.createGoogleMeetVideoCall',
		'POST',
		'/api/v1/calls/google_meet/create',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			url: z.string().optional(),
		}),
		'Create Google Meet video call',
		'destructive',
	),
	'channels.createNextcloudTalkVideoCall': operation(
		'channels.createNextcloudTalkVideoCall',
		'POST',
		'/api/v1/calls/nextcloud_talk/create',
		z.strictObject({ body: z.strictObject({ room_name: z.string() }) }),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			url: z.string().optional(),
		}),
		'Create Nextcloud Talk video call',
		'destructive',
	),
	'channels.createWebexVideoCall': operation(
		'channels.createWebexVideoCall',
		'POST',
		'/api/v1/calls/webex/create',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			url: z.string().optional(),
		}),
		'Create Webex video call',
		'destructive',
	),
	'channels.deleteTopic': operation(
		'channels.deleteTopic',
		'POST',
		'/api/v1/streams/{stream_id}/delete_topic',
		z.strictObject({
			stream_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ topic_name: z.string() }),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			complete: z.boolean(),
		}),
		'Delete a topic',
		'destructive',
	),
	'channels.getChannelFolders': operation(
		'channels.getChannelFolders',
		'GET',
		'/api/v1/channel_folders',
		z.strictObject({
			body: z.strictObject({ include_archived: z.boolean().optional() }),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			channel_folders: z.array(outputChannelFolder).optional(),
		}),
		'Get channel folders',
		'read',
	),
	'channels.getStreamById': operation(
		'channels.getStreamById',
		'GET',
		'/api/v1/streams/{stream_id}',
		z.strictObject({
			stream_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			stream: outputBasicChannel.optional(),
		}),
		'Get a channel by ID',
		'read',
	),
	'channels.getStreamId': operation(
		'channels.getStreamId',
		'GET',
		'/api/v1/get_stream_id',
		z.strictObject({ stream: z.string() }),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			stream_id: z.number().refine(Number.isInteger).optional(),
		}),
		'Get channel ID',
		'read',
	),
	'channels.getStreamTopics': operation(
		'channels.getStreamTopics',
		'GET',
		'/api/v1/users/me/{stream_id}/topics',
		z.strictObject({
			stream_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			allow_empty_topic_name: z.boolean().optional(),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			topics: z
				.array(
					z
						.object({
							max_id: z.number().refine(Number.isInteger).optional(),
							name: z.string().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
		}),
		'Get topics in a channel',
		'read',
	),
	'channels.getStreams': operation(
		'channels.getStreams',
		'GET',
		'/api/v1/streams',
		z.strictObject({
			include_public: z.boolean().optional(),
			include_web_public: z.boolean().optional(),
			include_subscribed: z.boolean().optional(),
			exclude_archived: z.boolean().optional(),
			include_all_active: z.boolean().optional(),
			include_all: z.boolean().optional(),
			include_default: z.boolean().optional(),
			include_owner_subscribed: z.boolean().optional(),
			include_can_access_content: z.boolean().optional(),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			streams: z
				.array(
					z.object({
						stream_id: z.json(),
						name: z.json(),
						is_archived: z.json(),
						description: z.json(),
						date_created: z.json(),
						creator_id: z.json().nullable(),
						invite_only: z.json(),
						rendered_description: z.json(),
						is_web_public: z.json(),
						stream_post_policy: z.json(),
						message_retention_days: z.json().nullable(),
						default_push_notifications: z.json(),
						history_public_to_subscribers: z.json(),
						topics_policy: z.json().optional(),
						first_message_id: z.json().nullable(),
						folder_id: z.json().nullable(),
						default_code_block_language: z.json(),
						is_recently_active: z.json(),
						is_announcement_only: z.json(),
						can_add_subscribers_group: z.json().optional(),
						can_remove_subscribers_group: z.json(),
						can_administer_channel_group: z.json().optional(),
						can_delete_any_message_group: z.json().optional(),
						can_delete_own_message_group: z.json().optional(),
						can_move_messages_out_of_channel_group: z.json().optional(),
						can_move_messages_within_channel_group: z.json().optional(),
						can_send_message_group: z.json().optional(),
						can_subscribe_group: z.json(),
						can_resolve_topics_group: z.json().optional(),
						can_create_topic_group: z.json().optional(),
						subscriber_count: z.json(),
						stream_weekly_traffic: z
							.number()
							.refine(Number.isInteger)
							.nullable(),
						is_default: z.boolean().optional(),
					}),
				)
				.optional(),
		}),
		'Get all channels',
		'read',
	),
	'channels.getSubscribers': operation(
		'channels.getSubscribers',
		'GET',
		'/api/v1/streams/{stream_id}/members',
		z.strictObject({
			stream_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			subscribers: z.array(z.number().refine(Number.isInteger)).optional(),
		}),
		'Get channel subscribers',
		'read',
	),
	'channels.getSubscriptionStatus': operation(
		'channels.getSubscriptionStatus',
		'GET',
		'/api/v1/users/{user_id}/subscriptions/{stream_id}',
		z.strictObject({
			user_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			stream_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			is_subscribed: z.boolean().optional(),
		}),
		'Get subscription status',
		'read',
	),
	'channels.getSubscriptions': operation(
		'channels.getSubscriptions',
		'GET',
		'/api/v1/users/me/subscriptions',
		z.strictObject({
			include_subscribers: z.enum(['true', 'false', 'partial']).optional(),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			subscriptions: z.array(outputSubscription),
		}),
		'Get subscribed channels',
		'read',
	),
	'channels.getUserChannels': operation(
		'channels.getUserChannels',
		'GET',
		'/api/v1/users/{user_id}/channels',
		z.strictObject({
			user_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			subscribed_channel_ids: z
				.array(z.number().refine(Number.isInteger))
				.optional(),
		}),
		"Get a user's subscribed channels",
		'read',
	),
	'channels.muteTopic': operation(
		'channels.muteTopic',
		'PATCH',
		'/api/v1/users/me/subscriptions/muted_topics',
		z.strictObject({
			body: z.strictObject({
				stream_id: z.int().optional(),
				stream: z.string().optional(),
				topic: z.string(),
				op: z.enum(['add', 'remove']),
			}),
		}),
		outputJsonSuccess,
		'Topic muting',
		'write',
	),
	'channels.patchChannelFolders': operation(
		'channels.patchChannelFolders',
		'PATCH',
		'/api/v1/channel_folders',
		z.strictObject({ body: z.strictObject({ order: z.array(z.int()) }) }),
		outputJsonSuccess,
		'Reorder channel folders',
		'destructive',
	),
	'channels.removeDefaultStream': operation(
		'channels.removeDefaultStream',
		'DELETE',
		'/api/v1/default_streams',
		z.strictObject({ body: z.strictObject({ stream_id: z.int() }) }),
		outputJsonSuccess,
		'Remove a default channel',
		'destructive',
	),
	'channels.subscribe': operation(
		'channels.subscribe',
		'POST',
		'/api/v1/users/me/subscriptions',
		z.strictObject({
			body: z.strictObject({
				subscriptions: z.array(
					z.strictObject({
						name: z.string(),
						description: z.string().optional(),
						color: z.string().optional(),
					}),
				),
				principals: inputPrincipals.optional(),
				authorization_errors_fatal: z.boolean().optional(),
				announce: z.boolean().optional(),
				invite_only: z.boolean().optional(),
				is_web_public: z.boolean().optional(),
				is_default_stream: z.boolean().optional(),
				history_public_to_subscribers:
					inputHistoryPublicToSubscribers.optional(),
				message_retention_days: inputMessageRetentionDays.optional(),
				default_push_notifications: inputDefaultPushNotifications.optional(),
				topics_policy: inputTopicsPolicy.optional(),
				can_add_subscribers_group:
					inputChannelCanAddSubscribersGroup.optional(),
				can_remove_subscribers_group: inputCanRemoveSubscribersGroup.optional(),
				can_administer_channel_group: inputCanAdministerChannelGroup.optional(),
				can_delete_any_message_group: inputCanDeleteAnyMessageGroup.optional(),
				can_delete_own_message_group: inputCanDeleteOwnMessageGroup.optional(),
				can_move_messages_out_of_channel_group:
					inputCanMoveMessagesOutOfChannelGroup.optional(),
				can_move_messages_within_channel_group:
					inputCanMoveMessagesWithinChannelGroup.optional(),
				can_send_message_group: inputCanSendMessageGroup.optional(),
				can_subscribe_group: inputCanSubscribeGroup.optional(),
				can_resolve_topics_group: inputCanResolveTopicsGroup.optional(),
				can_create_topic_group: inputCanCreateTopicGroup.optional(),
				folder_id: z.int().optional(),
				send_new_subscription_messages:
					inputSendNewSubscriptionMessages.optional(),
				default_code_block_language: inputDefaultCodeBlockLanguage.optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			subscribed: z.record(z.string(), z.array(z.string())).optional(),
			already_subscribed: z.record(z.string(), z.array(z.string())).optional(),
			unauthorized: z.array(z.string()).optional(),
			new_subscription_messages_sent: z.boolean().optional(),
		}),
		'Subscribe to a channel',
		'destructive',
	),
	'channels.unsubscribe': operation(
		'channels.unsubscribe',
		'DELETE',
		'/api/v1/users/me/subscriptions',
		z.strictObject({
			body: z.strictObject({
				subscriptions: z.array(z.string()),
				principals: inputPrincipals.optional(),
				send_messages_to_removed_subscribers: z.boolean().optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			not_removed: z.array(z.string()).optional(),
			removed: z.array(z.string()).optional(),
			messages_sent_to_removed_subscribers: z.boolean().optional(),
		}),
		'Unsubscribe from a channel',
		'destructive',
	),
	'channels.updateChannelFolder': operation(
		'channels.updateChannelFolder',
		'PATCH',
		'/api/v1/channel_folders/{channel_folder_id}',
		z.strictObject({
			channel_folder_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
				is_archived: z.boolean().optional(),
			}),
		}),
		outputJsonSuccess,
		'Update a channel folder',
		'destructive',
	),
	'channels.updateStream': operation(
		'channels.updateStream',
		'PATCH',
		'/api/v1/streams/{stream_id}',
		z.strictObject({
			stream_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				description: z.string().optional(),
				new_name: z.string().optional(),
				is_private: z.boolean().optional(),
				is_web_public: z.boolean().optional(),
				history_public_to_subscribers: z.boolean().optional(),
				is_default_stream: z.boolean().optional(),
				message_retention_days: inputMessageRetentionDays.optional(),
				default_push_notifications: inputDefaultPushNotifications.optional(),
				is_archived: z.boolean().optional(),
				folder_id: z.int().nullable().optional(),
				default_code_block_language: inputDefaultCodeBlockLanguage.optional(),
				topics_policy: inputTopicsPolicy.optional(),
				can_add_subscribers_group: z
					.strictObject({
						new: z.union([
							z.int(),
							z.strictObject({
								direct_members: z.array(z.int()).optional(),
								direct_subgroups: z.array(z.int()).optional(),
							}),
						]),
						old: z
							.union([
								z.int(),
								z.strictObject({
									direct_members: z.array(z.int()).optional(),
									direct_subgroups: z.array(z.int()).optional(),
								}),
							])
							.optional(),
					})
					.optional(),
				can_remove_subscribers_group: z
					.strictObject({
						new: z.union([
							z.int(),
							z.strictObject({
								direct_members: z.array(z.int()).optional(),
								direct_subgroups: z.array(z.int()).optional(),
							}),
						]),
						old: z
							.union([
								z.int(),
								z.strictObject({
									direct_members: z.array(z.int()).optional(),
									direct_subgroups: z.array(z.int()).optional(),
								}),
							])
							.optional(),
					})
					.optional(),
				can_administer_channel_group: z
					.strictObject({
						new: z.union([
							z.int(),
							z.strictObject({
								direct_members: z.array(z.int()).optional(),
								direct_subgroups: z.array(z.int()).optional(),
							}),
						]),
						old: z
							.union([
								z.int(),
								z.strictObject({
									direct_members: z.array(z.int()).optional(),
									direct_subgroups: z.array(z.int()).optional(),
								}),
							])
							.optional(),
					})
					.optional(),
				can_delete_any_message_group: z
					.strictObject({
						new: z.union([
							z.int(),
							z.strictObject({
								direct_members: z.array(z.int()).optional(),
								direct_subgroups: z.array(z.int()).optional(),
							}),
						]),
						old: z
							.union([
								z.int(),
								z.strictObject({
									direct_members: z.array(z.int()).optional(),
									direct_subgroups: z.array(z.int()).optional(),
								}),
							])
							.optional(),
					})
					.optional(),
				can_delete_own_message_group: z
					.strictObject({
						new: z.union([
							z.int(),
							z.strictObject({
								direct_members: z.array(z.int()).optional(),
								direct_subgroups: z.array(z.int()).optional(),
							}),
						]),
						old: z
							.union([
								z.int(),
								z.strictObject({
									direct_members: z.array(z.int()).optional(),
									direct_subgroups: z.array(z.int()).optional(),
								}),
							])
							.optional(),
					})
					.optional(),
				can_move_messages_out_of_channel_group: z
					.strictObject({
						new: z.union([
							z.int(),
							z.strictObject({
								direct_members: z.array(z.int()).optional(),
								direct_subgroups: z.array(z.int()).optional(),
							}),
						]),
						old: z
							.union([
								z.int(),
								z.strictObject({
									direct_members: z.array(z.int()).optional(),
									direct_subgroups: z.array(z.int()).optional(),
								}),
							])
							.optional(),
					})
					.optional(),
				can_move_messages_within_channel_group: z
					.strictObject({
						new: z.union([
							z.int(),
							z.strictObject({
								direct_members: z.array(z.int()).optional(),
								direct_subgroups: z.array(z.int()).optional(),
							}),
						]),
						old: z
							.union([
								z.int(),
								z.strictObject({
									direct_members: z.array(z.int()).optional(),
									direct_subgroups: z.array(z.int()).optional(),
								}),
							])
							.optional(),
					})
					.optional(),
				can_send_message_group: z
					.strictObject({
						new: z.union([
							z.int(),
							z.strictObject({
								direct_members: z.array(z.int()).optional(),
								direct_subgroups: z.array(z.int()).optional(),
							}),
						]),
						old: z
							.union([
								z.int(),
								z.strictObject({
									direct_members: z.array(z.int()).optional(),
									direct_subgroups: z.array(z.int()).optional(),
								}),
							])
							.optional(),
					})
					.optional(),
				can_subscribe_group: z
					.strictObject({
						new: z.union([
							z.int(),
							z.strictObject({
								direct_members: z.array(z.int()).optional(),
								direct_subgroups: z.array(z.int()).optional(),
							}),
						]),
						old: z
							.union([
								z.int(),
								z.strictObject({
									direct_members: z.array(z.int()).optional(),
									direct_subgroups: z.array(z.int()).optional(),
								}),
							])
							.optional(),
					})
					.optional(),
				can_resolve_topics_group: z
					.strictObject({
						new: z.union([
							z.int(),
							z.strictObject({
								direct_members: z.array(z.int()).optional(),
								direct_subgroups: z.array(z.int()).optional(),
							}),
						]),
						old: z
							.union([
								z.int(),
								z.strictObject({
									direct_members: z.array(z.int()).optional(),
									direct_subgroups: z.array(z.int()).optional(),
								}),
							])
							.optional(),
					})
					.optional(),
				can_create_topic_group: z
					.strictObject({
						new: z.union([
							z.int(),
							z.strictObject({
								direct_members: z.array(z.int()).optional(),
								direct_subgroups: z.array(z.int()).optional(),
							}),
						]),
						old: z
							.union([
								z.int(),
								z.strictObject({
									direct_members: z.array(z.int()).optional(),
									direct_subgroups: z.array(z.int()).optional(),
								}),
							])
							.optional(),
					})
					.optional(),
			}),
		}),
		outputJsonSuccess,
		'Update a channel',
		'write',
	),
	'channels.updateSubscriptionProperty': operation(
		'channels.updateSubscriptionProperty',
		'PATCH',
		'/api/v1/users/me/subscriptions/{stream_id}',
		z.strictObject({
			stream_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				property: inputSubscriptionProperty,
				value: inputSubscriptionPropertyValue,
			}),
		}),
		outputJsonSuccess,
		'Update a subscription setting',
		'write',
	),
	'channels.updateSubscriptionSettings': operation(
		'channels.updateSubscriptionSettings',
		'POST',
		'/api/v1/users/me/subscriptions/properties',
		z.strictObject({
			body: z.strictObject({
				subscription_data: z.array(
					z.strictObject({
						stream_id: z.int(),
						property: inputSubscriptionProperty,
						value: inputSubscriptionPropertyValue,
					}),
				),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
		}),
		'Bulk update subscription settings',
		'write',
	),
	'channels.updateUserTopic': operation(
		'channels.updateUserTopic',
		'POST',
		'/api/v1/user_topics',
		z.strictObject({
			body: z.strictObject({
				stream_id: z.int(),
				topic: z.string(),
				visibility_policy: z.int(),
			}),
		}),
		outputJsonSuccess,
		'Update personal preferences for a topic',
		'write',
	),
	'drafts.createDrafts': operation(
		'drafts.createDrafts',
		'POST',
		'/api/v1/drafts',
		z.strictObject({
			body: z.strictObject({ drafts: z.array(inputDraft).optional() }),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			ids: z.array(z.number().refine(Number.isInteger)).optional(),
		}),
		'Create drafts',
		'write',
	),
	'drafts.createSavedSnippet': operation(
		'drafts.createSavedSnippet',
		'POST',
		'/api/v1/saved_snippets',
		z.strictObject({
			body: z.strictObject({ title: z.string(), content: z.string() }),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			saved_snippet_id: z.number().refine(Number.isInteger).optional(),
		}),
		'Create a saved snippet',
		'write',
	),
	'drafts.deleteDraft': operation(
		'drafts.deleteDraft',
		'DELETE',
		'/api/v1/drafts/{draft_id}',
		z.strictObject({
			draft_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Delete a draft',
		'destructive',
	),
	'drafts.deleteSavedSnippet': operation(
		'drafts.deleteSavedSnippet',
		'DELETE',
		'/api/v1/saved_snippets/{saved_snippet_id}',
		z.strictObject({
			saved_snippet_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Delete a saved snippet',
		'destructive',
	),
	'drafts.editDraft': operation(
		'drafts.editDraft',
		'PATCH',
		'/api/v1/drafts/{draft_id}',
		z.strictObject({
			draft_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				draft: z.strictObject({
					type: z.enum(['', 'stream', 'private']),
					to: z.array(z.int()),
					topic: z.string(),
					content: z.string(),
					timestamp: z.int().optional(),
				}),
			}),
		}),
		outputJsonSuccess,
		'Edit a draft',
		'write',
	),
	'drafts.editSavedSnippet': operation(
		'drafts.editSavedSnippet',
		'PATCH',
		'/api/v1/saved_snippets/{saved_snippet_id}',
		z.strictObject({
			saved_snippet_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				title: z.string().optional(),
				content: z.string().optional(),
			}),
		}),
		outputJsonSuccess,
		'Edit a saved snippet',
		'write',
	),
	'drafts.getDrafts': operation(
		'drafts.getDrafts',
		'GET',
		'/api/v1/drafts',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			count: z.number().refine(Number.isInteger).optional(),
			drafts: z.array(outputDraft).optional(),
		}),
		'Get drafts',
		'read',
	),
	'drafts.getSavedSnippets': operation(
		'drafts.getSavedSnippets',
		'GET',
		'/api/v1/saved_snippets',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			saved_snippets: z.array(outputSavedSnippet).optional(),
		}),
		'Get all saved snippets',
		'read',
	),
	'invites.createInviteLink': operation(
		'invites.createInviteLink',
		'POST',
		'/api/v1/invites/multiuse',
		z.strictObject({
			body: z.strictObject({
				invite_expires_in_minutes: inputInviteExpirationParameter.optional(),
				invite_as: inputInviteRoleParameter.optional(),
				stream_ids: z.array(z.int()).optional(),
				group_ids: z.array(z.int()).optional(),
				include_realm_default_subscriptions: z.boolean().optional(),
				welcome_message_custom_text: z.string().nullable().optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			invite_link: z.string().optional(),
		}),
		'Create a reusable invitation link',
		'destructive',
	),
	'invites.getInvites': operation(
		'invites.getInvites',
		'GET',
		'/api/v1/invites',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			invites: z.array(outputInvite).optional(),
		}),
		'Get all invitations',
		'read',
	),
	'invites.resendEmailInvite': operation(
		'invites.resendEmailInvite',
		'POST',
		'/api/v1/invites/{invite_id}/resend',
		z.strictObject({
			invite_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Resend an email invitation',
		'destructive',
	),
	'invites.revokeEmailInvite': operation(
		'invites.revokeEmailInvite',
		'DELETE',
		'/api/v1/invites/{invite_id}',
		z.strictObject({
			invite_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Revoke an email invitation',
		'destructive',
	),
	'invites.revokeInviteLink': operation(
		'invites.revokeInviteLink',
		'DELETE',
		'/api/v1/invites/multiuse/{invite_id}',
		z.strictObject({
			invite_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Revoke a reusable invitation link',
		'destructive',
	),
	'invites.sendInvites': operation(
		'invites.sendInvites',
		'POST',
		'/api/v1/invites',
		z.strictObject({
			body: z.strictObject({
				invitee_emails: z.string(),
				invite_expires_in_minutes: inputInviteExpirationParameter.optional(),
				invite_as: inputInviteRoleParameter.optional(),
				stream_ids: z.array(z.int()),
				group_ids: z.array(z.int()).optional(),
				include_realm_default_subscriptions: z.boolean().optional(),
				notify_referrer_on_join: z.boolean().optional(),
				welcome_message_custom_text: z.string().nullable().optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
		}),
		'Send invitations',
		'destructive',
	),
	'messages.addReaction': operation(
		'messages.addReaction',
		'POST',
		'/api/v1/messages/{message_id}/reactions',
		z.strictObject({
			message_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				emoji_name: z.string(),
				emoji_code: inputEmojiCode.optional(),
				reaction_type: inputReactionType.optional(),
			}),
		}),
		outputJsonSuccess,
		'Add an emoji reaction',
		'destructive',
	),
	'messages.checkMessagesMatchNarrow': operation(
		'messages.checkMessagesMatchNarrow',
		'GET',
		'/api/v1/messages/matches_narrow',
		z.strictObject({ msg_ids: z.json(), narrow: z.json() }),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			messages: z
				.record(
					z.string(),
					z
						.object({
							match_content: z.string().optional(),
							match_subject: z.string().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
		}),
		'Check if messages match a narrow',
		'read',
	),
	'messages.checkThumbnailStatus': operation(
		'messages.checkThumbnailStatus',
		'GET',
		'/api/v1/thumbnail/status/{realm_id_str}/{filename}',
		z.strictObject({
			realm_id_str: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			filename: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			has_thumbnail: z.boolean(),
		}),
		'Check thumbnail status',
		'read',
	),
	'messages.deleteMessage': operation(
		'messages.deleteMessage',
		'DELETE',
		'/api/v1/messages/{message_id}',
		z.strictObject({
			message_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Delete a message',
		'destructive',
	),
	'messages.getMessage': operation(
		'messages.getMessage',
		'GET',
		'/api/v1/messages/{message_id}',
		z.strictObject({
			message_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			apply_markdown: z.boolean().optional(),
			allow_empty_topic_name: z.boolean().optional(),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			raw_content: z.string().optional(),
			message: z
				.object({
					avatar_url: z.json().nullable().optional(),
					client: z.json().optional(),
					content: z.json().optional(),
					content_type: z.json().optional(),
					display_recipient: z.json().optional(),
					edit_history: z.json().optional(),
					id: z.json().optional(),
					is_me_message: z.json().optional(),
					last_edit_timestamp: z.json().optional(),
					last_moved_timestamp: z.json().optional(),
					reactions: z.json().optional(),
					recipient_id: z.json().optional(),
					sender_email: z.json().optional(),
					sender_full_name: z.json().optional(),
					sender_id: z.json().optional(),
					sender_realm_str: z.json().optional(),
					stream_id: z.json().optional(),
					subject: z.json().optional(),
					submessages: z.json().optional(),
					timestamp: z.json().optional(),
					topic_links: z.json().optional(),
					type: z.json().optional(),
					flags: z.array(z.string()).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.optional(),
		}),
		'Fetch a single message',
		'read',
	),
	'messages.getMessageHistory': operation(
		'messages.getMessageHistory',
		'GET',
		'/api/v1/messages/{message_id}/history',
		z.strictObject({
			message_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			allow_empty_topic_name: z.boolean().optional(),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			message_history: z
				.array(
					z
						.object({
							topic: z.string().optional(),
							prev_topic: z.string().optional(),
							stream: z.number().refine(Number.isInteger).optional(),
							prev_stream: z.number().refine(Number.isInteger).optional(),
							content: z.string().optional(),
							rendered_content: z.string().optional(),
							prev_content: z.string().optional(),
							prev_rendered_content: z.string().optional(),
							user_id: z
								.number()
								.refine(Number.isInteger)
								.nullable()
								.optional(),
							content_html_diff: z.string().optional(),
							timestamp: z.number().refine(Number.isInteger).optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
		}),
		"Get a message's edit history",
		'read',
	),
	'messages.getMessages': operation(
		'messages.getMessages',
		'GET',
		'/api/v1/messages',
		z.strictObject({
			anchor: inputAnchor.optional(),
			include_anchor: z.boolean().optional(),
			anchor_date: z.string().optional(),
			num_before: z.int().min(0).optional(),
			num_after: z.int().min(0).optional(),
			narrow: z.json().optional(),
			client_gravatar: z.boolean().optional(),
			apply_markdown: z.boolean().optional(),
			use_first_unread_anchor: z.boolean().optional(),
			message_ids: z.json().optional(),
			allow_empty_topic_name: z.boolean().optional(),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			anchor: z.number().refine(Number.isInteger).optional(),
			found_newest: z.boolean().optional(),
			found_oldest: z.boolean().optional(),
			found_anchor: z.boolean().optional(),
			history_limited: z.boolean().optional(),
			messages: z.array(
				z
					.object({
						avatar_url: z.json().nullable().optional(),
						client: z.json().optional(),
						content: z.json().optional(),
						content_type: z.json().optional(),
						display_recipient: z.json().optional(),
						edit_history: z.json().optional(),
						id: z.json().optional(),
						is_me_message: z.json().optional(),
						last_edit_timestamp: z.json().optional(),
						last_moved_timestamp: z.json().optional(),
						reactions: z.json().optional(),
						recipient_id: z.json().optional(),
						sender_email: z.json().optional(),
						sender_full_name: z.json().optional(),
						sender_id: z.json().optional(),
						sender_realm_str: z.json().optional(),
						stream_id: z.json().optional(),
						subject: z.json().optional(),
						submessages: z.json().optional(),
						timestamp: z.json().optional(),
						topic_links: z.json().optional(),
						type: z.json().optional(),
						flags: z.array(z.string()).optional(),
						match_content: z.string().optional(),
						match_subject: z.string().optional(),
					})
					.refine(
						(value) => Object.keys(value).length > 0,
						'Missing result fields',
					),
			),
		}),
		'Get messages',
		'read',
	),
	'messages.getReadReceipts': operation(
		'messages.getReadReceipts',
		'GET',
		'/api/v1/messages/{message_id}/read_receipts',
		z.strictObject({
			message_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			user_ids: z.array(z.number().refine(Number.isInteger)).optional(),
		}),
		"Get a message's read receipts",
		'read',
	),
	'messages.markAllAsRead': operation(
		'messages.markAllAsRead',
		'POST',
		'/api/v1/mark_all_as_read',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			complete: z.boolean(),
		}),
		'Mark all messages as read',
		'destructive',
	),
	'messages.markStreamAsRead': operation(
		'messages.markStreamAsRead',
		'POST',
		'/api/v1/mark_stream_as_read',
		z.strictObject({ body: z.strictObject({ stream_id: z.int() }) }),
		outputJsonSuccess,
		'Mark messages in a channel as read',
		'write',
	),
	'messages.markTopicAsRead': operation(
		'messages.markTopicAsRead',
		'POST',
		'/api/v1/mark_topic_as_read',
		z.strictObject({
			body: z.strictObject({ stream_id: z.int(), topic_name: z.string() }),
		}),
		outputJsonSuccess,
		'Mark messages in a topic as read',
		'write',
	),
	'messages.removeReaction': operation(
		'messages.removeReaction',
		'DELETE',
		'/api/v1/messages/{message_id}/reactions',
		z.strictObject({
			message_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				emoji_name: z.string().optional(),
				emoji_code: inputEmojiCode.optional(),
				reaction_type: inputReactionType.optional(),
			}),
		}),
		outputJsonSuccess,
		'Remove an emoji reaction',
		'destructive',
	),
	'messages.renderMessage': operation(
		'messages.renderMessage',
		'POST',
		'/api/v1/messages/render',
		z.strictObject({
			body: z.strictObject({
				content: inputRequiredContent,
				populate_url_embed_data: z.boolean().optional(),
				default_code_block_language: z.string().optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			rendered: z.string().optional(),
		}),
		'Render a message',
		'read',
	),
	'messages.reportMessage': operation(
		'messages.reportMessage',
		'POST',
		'/api/v1/messages/{message_id}/report',
		z.strictObject({
			message_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				report_type: z.string(),
				description: z.string().optional(),
			}),
		}),
		outputJsonSuccess,
		'Report a message',
		'destructive',
	),
	'messages.sendMessage': operation(
		'messages.sendMessage',
		'POST',
		'/api/v1/messages',
		z.strictObject({
			body: z.strictObject({
				type: z.enum(['direct', 'channel', 'stream', 'private']),
				to: z.union([
					z.string(),
					z.int(),
					z.array(z.string()),
					z.array(z.int()).min(1),
				]),
				content: inputRequiredContent,
				topic: z.string().optional(),
				queue_id: z.string().optional(),
				local_id: z.string().optional(),
				read_by_sender: z.boolean().optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			id: z.number().refine(Number.isInteger),
			message_url: z.string(),
			message_link: z.string(),
			automatic_new_visibility_policy: z
				.number()
				.refine(Number.isInteger)
				.optional(),
		}),
		'Send a message',
		'destructive',
	),
	'messages.updateMessage': operation(
		'messages.updateMessage',
		'PATCH',
		'/api/v1/messages/{message_id}',
		z.strictObject({
			message_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				topic: z.string().optional(),
				propagate_mode: z
					.enum(['change_one', 'change_later', 'change_all'])
					.optional(),
				send_notification_to_old_thread: z.boolean().optional(),
				send_notification_to_new_thread: z.boolean().optional(),
				content: inputOptionalContent.optional(),
				prev_content_sha256: z.string().optional(),
				stream_id: z.int().optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			detached_uploads: z.array(outputAttachment).optional(),
		}),
		'Edit a message',
		'destructive',
	),
	'messages.updateMessageFlags': operation(
		'messages.updateMessageFlags',
		'POST',
		'/api/v1/messages/flags',
		z.strictObject({
			body: z.strictObject({
				messages: z.array(z.int()),
				op: z.enum(['add', 'remove']),
				flag: z.string(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			messages: z.array(z.number().refine(Number.isInteger)).optional(),
			ignored_because_not_subscribed_channels: z
				.array(z.number().refine(Number.isInteger))
				.optional(),
		}),
		'Update personal message flags',
		'write',
	),
	'messages.updateMessageFlagsForNarrow': operation(
		'messages.updateMessageFlagsForNarrow',
		'POST',
		'/api/v1/messages/flags/narrow',
		z.strictObject({
			body: z.strictObject({
				anchor: z.string(),
				include_anchor: z.boolean().optional(),
				num_before: z.int().min(0),
				num_after: z.int().min(0),
				narrow: z.array(
					z.union([
						z.strictObject({
							operator: z.string(),
							operand: z.union([z.string(), z.int(), z.array(z.int())]),
							negated: z.boolean().optional(),
						}),
						z.array(z.string()).min(2).max(2),
					]),
				),
				op: z.enum(['add', 'remove']),
				flag: z.string(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported:
				outputIgnoredParametersUnsupported.optional(),
			processed_count: z.number().refine(Number.isInteger),
			updated_count: z.number().refine(Number.isInteger),
			first_processed_id: z.number().refine(Number.isInteger).nullable(),
			last_processed_id: z.number().refine(Number.isInteger).nullable(),
			found_oldest: z.boolean(),
			found_newest: z.boolean(),
			ignored_because_not_subscribed_channels: z
				.array(z.number().refine(Number.isInteger))
				.optional(),
		}),
		'Update personal message flags for narrow',
		'write',
	),
	'navigationViews.addNavigationView': operation(
		'navigationViews.addNavigationView',
		'POST',
		'/api/v1/navigation_views',
		z.strictObject({ body: inputNavigationView }),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported:
				outputIgnoredParametersUnsupported.optional(),
		}),
		'Add a navigation view',
		'write',
	),
	'navigationViews.editNavigationView': operation(
		'navigationViews.editNavigationView',
		'PATCH',
		'/api/v1/navigation_views/{fragment}',
		z.strictObject({
			fragment: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				is_pinned: z.boolean().optional(),
				name: z.string().optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported:
				outputIgnoredParametersUnsupported.optional(),
		}),
		'Update the navigation view',
		'write',
	),
	'navigationViews.getNavigationViews': operation(
		'navigationViews.getNavigationViews',
		'GET',
		'/api/v1/navigation_views',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported:
				outputIgnoredParametersUnsupported.optional(),
			navigation_views: z.array(outputNavigationView).optional(),
		}),
		'Get all navigation views',
		'read',
	),
	'navigationViews.removeNavigationView': operation(
		'navigationViews.removeNavigationView',
		'DELETE',
		'/api/v1/navigation_views/{fragment}',
		z.strictObject({
			fragment: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Remove a navigation view',
		'destructive',
	),
	'realTimeEvents.deleteQueue': operation(
		'realTimeEvents.deleteQueue',
		'DELETE',
		'/api/v1/events',
		z.strictObject({ body: z.strictObject({ queue_id: z.string() }) }),
		outputJsonSuccess,
		'Delete an event queue',
		'destructive',
	),
	'realTimeEvents.getEvents': operation(
		'realTimeEvents.getEvents',
		'GET',
		'/api/v1/events',
		z.strictObject({
			queue_id: z.string(),
			last_event_id: z.int().optional(),
			dont_block: z.literal(true),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			events: z
				.array(
					z.union([
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['alert_words']).optional(),
								alert_words: z.array(z.string()).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['user_settings']).optional(),
								op: z.enum(['update']).optional(),
								property: z.string().optional(),
								value: z
									.union([
										z.boolean(),
										z.number().refine(Number.isInteger),
										z.string(),
									])
									.optional(),
								language_name: z.string().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm_user']).optional(),
								op: z.enum(['update']).optional(),
								person: z
									.union([
										z
											.object({
												user_id: z.number().refine(Number.isInteger).optional(),
												full_name: z.string().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
										z
											.object({
												user_id: z.number().refine(Number.isInteger).optional(),
												avatar_url: z.string().optional(),
												avatar_source: z.string().optional(),
												avatar_url_medium: z.string().optional(),
												avatar_version: z
													.number()
													.refine(Number.isInteger)
													.optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
										z
											.object({
												user_id: z.number().refine(Number.isInteger).optional(),
												email: z.string().optional(),
												timezone: z.string().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
										z
											.object({
												user_id: z.number().refine(Number.isInteger).optional(),
												bot_owner_id: z
													.number()
													.refine(Number.isInteger)
													.optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
										z
											.object({
												user_id: z.number().refine(Number.isInteger).optional(),
												role: z.number().refine(Number.isInteger).optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
										z
											.object({
												user_id: z.number().refine(Number.isInteger).optional(),
												delivery_email: z.string().nullable().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
										z
											.object({
												user_id: z.number().refine(Number.isInteger).optional(),
												custom_profile_field: z
													.object({
														id: z.number().refine(Number.isInteger).optional(),
														value: z.string().nullable().optional(),
														rendered_value: z.string().optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													)
													.optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
										z
											.object({
												user_id: z.number().refine(Number.isInteger).optional(),
												new_email: z.string().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
										z
											.object({
												user_id: z.number().refine(Number.isInteger).optional(),
												is_active: z.boolean().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
										z
											.object({
												user_id: z.number().refine(Number.isInteger).optional(),
												is_imported_stub: z.boolean().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
										z
											.object({
												user_id: z.number().refine(Number.isInteger).optional(),
												date_joined: z.string().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
									])
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['subscription']).optional(),
								op: z.enum(['add']).optional(),
								subscriptions: z.array(outputSubscription).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['subscription']).optional(),
								op: z.enum(['remove']).optional(),
								subscriptions: z
									.array(
										z
											.object({
												stream_id: z
													.number()
													.refine(Number.isInteger)
													.optional(),
												name: z.string().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['subscription']).optional(),
								op: z.enum(['update']).optional(),
								stream_id: z.number().refine(Number.isInteger).optional(),
								property: z.string().optional(),
								value: z
									.union([
										z.number().refine(Number.isInteger),
										z.boolean(),
										z.string(),
									])
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['subscription']).optional(),
								op: z.enum(['peer_add']).optional(),
								stream_ids: z
									.array(z.number().refine(Number.isInteger))
									.optional(),
								user_ids: z
									.array(z.number().refine(Number.isInteger))
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['subscription']).optional(),
								op: z.enum(['peer_remove']).optional(),
								stream_ids: z
									.array(z.number().refine(Number.isInteger))
									.optional(),
								user_ids: z
									.array(z.number().refine(Number.isInteger))
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['message']).optional(),
								message: outputMessagesEvent.optional(),
								flags: z.array(z.string()).optional(),
								local_message_id: z.string().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['has_zoom_token']).optional(),
								value: z.boolean().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['has_webex_token']).optional(),
								value: z.boolean().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['has_google_meet_token']).optional(),
								value: z.boolean().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['invites_changed']).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm_user']).optional(),
								op: z.enum(['add']).optional(),
								person: outputUser.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm_user']).optional(),
								op: z.enum(['remove']).optional(),
								person: z
									.object({
										user_id: z.number().refine(Number.isInteger).optional(),
										full_name: z.string().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['presence']).optional(),
								presences: z
									.record(z.string(), outputModernPresenceFormat)
									.optional(),
								user_id: z.number().refine(Number.isInteger).optional(),
								email: z.string().optional(),
								server_timestamp: z.number().optional(),
								presence: z
									.record(
										z.string(),
										z
											.object({
												client: z.string().optional(),
												status: z.enum(['idle', 'active']).optional(),
												timestamp: z
													.number()
													.refine(Number.isInteger)
													.optional(),
												pushable: z.boolean().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['stream']).optional(),
								op: z.enum(['create']).optional(),
								streams: z.array(outputBasicChannel).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['stream']).optional(),
								op: z.enum(['delete']).optional(),
								streams: z
									.array(
										z
											.object({
												stream_id: z
													.number()
													.refine(Number.isInteger)
													.optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
									)
									.optional(),
								stream_ids: z
									.array(z.number().refine(Number.isInteger))
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['stream']).optional(),
								op: z.enum(['update']).optional(),
								stream_id: z.number().refine(Number.isInteger).optional(),
								name: z.string().optional(),
								property: z.string().optional(),
								value: z
									.union([
										z
											.object({
												direct_members: z
													.array(z.number().refine(Number.isInteger))
													.optional(),
												direct_subgroups: z
													.array(z.number().refine(Number.isInteger))
													.optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
										z.number().refine(Number.isInteger),
										z.boolean(),
										z.string().nullable(),
									])
									.optional(),
								rendered_description: z.string().optional(),
								history_public_to_subscribers: z.boolean().optional(),
								is_web_public: z.boolean().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								emoji_name: z.json().optional(),
								emoji_code: z.json().optional(),
								reaction_type: z.json().optional(),
								user_id: z.json().optional(),
								id: outputEventIdSchema.optional(),
								type: z.enum(['reaction']).optional(),
								op: z.enum(['add']).optional(),
								message_id: z.number().refine(Number.isInteger).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								emoji_name: z.json().optional(),
								emoji_code: z.json().optional(),
								reaction_type: z.json().optional(),
								user_id: z.json().optional(),
								id: outputEventIdSchema.optional(),
								type: z.enum(['reaction']).optional(),
								op: z.enum(['remove']).optional(),
								message_id: z.number().refine(Number.isInteger).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['attachment']).optional(),
								op: z.enum(['add']).optional(),
								attachment: outputAttachment.optional(),
								upload_space_used: z
									.number()
									.refine(Number.isInteger)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['attachment']).optional(),
								op: z.enum(['update']).optional(),
								attachment: outputAttachment.optional(),
								upload_space_used: z
									.number()
									.refine(Number.isInteger)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['attachment']).optional(),
								op: z.enum(['remove']).optional(),
								attachment: z
									.object({
										id: z.number().refine(Number.isInteger).optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
								upload_space_used: z
									.number()
									.refine(Number.isInteger)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['device']).optional(),
								op: z.enum(['add']).optional(),
								device_id: z.number().refine(Number.isInteger).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['device']).optional(),
								op: z.enum(['remove']).optional(),
								device_id: z.number().refine(Number.isInteger).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['device']).optional(),
								op: z.enum(['update']).optional(),
								device_id: z.number().refine(Number.isInteger).optional(),
								push_key_id: z.number().refine(Number.isInteger).optional(),
								push_token_id: z.string().nullable().optional(),
								pending_push_token_id: z.string().nullable().optional(),
								push_token_last_updated_timestamp: z
									.number()
									.refine(Number.isInteger)
									.optional(),
								push_registration_error_code: z.string().nullable().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['submessage']).optional(),
								msg_type: z.string().optional(),
								content: z.string().optional(),
								message_id: z.number().refine(Number.isInteger).optional(),
								sender_id: z.number().refine(Number.isInteger).optional(),
								submessage_id: z.number().refine(Number.isInteger).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['user_status']).optional(),
								away: z.boolean().optional(),
								status_text: z.string().optional(),
								emoji_name: z.string().optional(),
								emoji_code: z.string().optional(),
								reaction_type: z
									.enum(['unicode_emoji', 'realm_emoji', 'zulip_extra_emoji'])
									.optional(),
								user_id: z.number().refine(Number.isInteger).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['custom_profile_fields']).optional(),
								fields: z.array(outputCustomProfileField).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['default_stream_groups']).optional(),
								default_stream_groups: z
									.array(outputDefaultChannelGroup)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['default_streams']).optional(),
								default_streams: z
									.array(z.number().refine(Number.isInteger))
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['delete_message']).optional(),
								message_ids: z
									.array(z.number().refine(Number.isInteger))
									.optional(),
								message_id: z.number().refine(Number.isInteger).optional(),
								message_type: z.enum(['private', 'stream']).optional(),
								stream_id: z.number().refine(Number.isInteger).optional(),
								topic: z.string().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['muted_topics']).optional(),
								muted_topics: z
									.array(
										z.array(
											z.union([
												z.string(),
												z.number().refine(Number.isInteger),
											]),
										),
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['user_topic']).optional(),
								stream_id: z.number().refine(Number.isInteger).optional(),
								topic_name: z.string().optional(),
								last_updated: z.number().refine(Number.isInteger).optional(),
								visibility_policy: z
									.number()
									.refine(Number.isInteger)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['muted_users']).optional(),
								muted_users: z
									.array(
										z
											.object({
												id: z.number().refine(Number.isInteger).optional(),
												timestamp: z
													.number()
													.refine(Number.isInteger)
													.optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['heartbeat']).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['onboarding_steps']).optional(),
								onboarding_steps: z.array(outputOnboardingStep).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z.object({
							id: outputEventIdSchema,
							type: z.enum(['update_message']),
							user_id: z.number().refine(Number.isInteger).nullable(),
							rendering_only: z.boolean(),
							message_id: z.number().refine(Number.isInteger),
							message_ids: z.array(z.number().refine(Number.isInteger)),
							flags: z.array(z.string()),
							edit_timestamp: z.number().refine(Number.isInteger),
							stream_name: z.string().optional(),
							stream_id: z.number().refine(Number.isInteger).optional(),
							new_stream_id: z.number().refine(Number.isInteger).optional(),
							propagate_mode: z
								.enum(['change_one', 'change_later', 'change_all'])
								.optional(),
							orig_subject: z.string().optional(),
							subject: z.string().optional(),
							topic_links: z
								.array(
									z
										.object({
											text: z.string().optional(),
											url: z.string().optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										),
								)
								.optional(),
							orig_content: z.string().optional(),
							orig_rendered_content: z.string().optional(),
							content: z.string().optional(),
							rendered_content: z.string().optional(),
							is_me_message: z.boolean().optional(),
						}),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['typing']).optional(),
								op: z.enum(['start']).optional(),
								message_type: z.enum(['direct', 'stream']).optional(),
								sender: z
									.object({
										user_id: z.number().refine(Number.isInteger).optional(),
										email: z.string().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
								recipients: z
									.array(
										z
											.object({
												user_id: z.number().refine(Number.isInteger).optional(),
												email: z.string().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
									)
									.optional(),
								stream_id: z.number().refine(Number.isInteger).optional(),
								topic: z.string().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['typing']).optional(),
								op: z.enum(['stop']).optional(),
								message_type: z.enum(['direct', 'stream']).optional(),
								sender: z
									.object({
										user_id: z.number().refine(Number.isInteger).optional(),
										email: z.string().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
								recipients: z
									.array(
										z
											.object({
												user_id: z.number().refine(Number.isInteger).optional(),
												email: z.string().optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
									)
									.optional(),
								stream_id: z.number().refine(Number.isInteger).optional(),
								topic: z.string().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['typing_edit_message']).optional(),
								op: z.enum(['start']).optional(),
								sender_id: z.number().refine(Number.isInteger).optional(),
								message_id: z.number().refine(Number.isInteger).optional(),
								recipient: z
									.object({
										type: z.enum(['direct', 'channel']).optional(),
										channel_id: z.number().refine(Number.isInteger).optional(),
										topic: z.string().optional(),
										user_ids: z
											.array(z.number().refine(Number.isInteger))
											.optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['typing_edit_message']).optional(),
								op: z.enum(['stop']).optional(),
								sender_id: z.number().refine(Number.isInteger).optional(),
								message_id: z.number().refine(Number.isInteger).optional(),
								recipient: z
									.object({
										type: z.enum(['direct', 'channel']).optional(),
										channel_id: z.number().refine(Number.isInteger).optional(),
										topic: z.string().optional(),
										user_ids: z
											.array(z.number().refine(Number.isInteger))
											.optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['url_embed_data']).optional(),
								content: z.string().optional(),
								rendered_content: z.string().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['update_message_flags']).optional(),
								op: z.enum(['add']).optional(),
								operation: z.enum(['add']).optional(),
								flag: z.string().optional(),
								messages: z
									.array(z.number().refine(Number.isInteger))
									.optional(),
								all: z.boolean().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['update_message_flags']).optional(),
								op: z.enum(['remove']).optional(),
								operation: z.enum(['remove']).optional(),
								flag: z.string().optional(),
								messages: z
									.array(z.number().refine(Number.isInteger))
									.optional(),
								all: z.boolean().optional(),
								message_details: z
									.record(
										z.string(),
										z.object({
											type: z.enum(['private', 'stream']),
											mentioned: z.boolean().optional(),
											user_ids: z
												.array(z.number().refine(Number.isInteger))
												.optional(),
											stream_id: z.number().refine(Number.isInteger).optional(),
											topic: z.string().optional(),
											unmuted_stream_msg: z.boolean().optional(),
										}),
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['user_group']).optional(),
								op: z.enum(['add']).optional(),
								group: outputUserGroup.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['user_group']).optional(),
								op: z.enum(['update']).optional(),
								group_id: z.number().refine(Number.isInteger).optional(),
								data: z
									.object({
										name: z.string().optional(),
										description: z.string().optional(),
										can_add_members_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_join_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_leave_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_manage_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_mention_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_remove_members_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										deactivated: z.boolean().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['user_group']).optional(),
								op: z.enum(['add_members']).optional(),
								group_id: z.number().refine(Number.isInteger).optional(),
								user_ids: z
									.array(z.number().refine(Number.isInteger))
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['user_group']).optional(),
								op: z.enum(['remove_members']).optional(),
								group_id: z.number().refine(Number.isInteger).optional(),
								user_ids: z
									.array(z.number().refine(Number.isInteger))
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['user_group']).optional(),
								op: z.enum(['add_subgroups']).optional(),
								group_id: z.number().refine(Number.isInteger).optional(),
								direct_subgroup_ids: z
									.array(z.number().refine(Number.isInteger))
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['user_group']).optional(),
								op: z.enum(['remove_subgroups']).optional(),
								group_id: z.number().refine(Number.isInteger).optional(),
								direct_subgroup_ids: z
									.array(z.number().refine(Number.isInteger))
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['user_group']).optional(),
								op: z.enum(['remove']).optional(),
								group_id: z.number().refine(Number.isInteger).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm_linkifiers']).optional(),
								realm_linkifiers: z
									.array(
										z
											.object({
												pattern: z.string().optional(),
												url_template: z.string().optional(),
												id: z.number().refine(Number.isInteger).optional(),
												example_input: z.string().nullable().optional(),
												reverse_template: z.string().nullable().optional(),
												alternative_url_templates: z
													.array(z.string())
													.optional(),
											})
											.refine(
												(value) => Object.keys(value).length > 0,
												'Missing result fields',
											),
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm_filters']).optional(),
								realm_filters: z
									.array(
										z.array(
											z.union([
												z.number().refine(Number.isInteger),
												z.string(),
											]),
										),
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm_playgrounds']).optional(),
								realm_playgrounds: z.array(outputRealmPlayground).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm_emoji']).optional(),
								op: z.enum(['add']).optional(),
								emoji: outputRealmEmoji.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z.object({
							id: outputEventIdSchema,
							type: z.enum(['realm_emoji']),
							op: z.enum(['update_one']),
							emoji_id: z.string(),
							data: z
								.object({ deactivated: z.boolean().optional() })
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						}),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm_emoji']).optional(),
								op: z.enum(['update']).optional(),
								realm_emoji: z.record(z.string(), outputRealmEmoji).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm_domains']).optional(),
								op: z.enum(['add']).optional(),
								realm_domain: z
									.object({ domain: z.string(), allow_subdomains: z.boolean() })
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm_domains']).optional(),
								op: z.enum(['change']).optional(),
								realm_domain: z
									.object({ domain: z.string(), allow_subdomains: z.boolean() })
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm_domains']).optional(),
								op: z.enum(['remove']).optional(),
								domain: z.string().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm_export']).optional(),
								exports: z.array(outputRealmExport).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm_export_consent']).optional(),
								user_id: z.number().refine(Number.isInteger).optional(),
								consented: z.boolean().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm_bot']).optional(),
								op: z.enum(['add']).optional(),
								bot: outputBot.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm_bot']).optional(),
								op: z.enum(['update']).optional(),
								bot: z
									.object({
										user_id: z.json().optional(),
										default_sending_stream: z.json().nullable().optional(),
										default_events_register_stream: z
											.json()
											.nullable()
											.optional(),
										default_all_public_streams: z.json().optional(),
										services: z.json().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm_bot']).optional(),
								op: z.enum(['remove']).optional(),
								bot: z
									.object({
										user_id: z.number().refine(Number.isInteger).optional(),
										full_name: z.string().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm_bot']).optional(),
								op: z.enum(['delete']).optional(),
								bot: z
									.object({
										user_id: z.number().refine(Number.isInteger).optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm']).optional(),
								op: z.enum(['update']).optional(),
								property: z.string().optional(),
								value: z
									.union([
										z.string(),
										z.boolean(),
										z.number().refine(Number.isInteger).nullable(),
									])
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm']).optional(),
								op: z.enum(['deactivated']).optional(),
								realm_id: z.number().refine(Number.isInteger).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['restart']).optional(),
								zulip_version: z.string().optional(),
								zulip_merge_base: z.string().optional(),
								zulip_feature_level: z
									.number()
									.refine(Number.isInteger)
									.optional(),
								server_generation: z
									.number()
									.refine(Number.isInteger)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['web_reload_client']).optional(),
								immediate: z.boolean().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm']).optional(),
								op: z.enum(['update_dict']).optional(),
								property: z.string().optional(),
								data: z
									.object({
										allow_message_editing: z.boolean().optional(),
										authentication_methods: z
											.record(z.string(), outputRealmAuthenticationMethod)
											.optional(),
										can_access_all_users_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_create_groups: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_create_bots_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_create_write_only_bots_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_create_public_channel_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_create_private_channel_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_create_web_public_channel_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_add_custom_emoji_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_add_subscribers_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_delete_any_message_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_delete_own_message_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_set_delete_message_policy_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_set_topics_policy_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_invite_users_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_mention_many_users_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_move_messages_between_channels_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_move_messages_between_topics_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_resolve_topics_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_manage_all_groups: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_manage_billing_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										can_summarize_topics_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										create_multiuse_invite_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										default_avatar_source: z.string().optional(),
										default_code_block_language: z.string().optional(),
										default_language: z.string().optional(),
										description: z.string().optional(),
										digest_emails_enabled: z.boolean().optional(),
										digest_weekday: z
											.number()
											.refine(Number.isInteger)
											.optional(),
										direct_message_initiator_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										direct_message_permission_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										disallow_disposable_email_addresses: z.boolean().optional(),
										email_changes_disabled: z.boolean().optional(),
										enable_read_receipts: z.boolean().optional(),
										emails_restricted_to_domains: z.boolean().optional(),
										enable_guest_user_dm_warning: z.boolean().optional(),
										enable_guest_user_indicator: z.boolean().optional(),
										enable_spectator_access: z.boolean().optional(),
										gif_rating_policy: z
											.number()
											.refine(Number.isInteger)
											.optional(),
										icon_source: z.string().optional(),
										icon_url: z.string().optional(),
										media_preview_size: z
											.number()
											.refine(Number.isInteger)
											.optional(),
										inline_image_preview: z.boolean().optional(),
										inline_url_embed_preview: z.boolean().optional(),
										invite_required: z.boolean().optional(),
										jitsi_server_url: z.string().nullable().optional(),
										logo_source: z.string().optional(),
										logo_url: z.string().optional(),
										topics_policy: z
											.enum(['allow_empty_topic', 'disable_empty_topic'])
											.optional(),
										mandatory_topics: z.boolean().optional(),
										max_file_upload_size_mib: z
											.number()
											.refine(Number.isInteger)
											.optional(),
										message_content_allowed_in_email_notifications: z
											.boolean()
											.optional(),
										message_content_delete_limit_seconds: z
											.number()
											.refine(Number.isInteger)
											.nullable()
											.optional(),
										message_content_edit_limit_seconds: z
											.number()
											.refine(Number.isInteger)
											.nullable()
											.optional(),
										message_edit_history_visibility_policy: z
											.string()
											.optional(),
										moderation_request_channel_id: z
											.number()
											.refine(Number.isInteger)
											.optional(),
										move_messages_within_stream_limit_seconds: z
											.number()
											.refine(Number.isInteger)
											.nullable()
											.optional(),
										move_messages_between_streams_limit_seconds: z
											.number()
											.refine(Number.isInteger)
											.nullable()
											.optional(),
										name: z.string().optional(),
										name_changes_disabled: z.boolean().optional(),
										night_logo_source: z.string().optional(),
										night_logo_url: z.string().optional(),
										new_stream_announcements_stream_id: z
											.number()
											.refine(Number.isInteger)
											.optional(),
										org_type: z.number().refine(Number.isInteger).optional(),
										plan_type: z.number().refine(Number.isInteger).optional(),
										presence_disabled: z.boolean().optional(),
										push_notifications_enabled: z.boolean().optional(),
										push_notifications_enabled_end_timestamp: z
											.number()
											.refine(Number.isInteger)
											.nullable()
											.optional(),
										rendered_description: z.string().optional(),
										require_e2ee_push_notifications: z.boolean().optional(),
										require_unique_names: z.boolean().optional(),
										send_channel_events_messages: z.boolean().optional(),
										send_welcome_emails: z.boolean().optional(),
										signup_announcements_stream_id: z
											.number()
											.refine(Number.isInteger)
											.optional(),
										upload_quota_mib: z
											.number()
											.refine(Number.isInteger)
											.nullable()
											.optional(),
										video_chat_provider: z
											.number()
											.refine(Number.isInteger)
											.optional(),
										waiting_period_threshold: z
											.number()
											.refine(Number.isInteger)
											.optional(),
										want_advertise_in_communities_directory: z
											.boolean()
											.optional(),
										welcome_message_custom_text: z.string().optional(),
										workplace_users_group: z
											.union([
												z.number().refine(Number.isInteger),
												z
													.object({
														direct_members: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
														direct_subgroups: z
															.array(z.number().refine(Number.isInteger))
															.optional(),
													})
													.refine(
														(value) => Object.keys(value).length > 0,
														'Missing result fields',
													),
											])
											.optional(),
										zulip_update_announcements_stream_id: z
											.number()
											.refine(Number.isInteger)
											.optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['realm_user_settings_defaults']).optional(),
								op: z.enum(['update']).optional(),
								property: z.string().optional(),
								value: z
									.union([
										z.boolean(),
										z.number().refine(Number.isInteger),
										z.string(),
									])
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['drafts']).optional(),
								op: z.enum(['add']).optional(),
								drafts: z.array(outputDraft).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['drafts']).optional(),
								op: z.enum(['update']).optional(),
								draft: outputDraft.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['drafts']).optional(),
								op: z.enum(['remove']).optional(),
								draft_id: z.number().refine(Number.isInteger).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['navigation_view']).optional(),
								op: z.enum(['add']).optional(),
								navigation_view: outputNavigationView.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['navigation_view']).optional(),
								op: z.enum(['update']).optional(),
								fragment: z.string().optional(),
								data: z
									.object({
										name: z.string().nullable().optional(),
										is_pinned: z.boolean().nullable().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['navigation_view']).optional(),
								op: z.enum(['remove']).optional(),
								fragment: z.string().optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['saved_snippets']).optional(),
								op: z.enum(['add']).optional(),
								saved_snippet: outputSavedSnippet.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['saved_snippets']).optional(),
								op: z.enum(['update']).optional(),
								saved_snippet: outputSavedSnippet.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['saved_snippets']).optional(),
								op: z.enum(['remove']).optional(),
								saved_snippet_id: z
									.number()
									.refine(Number.isInteger)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['reminders']).optional(),
								op: z.enum(['add']).optional(),
								reminders: z.array(outputReminder).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['reminders']).optional(),
								op: z.enum(['remove']).optional(),
								reminder_id: z.number().refine(Number.isInteger).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['scheduled_messages']).optional(),
								op: z.enum(['add']).optional(),
								scheduled_messages: z.array(outputScheduledMessage).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['scheduled_messages']).optional(),
								op: z.enum(['update']).optional(),
								scheduled_message: outputScheduledMessage.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['scheduled_messages']).optional(),
								op: z.enum(['remove']).optional(),
								scheduled_message_id: z
									.number()
									.refine(Number.isInteger)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['channel_folder']).optional(),
								op: z.enum(['add']).optional(),
								channel_folder: outputChannelFolder.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['channel_folder']).optional(),
								op: z.enum(['update']).optional(),
								channel_folder_id: z.number().optional(),
								data: z
									.object({
										name: z.string().optional(),
										description: z.string().optional(),
										rendered_description: z.string().optional(),
										is_archived: z.boolean().optional(),
									})
									.refine(
										(value) => Object.keys(value).length > 0,
										'Missing result fields',
									)
									.optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
						z
							.object({
								id: outputEventIdSchema.optional(),
								type: z.enum(['channel_folder']).optional(),
								op: z.enum(['reorder']).optional(),
								order: z.array(z.number().refine(Number.isInteger)).optional(),
							})
							.refine(
								(value) => Object.keys(value).length > 0,
								'Missing result fields',
							),
					]),
				)
				.optional(),
			queue_id: z.string().optional(),
		}),
		'Get events from an event queue',
		'read',
	),
	'realTimeEvents.registerQueue': operation(
		'realTimeEvents.registerQueue',
		'POST',
		'/api/v1/register',
		z.strictObject({
			body: z.strictObject({
				apply_markdown: z.boolean().optional(),
				client_gravatar: z.boolean().optional(),
				include_subscribers: z.enum(['true', 'false', 'partial']).optional(),
				slim_presence: z.boolean().optional(),
				presence_history_limit_days: z.int().optional(),
				event_types: inputEventtypes.optional(),
				all_public_streams: inputAllPublicChannels.optional(),
				client_capabilities: z.record(z.string(), z.json()).optional(),
				fetch_event_types: z.array(z.string()).optional(),
				narrow: inputNarrow.optional(),
				idle_queue_timeout: z
					.union([z.int().min(1), z.enum(['mobile'])])
					.optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			queue_id: z.string().nullable().optional(),
			idle_queue_timeout_secs: z.number().refine(Number.isInteger).optional(),
			last_event_id: z.number().refine(Number.isInteger).optional(),
			zulip_feature_level: z.number().refine(Number.isInteger).optional(),
			zulip_version: z.string().optional(),
			zulip_merge_base: z.string().optional(),
			alert_words: z.array(z.string()).optional(),
			custom_profile_fields: z.array(outputCustomProfileField).optional(),
			custom_profile_field_types: z
				.record(
					z.string(),
					z
						.object({
							id: z.number().refine(Number.isInteger).optional(),
							name: z.string().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
			realm_date_created: z.number().refine(Number.isInteger).optional(),
			demo_organization_scheduled_deletion_date: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			drafts: z.array(outputDraft).optional(),
			onboarding_steps: z.array(outputOnboardingStep).optional(),
			navigation_tour_video_url: z.string().nullable().optional(),
			max_message_id: z.number().refine(Number.isInteger).optional(),
			max_reminder_note_length: z.number().refine(Number.isInteger).optional(),
			max_stream_name_length: z.number().refine(Number.isInteger).optional(),
			max_stream_description_length: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			max_channel_folder_name_length: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			max_channel_folder_description_length: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			max_topic_length: z.number().refine(Number.isInteger).optional(),
			max_message_length: z.number().refine(Number.isInteger).optional(),
			server_min_deactivated_realm_deletion_days: z
				.number()
				.refine(Number.isInteger)
				.nullable()
				.optional(),
			server_max_deactivated_realm_deletion_days: z
				.number()
				.refine(Number.isInteger)
				.nullable()
				.optional(),
			server_presence_ping_interval_seconds: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			server_presence_offline_threshold_seconds: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			server_typing_started_expiry_period_milliseconds: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			server_typing_stopped_wait_period_milliseconds: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			server_typing_started_wait_period_milliseconds: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			scheduled_messages: z.array(outputScheduledMessage).optional(),
			reminders: z.array(outputReminder).optional(),
			muted_topics: z
				.array(
					z.array(z.union([z.string(), z.number().refine(Number.isInteger)])),
				)
				.optional(),
			muted_users: z
				.array(
					z
						.object({
							id: z.number().refine(Number.isInteger).optional(),
							timestamp: z.number().refine(Number.isInteger).optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
			presences: z
				.record(
					z.string(),
					z.union([
						outputModernPresenceFormat,
						z.record(z.string(), outputLegacyPresenceFormat),
					]),
				)
				.optional(),
			presence_last_update_id: z.number().refine(Number.isInteger).optional(),
			server_timestamp: z.number().optional(),
			realm_domains: z.array(outputRealmDomain).optional(),
			realm_emoji: z.record(z.string(), outputRealmEmoji).optional(),
			realm_linkifiers: z
				.array(
					z
						.object({
							pattern: z.string().optional(),
							url_template: z.string().optional(),
							id: z.number().refine(Number.isInteger).optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
			realm_filters: z
				.array(
					z.array(z.union([z.number().refine(Number.isInteger), z.string()])),
				)
				.optional(),
			realm_playgrounds: z.array(outputRealmPlayground).optional(),
			realm_user_groups: z.array(outputUserGroup).optional(),
			realm_bots: z.array(outputBot).optional(),
			realm_embedded_bots: z
				.array(
					z
						.object({
							name: z.string().optional(),
							config: outputBotConfiguration.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
			realm_incoming_webhook_bots: z
				.array(
					z
						.object({
							name: z.string().optional(),
							display_name: z.string().optional(),
							all_event_types: z.array(z.string()).nullable().optional(),
							config_options: outputWebhookConfigOption.optional(),
							url_options: outputWebhookUrlOption.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
			recent_private_conversations: z
				.array(
					z
						.object({
							max_message_id: z.number().refine(Number.isInteger).optional(),
							user_ids: z.array(z.number().refine(Number.isInteger)).optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
			navigation_views: z.array(outputNavigationView).optional(),
			saved_snippets: z.array(outputSavedSnippet).optional(),
			subscriptions: z.array(outputSubscription).optional(),
			unsubscribed: z.array(outputSubscription).optional(),
			never_subscribed: z
				.array(
					z
						.object({
							stream_id: z.json().optional(),
							name: z.json().optional(),
							is_archived: z.json().optional(),
							description: z.json().optional(),
							date_created: z.json().optional(),
							creator_id: z.json().nullable().optional(),
							invite_only: z.json().optional(),
							rendered_description: z.json().optional(),
							is_web_public: z.json().optional(),
							stream_post_policy: z.json().optional(),
							message_retention_days: z.json().nullable().optional(),
							default_push_notifications: z.json().optional(),
							history_public_to_subscribers: z.json().optional(),
							topics_policy: z.json().optional(),
							first_message_id: z.json().nullable().optional(),
							folder_id: z.json().nullable().optional(),
							default_code_block_language: z.json().optional(),
							is_recently_active: z.json().optional(),
							is_announcement_only: z.json().optional(),
							can_add_subscribers_group: z.json().optional(),
							can_remove_subscribers_group: z.json().optional(),
							can_administer_channel_group: z.json().optional(),
							can_delete_any_message_group: z.json().optional(),
							can_delete_own_message_group: z.json().optional(),
							can_move_messages_out_of_channel_group: z.json().optional(),
							can_move_messages_within_channel_group: z.json().optional(),
							can_send_message_group: z.json().optional(),
							can_subscribe_group: z.json().optional(),
							can_resolve_topics_group: z.json().optional(),
							can_create_topic_group: z.json().optional(),
							subscriber_count: z.json().optional(),
							stream_weekly_traffic: z
								.number()
								.refine(Number.isInteger)
								.nullable()
								.optional(),
							subscribers: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							partial_subscribers: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
			channel_folders: z.array(outputChannelFolder).optional(),
			unread_msgs: z
				.object({
					count: z.number().refine(Number.isInteger).optional(),
					pms: z
						.array(
							z
								.object({
									other_user_id: z.number().refine(Number.isInteger).optional(),
									sender_id: z.number().refine(Number.isInteger).optional(),
									unread_message_ids: z
										.array(z.number().refine(Number.isInteger))
										.optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.optional(),
					streams: z
						.array(
							z
								.object({
									topic: z.string().optional(),
									stream_id: z.number().refine(Number.isInteger).optional(),
									unread_message_ids: z
										.array(z.number().refine(Number.isInteger))
										.optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.optional(),
					huddles: z
						.array(
							z
								.object({
									user_ids_string: z.string().optional(),
									unread_message_ids: z
										.array(z.number().refine(Number.isInteger))
										.optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.optional(),
					mentions: z.array(z.number().refine(Number.isInteger)).optional(),
					old_unreads_missing: z.boolean().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.optional(),
			starred_messages: z.array(z.number().refine(Number.isInteger)).optional(),
			streams: z.array(outputBasicChannel).optional(),
			realm_default_streams: z
				.array(z.number().refine(Number.isInteger))
				.optional(),
			realm_default_stream_groups: z
				.array(outputDefaultChannelGroup)
				.optional(),
			stop_words: z.array(z.string()).optional(),
			user_status: z
				.record(
					z.string(),
					z
						.object({
							away: z.boolean().optional(),
							status_text: z.string().optional(),
							emoji_name: z.string().optional(),
							emoji_code: z.string().optional(),
							reaction_type: z
								.enum(['unicode_emoji', 'realm_emoji', 'zulip_extra_emoji'])
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
			user_settings: z
				.object({
					twenty_four_hour_time: z.boolean().nullable().optional(),
					web_mark_read_on_scroll_policy: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					web_channel_default_view: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					starred_message_counts: z.boolean().optional(),
					receives_typing_notifications: z.boolean().optional(),
					web_suggest_update_timezone: z.boolean().optional(),
					fluid_layout_width: z.boolean().optional(),
					high_contrast_mode: z.boolean().optional(),
					web_font_size_px: z.number().refine(Number.isInteger).optional(),
					web_line_height_percent: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					color_scheme: z.number().refine(Number.isInteger).optional(),
					translate_emoticons: z.boolean().optional(),
					display_emoji_reaction_users: z.boolean().optional(),
					default_language: z.string().optional(),
					web_home_view: z.string().optional(),
					web_escape_navigates_to_home_view: z.boolean().optional(),
					left_side_userlist: z.boolean().optional(),
					emojiset: z.string().optional(),
					demote_inactive_streams: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					user_list_style: z.number().refine(Number.isInteger).optional(),
					web_animate_image_previews: z.string().optional(),
					web_stream_unreads_count_display_policy: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					hide_ai_features: z.boolean().optional(),
					web_inbox_show_channel_folders: z.boolean().optional(),
					web_left_sidebar_topics_order: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					web_left_sidebar_show_channel_folders: z.boolean().optional(),
					web_left_sidebar_unreads_count_summary: z.boolean().optional(),
					timezone: z.string().optional(),
					enter_sends: z.boolean().optional(),
					enable_drafts_synchronization: z.boolean().optional(),
					enable_stream_desktop_notifications: z.boolean().optional(),
					enable_stream_email_notifications: z.boolean().optional(),
					enable_stream_push_notifications: z.boolean().optional(),
					enable_stream_audible_notifications: z.boolean().optional(),
					notification_sound: z.string().optional(),
					enable_desktop_notifications: z.boolean().optional(),
					enable_sounds: z.boolean().optional(),
					enable_followed_topic_desktop_notifications: z.boolean().optional(),
					enable_followed_topic_email_notifications: z.boolean().optional(),
					enable_followed_topic_push_notifications: z.boolean().optional(),
					enable_followed_topic_audible_notifications: z.boolean().optional(),
					email_notifications_batching_period_seconds: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					enable_offline_email_notifications: z.boolean().optional(),
					enable_offline_push_notifications: z.boolean().optional(),
					enable_online_push_notifications: z.boolean().optional(),
					enable_digest_emails: z.boolean().optional(),
					enable_marketing_emails: z.boolean().optional(),
					enable_login_emails: z.boolean().optional(),
					message_content_in_email_notifications: z.boolean().optional(),
					pm_content_in_desktop_notifications: z.boolean().optional(),
					wildcard_mentions_notify: z.boolean().optional(),
					enable_followed_topic_wildcard_mentions_notify: z
						.boolean()
						.optional(),
					desktop_icon_count_display: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					realm_name_in_email_notifications_policy: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					automatically_follow_topics_policy: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					automatically_unmute_topics_in_muted_streams_policy: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					automatically_follow_topics_where_mentioned: z.boolean().optional(),
					resolved_topic_notice_auto_read_policy: z.string().optional(),
					presence_enabled: z.boolean().optional(),
					available_notification_sounds: z.array(z.string()).optional(),
					emojiset_choices: z
						.array(
							z
								.object({
									key: z.string().optional(),
									text: z.string().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.optional(),
					send_private_typing_notifications: z.boolean().optional(),
					send_stream_typing_notifications: z.boolean().optional(),
					send_read_receipts: z.boolean().optional(),
					allow_private_data_export: z.boolean().optional(),
					email_address_visibility: outputEmailAddressVisibility.optional(),
					web_navigate_to_sent_message: z.boolean().optional(),
					web_right_click_opens_message_actions_menu: z.boolean().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.optional(),
			user_topics: z
				.array(
					z
						.object({
							stream_id: z.number().refine(Number.isInteger).optional(),
							topic_name: z.string().optional(),
							last_updated: z.number().refine(Number.isInteger).optional(),
							visibility_policy: z.number().refine(Number.isInteger).optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
			has_zoom_token: z.boolean().optional(),
			has_webex_token: z.boolean().optional(),
			has_google_meet_token: z.boolean().optional(),
			devices: z
				.record(
					z.string(),
					z
						.object({
							push_key_id: z
								.number()
								.refine(Number.isInteger)
								.nullable()
								.optional(),
							push_token_id: z.string().nullable().optional(),
							pending_push_token_id: z.string().nullable().optional(),
							push_token_last_updated_timestamp: z
								.number()
								.refine(Number.isInteger)
								.nullable()
								.optional(),
							push_registration_error_code: z.string().nullable().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
			receives_typing_notifications: z.boolean().optional(),
			realm_message_edit_history_visibility_policy: z.string().optional(),
			realm_allow_edit_history: z.boolean().optional(),
			realm_can_add_custom_emoji_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_add_subscribers_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_delete_any_message_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_delete_own_message_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_set_delete_message_policy_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_set_topics_policy_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_invite_users_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_mention_many_users_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_move_messages_between_channels_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_move_messages_between_topics_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_create_groups: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_create_bots_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_create_write_only_bots_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_manage_all_groups: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_manage_billing_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_create_public_channel_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_create_private_channel_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_create_web_public_channel_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_resolve_topics_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_create_public_stream_policy: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			realm_create_private_stream_policy: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			realm_create_web_public_stream_policy: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			realm_wildcard_mention_policy: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			realm_default_language: z.string().optional(),
			realm_welcome_message_custom_text: z.string().optional(),
			realm_description: z.string().optional(),
			realm_digest_emails_enabled: z.boolean().optional(),
			realm_disallow_disposable_email_addresses: z.boolean().optional(),
			realm_email_changes_disabled: z.boolean().optional(),
			realm_invite_required: z.boolean().optional(),
			realm_create_multiuse_invite_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_media_preview_size: z.number().refine(Number.isInteger).optional(),
			realm_inline_image_preview: z.boolean().optional(),
			realm_inline_url_embed_preview: z.boolean().optional(),
			realm_topics_policy: z
				.enum(['allow_empty_topic', 'disable_empty_topic'])
				.optional(),
			realm_mandatory_topics: z.boolean().optional(),
			realm_message_retention_days: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			realm_name: z.string().optional(),
			realm_require_e2ee_push_notifications: z.boolean().optional(),
			realm_require_unique_names: z.boolean().optional(),
			realm_name_changes_disabled: z.boolean().optional(),
			realm_avatar_changes_disabled: z.boolean().optional(),
			realm_emails_restricted_to_domains: z.boolean().optional(),
			realm_send_channel_events_messages: z.boolean().optional(),
			realm_send_welcome_emails: z.boolean().optional(),
			realm_message_content_allowed_in_email_notifications: z
				.boolean()
				.optional(),
			realm_enable_spectator_access: z.boolean().optional(),
			realm_want_advertise_in_communities_directory: z.boolean().optional(),
			realm_video_chat_provider: z.number().refine(Number.isInteger).optional(),
			realm_jitsi_server_url: z.string().nullable().optional(),
			realm_gif_rating_policy: z.number().refine(Number.isInteger).optional(),
			realm_waiting_period_threshold: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			realm_digest_weekday: z.number().refine(Number.isInteger).optional(),
			realm_direct_message_initiator_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_direct_message_permission_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_default_code_block_language: z.string().optional(),
			realm_message_content_delete_limit_seconds: z
				.number()
				.refine(Number.isInteger)
				.nullable()
				.optional(),
			realm_authentication_methods: z
				.record(z.string(), outputRealmAuthenticationMethod)
				.optional(),
			realm_allow_message_editing: z.boolean().optional(),
			realm_message_content_edit_limit_seconds: z
				.number()
				.refine(Number.isInteger)
				.nullable()
				.optional(),
			realm_move_messages_within_stream_limit_seconds: z
				.number()
				.refine(Number.isInteger)
				.nullable()
				.optional(),
			realm_move_messages_between_streams_limit_seconds: z
				.number()
				.refine(Number.isInteger)
				.nullable()
				.optional(),
			realm_enable_read_receipts: z.boolean().optional(),
			realm_icon_url: z.string().optional(),
			realm_icon_source: z.string().optional(),
			realm_workplace_users_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			max_icon_file_size_mib: z.number().refine(Number.isInteger).optional(),
			realm_logo_url: z.string().optional(),
			realm_logo_source: z.string().optional(),
			realm_night_logo_url: z.string().optional(),
			realm_night_logo_source: z.string().optional(),
			max_logo_file_size_mib: z.number().refine(Number.isInteger).optional(),
			realm_bot_domain: z.string().optional(),
			realm_uri: z.string().optional(),
			realm_url: z.string().optional(),
			realm_uuid: z.string().optional(),
			realm_available_video_chat_providers: z
				.record(
					z.string(),
					z
						.object({
							name: z.string().optional(),
							id: z.number().refine(Number.isInteger).optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
			realm_presence_disabled: z.boolean().optional(),
			settings_send_digest_emails: z.boolean().optional(),
			realm_email_auth_enabled: z.boolean().optional(),
			realm_password_auth_enabled: z.boolean().optional(),
			realm_push_notifications_enabled: z.boolean().optional(),
			realm_push_notifications_enabled_end_timestamp: z
				.number()
				.refine(Number.isInteger)
				.nullable()
				.optional(),
			realm_upload_quota_mib: z
				.number()
				.refine(Number.isInteger)
				.nullable()
				.optional(),
			realm_org_type: z.number().refine(Number.isInteger).optional(),
			realm_owner_full_content_access: z.boolean().optional(),
			realm_plan_type: z.number().refine(Number.isInteger).optional(),
			realm_enable_guest_user_dm_warning: z.boolean().optional(),
			realm_enable_guest_user_indicator: z.boolean().optional(),
			realm_can_access_all_users_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			realm_can_summarize_topics_group: z
				.union([
					z.number().refine(Number.isInteger),
					z
						.object({
							direct_members: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							direct_subgroups: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				])
				.optional(),
			zulip_plan_is_not_limited: z.boolean().optional(),
			upgrade_text_for_wide_organization_logo: z.string().optional(),
			realm_default_external_accounts: z
				.record(
					z.string(),
					z
						.object({
							name: z.string().optional(),
							text: z.string().optional(),
							hint: z.string().optional(),
							url_pattern: z.string().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
			realm_default_avatar_source: z.string().optional(),
			jitsi_server_url: z.string().optional(),
			development_environment: z.boolean().optional(),
			server_generation: z.number().refine(Number.isInteger).optional(),
			password_min_length: z.number().refine(Number.isInteger).optional(),
			password_max_length: z.number().refine(Number.isInteger).optional(),
			password_min_guesses: z.number().refine(Number.isInteger).optional(),
			gif_rating_policy_options: z
				.record(
					z.string(),
					z
						.object({
							name: z.string().optional(),
							id: z.number().refine(Number.isInteger).optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
			max_file_upload_size_mib: z.number().refine(Number.isInteger).optional(),
			max_avatar_file_size_mib: z.number().refine(Number.isInteger).optional(),
			server_inline_image_preview: z.boolean().optional(),
			server_inline_url_embed_preview: z.boolean().optional(),
			server_thumbnail_formats: z
				.array(
					z
						.object({
							name: z.string().optional(),
							max_width: z.number().refine(Number.isInteger).optional(),
							max_height: z.number().refine(Number.isInteger).optional(),
							format: z.string().optional(),
							animated: z.boolean().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
			server_avatar_changes_disabled: z.boolean().optional(),
			server_name_changes_disabled: z.boolean().optional(),
			server_needs_upgrade: z.boolean().optional(),
			server_web_public_streams_enabled: z.boolean().optional(),
			server_emoji_data_url: z.string().optional(),
			server_google_meet_app_internal: z.boolean().optional(),
			server_jitsi_server_url: z.string().nullable().optional(),
			server_can_summarize_topics: z.boolean().optional(),
			event_queue_longpoll_timeout_seconds: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			realm_billing: z
				.object({ has_pending_sponsorship_request: z.boolean().optional() })
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.optional(),
			realm_moderation_request_channel_id: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			realm_new_stream_announcements_stream_id: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			realm_signup_announcements_stream_id: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			realm_zulip_update_announcements_stream_id: z
				.number()
				.refine(Number.isInteger)
				.optional(),
			realm_empty_topic_display_name: z.string().optional(),
			realm_user_settings_defaults: z
				.object({
					twenty_four_hour_time: z.boolean().nullable().optional(),
					web_mark_read_on_scroll_policy: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					web_channel_default_view: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					starred_message_counts: z.boolean().optional(),
					receives_typing_notifications: z.boolean().optional(),
					web_suggest_update_timezone: z.boolean().optional(),
					fluid_layout_width: z.boolean().optional(),
					high_contrast_mode: z.boolean().optional(),
					web_font_size_px: z.number().refine(Number.isInteger).optional(),
					web_line_height_percent: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					color_scheme: z.number().refine(Number.isInteger).optional(),
					translate_emoticons: z.boolean().optional(),
					display_emoji_reaction_users: z.boolean().optional(),
					default_language: z.string().optional(),
					web_home_view: z.string().optional(),
					web_escape_navigates_to_home_view: z.boolean().optional(),
					left_side_userlist: z.boolean().optional(),
					emojiset: z.string().optional(),
					demote_inactive_streams: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					user_list_style: z.number().refine(Number.isInteger).optional(),
					web_animate_image_previews: z.string().optional(),
					web_stream_unreads_count_display_policy: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					hide_ai_features: z.boolean().optional(),
					web_inbox_show_channel_folders: z.boolean().optional(),
					web_left_sidebar_topics_order: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					web_left_sidebar_show_channel_folders: z.boolean().optional(),
					web_left_sidebar_unreads_count_summary: z.boolean().optional(),
					enable_stream_desktop_notifications: z.boolean().optional(),
					enable_stream_email_notifications: z.boolean().optional(),
					enable_stream_push_notifications: z.boolean().optional(),
					enable_stream_audible_notifications: z.boolean().optional(),
					notification_sound: z.string().optional(),
					enable_desktop_notifications: z.boolean().optional(),
					enable_sounds: z.boolean().optional(),
					enable_offline_email_notifications: z.boolean().optional(),
					enable_offline_push_notifications: z.boolean().optional(),
					enable_online_push_notifications: z.boolean().optional(),
					enable_followed_topic_desktop_notifications: z.boolean().optional(),
					enable_followed_topic_email_notifications: z.boolean().optional(),
					enable_followed_topic_push_notifications: z.boolean().optional(),
					enable_followed_topic_audible_notifications: z.boolean().optional(),
					enable_digest_emails: z.boolean().optional(),
					enable_marketing_emails: z.boolean().optional(),
					enable_login_emails: z.boolean().optional(),
					message_content_in_email_notifications: z.boolean().optional(),
					pm_content_in_desktop_notifications: z.boolean().optional(),
					wildcard_mentions_notify: z.boolean().optional(),
					enable_followed_topic_wildcard_mentions_notify: z
						.boolean()
						.optional(),
					desktop_icon_count_display: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					realm_name_in_email_notifications_policy: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					automatically_follow_topics_policy: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					automatically_unmute_topics_in_muted_streams_policy: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					automatically_follow_topics_where_mentioned: z.boolean().optional(),
					resolved_topic_notice_auto_read_policy: z.string().optional(),
					presence_enabled: z.boolean().optional(),
					enter_sends: z.boolean().optional(),
					enable_drafts_synchronization: z.boolean().optional(),
					email_notifications_batching_period_seconds: z
						.number()
						.refine(Number.isInteger)
						.optional(),
					available_notification_sounds: z.array(z.string()).optional(),
					emojiset_choices: z
						.array(
							z
								.object({
									key: z.string().optional(),
									text: z.string().optional(),
								})
								.refine(
									(value) => Object.keys(value).length > 0,
									'Missing result fields',
								),
						)
						.optional(),
					send_private_typing_notifications: z.boolean().optional(),
					send_stream_typing_notifications: z.boolean().optional(),
					send_read_receipts: z.boolean().optional(),
					allow_private_data_export: z.boolean().optional(),
					email_address_visibility: outputEmailAddressVisibility.optional(),
					web_navigate_to_sent_message: z.boolean().optional(),
					web_right_click_opens_message_actions_menu: z.boolean().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.optional(),
			realm_users: z.array(outputUser).optional(),
			realm_non_active_users: z.array(outputUser).optional(),
			avatar_source: z.string().optional(),
			avatar_url_medium: z.string().optional(),
			avatar_url: z.string().optional(),
			can_create_streams: z.boolean().optional(),
			can_create_public_streams: z.boolean().optional(),
			can_create_private_streams: z.boolean().optional(),
			can_create_web_public_streams: z.boolean().optional(),
			can_subscribe_other_users: z.boolean().optional(),
			can_invite_others_to_realm: z.boolean().optional(),
			is_admin: z.boolean().optional(),
			is_owner: z.boolean().optional(),
			is_moderator: z.boolean().optional(),
			is_guest: z.boolean().optional(),
			user_id: z.number().refine(Number.isInteger).optional(),
			email: z.string().optional(),
			delivery_email: z.string().optional(),
			full_name: z.string().optional(),
			cross_realm_bots: z
				.array(
					z
						.object({
							user_id: z.json().optional(),
							delivery_email: z.json().optional(),
							email: z.json().optional(),
							full_name: z.json().optional(),
							date_joined: z.json().optional(),
							is_active: z.json().optional(),
							is_owner: z.json().optional(),
							is_admin: z.json().optional(),
							is_guest: z.json().optional(),
							is_bot: z.json().optional(),
							bot_type: z.json().nullable().optional(),
							bot_owner_id: z.json().nullable().optional(),
							role: z.json().optional(),
							timezone: z.json().optional(),
							avatar_url: z.json().nullable().optional(),
							avatar_version: z.json().optional(),
							is_imported_stub: z.json().optional(),
							is_deleted: z.boolean().optional(),
							is_system_bot: z.boolean().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
			server_report_message_types: z
				.array(
					z
						.object({ key: z.string().optional(), name: z.string().optional() })
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
			server_supported_permission_settings: z
				.object({
					realm: z.record(z.string(), outputGroupPermissionSetting).optional(),
					stream: z.record(z.string(), outputGroupPermissionSetting).optional(),
					group: z.record(z.string(), outputGroupPermissionSetting).optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.optional(),
			max_bulk_subscription_messages: z.number().optional(),
		}),
		'Register an event queue',
		'write',
	),
	'reminders.createMessageReminder': operation(
		'reminders.createMessageReminder',
		'POST',
		'/api/v1/reminders',
		z.strictObject({
			body: z.strictObject({
				message_id: z.int().optional(),
				scheduled_delivery_timestamp: z.int().optional(),
				note: z.string().optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			reminder_id: z.number().refine(Number.isInteger).optional(),
		}),
		'Create a message reminder',
		'destructive',
	),
	'reminders.deleteReminder': operation(
		'reminders.deleteReminder',
		'DELETE',
		'/api/v1/reminders/{reminder_id}',
		z.strictObject({
			reminder_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Delete a reminder',
		'destructive',
	),
	'reminders.getReminders': operation(
		'reminders.getReminders',
		'GET',
		'/api/v1/reminders',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			reminders: z.array(outputReminder).optional(),
		}),
		'Get reminders',
		'read',
	),
	'scheduledMessages.createScheduledMessage': operation(
		'scheduledMessages.createScheduledMessage',
		'POST',
		'/api/v1/scheduled_messages',
		z.strictObject({
			body: z.strictObject({
				type: z.enum(['direct', 'channel', 'stream', 'private']),
				to: z.union([z.int(), z.array(z.int()).min(1)]),
				content: inputRequiredContent,
				topic: z.string().optional(),
				scheduled_delivery_timestamp: z.int(),
				read_by_sender: z.boolean().optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			scheduled_message_id: z.number().refine(Number.isInteger).optional(),
		}),
		'Create a scheduled message',
		'destructive',
	),
	'scheduledMessages.deleteScheduledMessage': operation(
		'scheduledMessages.deleteScheduledMessage',
		'DELETE',
		'/api/v1/scheduled_messages/{scheduled_message_id}',
		z.strictObject({
			scheduled_message_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Delete a scheduled message',
		'destructive',
	),
	'scheduledMessages.getScheduledMessages': operation(
		'scheduledMessages.getScheduledMessages',
		'GET',
		'/api/v1/scheduled_messages',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			scheduled_messages: z.array(outputScheduledMessage).optional(),
		}),
		'Get scheduled messages',
		'read',
	),
	'scheduledMessages.updateScheduledMessage': operation(
		'scheduledMessages.updateScheduledMessage',
		'PATCH',
		'/api/v1/scheduled_messages/{scheduled_message_id}',
		z.strictObject({
			scheduled_message_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				type: z.enum(['direct', 'channel', 'stream', 'private']).optional(),
				to: z.union([z.int(), z.array(z.int()).min(1)]).optional(),
				content: z.string().optional(),
				topic: z.string().optional(),
				scheduled_delivery_timestamp: z.int().optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
		}),
		'Edit a scheduled message',
		'destructive',
	),
	'serverAndOrganizations.addCodePlayground': operation(
		'serverAndOrganizations.addCodePlayground',
		'POST',
		'/api/v1/realm/playgrounds',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				pygments_language: z.string(),
				url_template: z.string(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			id: z.number().refine(Number.isInteger).optional(),
		}),
		'Add a code playground',
		'write',
	),
	'serverAndOrganizations.addLinkifier': operation(
		'serverAndOrganizations.addLinkifier',
		'POST',
		'/api/v1/realm/filters',
		z.strictObject({
			body: z.strictObject({
				pattern: inputLinkifierPattern,
				url_template: inputLinkifierURLTemplate,
				example_input: z.string().nullable().optional(),
				reverse_template: z.string().nullable().optional(),
				alternative_url_templates: z.array(z.string()).optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			id: z.number().refine(Number.isInteger).optional(),
		}),
		'Add a linkifier',
		'write',
	),
	'serverAndOrganizations.addRealmDomain': operation(
		'serverAndOrganizations.addRealmDomain',
		'POST',
		'/api/v1/realm/domains',
		z.strictObject({
			body: z.strictObject({
				domain: z.string(),
				allow_subdomains: z.boolean(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			new_domain: z
				.array(z.union([z.number().refine(Number.isInteger), z.string()]))
				.optional(),
		}),
		'Add an allowed domain',
		'destructive',
	),
	'serverAndOrganizations.createCustomProfileField': operation(
		'serverAndOrganizations.createCustomProfileField',
		'POST',
		'/api/v1/realm/profile_fields',
		z.strictObject({
			body: z.strictObject({
				name: z.string().optional(),
				field_type: z.int(),
				hint: inputCustomProfileFieldHintSchema.optional(),
				field_data: inputCustomProfileFieldDataSchema.optional(),
				display_in_profile_summary:
					inputCustomProfileFieldDisplayInProfileSummarySchema.optional(),
				required: inputCustomProfileFieldRequiredSchema.optional(),
				editable_by_user:
					inputCustomProfileFieldEditableByUserSchema.optional(),
				use_for_user_matching:
					inputCustomProfileFieldUseForUserMatchingSchema.optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			id: z.number().refine(Number.isInteger).optional(),
		}),
		'Create a custom profile field',
		'write',
	),
	'serverAndOrganizations.deactivateCustomEmoji': operation(
		'serverAndOrganizations.deactivateCustomEmoji',
		'DELETE',
		'/api/v1/realm/emoji/{emoji_name}',
		z.strictObject({
			emoji_name: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Deactivate custom emoji',
		'destructive',
	),
	'serverAndOrganizations.deleteCustomProfileField': operation(
		'serverAndOrganizations.deleteCustomProfileField',
		'DELETE',
		'/api/v1/realm/profile_fields/{field_id}',
		z.strictObject({
			field_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Delete a custom profile field',
		'destructive',
	),
	'serverAndOrganizations.deleteRealmDomain': operation(
		'serverAndOrganizations.deleteRealmDomain',
		'DELETE',
		'/api/v1/realm/domains/{domain}',
		z.strictObject({
			domain: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Remove an allowed domain',
		'destructive',
	),
	'serverAndOrganizations.deleteRealmExport': operation(
		'serverAndOrganizations.deleteRealmExport',
		'DELETE',
		'/api/v1/export/realm/{export_id}',
		z.strictObject({
			export_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Delete a data export',
		'destructive',
	),
	'serverAndOrganizations.getCustomEmoji': operation(
		'serverAndOrganizations.getCustomEmoji',
		'GET',
		'/api/v1/realm/emoji',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			emoji: z.record(z.string(), outputRealmEmoji).optional(),
		}),
		'Get all custom emoji',
		'read',
	),
	'serverAndOrganizations.getCustomProfileFields': operation(
		'serverAndOrganizations.getCustomProfileFields',
		'GET',
		'/api/v1/realm/profile_fields',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			custom_fields: z.array(outputCustomProfileField).optional(),
		}),
		'Get all custom profile fields',
		'read',
	),
	'serverAndOrganizations.getLinkifiers': operation(
		'serverAndOrganizations.getLinkifiers',
		'GET',
		'/api/v1/realm/linkifiers',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			linkifiers: z
				.array(
					z
						.object({
							pattern: z.string().optional(),
							url_template: z.string().optional(),
							id: z.number().refine(Number.isInteger).optional(),
							example_input: z.string().nullable().optional(),
							reverse_template: z.string().nullable().optional(),
							alternative_url_templates: z.array(z.string()).optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
		}),
		'Get linkifiers',
		'read',
	),
	'serverAndOrganizations.getPresence': operation(
		'serverAndOrganizations.getPresence',
		'GET',
		'/api/v1/realm/presence',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			server_timestamp: z.number().optional(),
			presences: z
				.record(z.string(), z.record(z.string(), outputLegacyPresenceFormat))
				.optional(),
		}),
		'Get presence of all users',
		'read',
	),
	'serverAndOrganizations.getRealmDomains': operation(
		'serverAndOrganizations.getRealmDomains',
		'GET',
		'/api/v1/realm/domains',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			domains: z.array(outputRealmDomain).optional(),
		}),
		'Get allowed domains',
		'read',
	),
	'serverAndOrganizations.getRealmExportConsents': operation(
		'serverAndOrganizations.getRealmExportConsents',
		'GET',
		'/api/v1/export/realm/consents',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			export_consents: z
				.array(
					z
						.object({
							user_id: z.number().refine(Number.isInteger).optional(),
							consented: z.boolean().optional(),
							email_address_visibility: outputEmailAddressVisibility.optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
		}),
		'Get data export consent state',
		'read',
	),
	'serverAndOrganizations.getRealmExports': operation(
		'serverAndOrganizations.getRealmExports',
		'GET',
		'/api/v1/export/realm',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			exports: z.array(outputRealmExport).optional(),
		}),
		'Get all data exports',
		'read',
	),
	'serverAndOrganizations.getServerSettings': operation(
		'serverAndOrganizations.getServerSettings',
		'GET',
		'/api/v1/server_settings',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			authentication_methods: z
				.object({
					dev: z.boolean().optional(),
					email: z.boolean().optional(),
					ldap: z.boolean().optional(),
					remoteuser: z.boolean().optional(),
					github: z.boolean().optional(),
					azuread: z.boolean().optional(),
					gitlab: z.boolean().optional(),
					apple: z.boolean().optional(),
					google: z.boolean().optional(),
					saml: z.boolean().optional(),
					'openid connect': z.boolean().optional(),
					discord: z.boolean().optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.optional(),
			external_authentication_methods: z
				.array(
					z
						.object({
							name: z.string().optional(),
							display_name: z.string().optional(),
							display_icon: z.string().nullable().optional(),
							login_url: z.string().optional(),
							signup_url: z.string().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
			zulip_feature_level: z.number().refine(Number.isInteger).optional(),
			zulip_version: z.string().optional(),
			zulip_merge_base: z.string().optional(),
			push_notifications_enabled: z.boolean().optional(),
			is_incompatible: z.boolean().optional(),
			email_auth_enabled: z.boolean().optional(),
			require_email_format_usernames: z.boolean().optional(),
			realm_uri: z.string().optional(),
			realm_url: z.string().optional(),
			realm_name: z.string().optional(),
			realm_icon: z.string().optional(),
			realm_description: z.string().optional(),
			realm_web_public_access_enabled: z.boolean().optional(),
		}),
		'Get server settings',
		'read',
	),
	'serverAndOrganizations.patchRealmDomain': operation(
		'serverAndOrganizations.patchRealmDomain',
		'PATCH',
		'/api/v1/realm/domains/{domain}',
		z.strictObject({
			domain: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ allow_subdomains: z.boolean() }),
		}),
		outputJsonSuccess,
		'Update an allowed domain',
		'destructive',
	),
	'serverAndOrganizations.removeCodePlayground': operation(
		'serverAndOrganizations.removeCodePlayground',
		'DELETE',
		'/api/v1/realm/playgrounds/{playground_id}',
		z.strictObject({
			playground_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Remove a code playground',
		'destructive',
	),
	'serverAndOrganizations.removeLinkifier': operation(
		'serverAndOrganizations.removeLinkifier',
		'DELETE',
		'/api/v1/realm/filters/{filter_id}',
		z.strictObject({
			filter_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Remove a linkifier',
		'destructive',
	),
	'serverAndOrganizations.reorderCustomProfileFields': operation(
		'serverAndOrganizations.reorderCustomProfileFields',
		'PATCH',
		'/api/v1/realm/profile_fields',
		z.strictObject({ body: z.strictObject({ order: z.array(z.int()) }) }),
		outputJsonSuccess,
		'Reorder custom profile fields',
		'write',
	),
	'serverAndOrganizations.reorderLinkifiers': operation(
		'serverAndOrganizations.reorderLinkifiers',
		'PATCH',
		'/api/v1/realm/linkifiers',
		z.strictObject({
			body: z.strictObject({ ordered_linkifier_ids: z.array(z.int()) }),
		}),
		outputJsonSuccess,
		'Reorder linkifiers',
		'write',
	),
	'serverAndOrganizations.testWelcomeBotCustomMessage': operation(
		'serverAndOrganizations.testWelcomeBotCustomMessage',
		'POST',
		'/api/v1/realm/test_welcome_bot_custom_message',
		z.strictObject({
			body: z.strictObject({
				welcome_message_custom_text: z.string().max(8000),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			message_id: z.number().refine(Number.isInteger).optional(),
		}),
		'Test welcome bot custom message',
		'destructive',
	),
	'serverAndOrganizations.updateCustomProfileField': operation(
		'serverAndOrganizations.updateCustomProfileField',
		'PATCH',
		'/api/v1/realm/profile_fields/{field_id}',
		z.strictObject({
			field_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				name: z.string().optional(),
				hint: inputCustomProfileFieldHintSchema.optional(),
				field_data: inputCustomProfileFieldDataSchema.optional(),
				display_in_profile_summary:
					inputCustomProfileFieldDisplayInProfileSummarySchema.optional(),
				required: inputCustomProfileFieldRequiredSchema.optional(),
				editable_by_user:
					inputCustomProfileFieldEditableByUserSchema.optional(),
				use_for_user_matching:
					inputCustomProfileFieldUseForUserMatchingSchema.optional(),
			}),
		}),
		outputJsonSuccess,
		'Update a custom profile field',
		'write',
	),
	'serverAndOrganizations.updateLinkifier': operation(
		'serverAndOrganizations.updateLinkifier',
		'PATCH',
		'/api/v1/realm/filters/{filter_id}',
		z.strictObject({
			filter_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				pattern: inputLinkifierPattern,
				url_template: inputLinkifierURLTemplate,
				example_input: z.string().nullable().optional(),
				reverse_template: z.string().nullable().optional(),
				alternative_url_templates: z.array(z.string()).optional(),
			}),
		}),
		outputJsonSuccess,
		'Update a linkifier',
		'write',
	),
	'serverAndOrganizations.updateRealmUserSettingsDefaults': operation(
		'serverAndOrganizations.updateRealmUserSettingsDefaults',
		'PATCH',
		'/api/v1/realm/user_settings_defaults',
		z.strictObject({
			body: z.strictObject({
				starred_message_counts: z.boolean().optional(),
				receives_typing_notifications: z.boolean().optional(),
				web_suggest_update_timezone: z.boolean().optional(),
				fluid_layout_width: z.boolean().optional(),
				high_contrast_mode: z.boolean().optional(),
				web_mark_read_on_scroll_policy: z.int().optional(),
				web_channel_default_view: z.int().optional(),
				web_font_size_px: z.int().optional(),
				web_line_height_percent: z.int().optional(),
				color_scheme: z.int().optional(),
				enable_drafts_synchronization: z.boolean().optional(),
				translate_emoticons: z.boolean().optional(),
				display_emoji_reaction_users: z.boolean().optional(),
				web_home_view: z.string().optional(),
				web_escape_navigates_to_home_view: z.boolean().optional(),
				left_side_userlist: z.boolean().optional(),
				emojiset: z.string().optional(),
				demote_inactive_streams: z.int().optional(),
				user_list_style: z.int().optional(),
				web_animate_image_previews: z
					.enum(['always', 'on_hover', 'never'])
					.optional(),
				web_stream_unreads_count_display_policy: z.int().optional(),
				hide_ai_features: z.boolean().optional(),
				web_inbox_show_channel_folders: z.boolean().optional(),
				web_left_sidebar_topics_order: z.int().optional(),
				web_left_sidebar_show_channel_folders: z.boolean().optional(),
				web_left_sidebar_unreads_count_summary: z.boolean().optional(),
				enable_stream_desktop_notifications: z.boolean().optional(),
				enable_stream_email_notifications: z.boolean().optional(),
				enable_stream_push_notifications: z.boolean().optional(),
				enable_stream_audible_notifications: z.boolean().optional(),
				notification_sound: z.string().optional(),
				enable_desktop_notifications: z.boolean().optional(),
				enable_sounds: z.boolean().optional(),
				enable_followed_topic_desktop_notifications: z.boolean().optional(),
				enable_followed_topic_email_notifications: z.boolean().optional(),
				enable_followed_topic_push_notifications: z.boolean().optional(),
				enable_followed_topic_audible_notifications: z.boolean().optional(),
				email_notifications_batching_period_seconds: z.int().optional(),
				enable_offline_email_notifications: z.boolean().optional(),
				enable_offline_push_notifications: z.boolean().optional(),
				enable_online_push_notifications: z.boolean().optional(),
				enable_digest_emails: z.boolean().optional(),
				message_content_in_email_notifications: z.boolean().optional(),
				pm_content_in_desktop_notifications: z.boolean().optional(),
				wildcard_mentions_notify: z.boolean().optional(),
				enable_followed_topic_wildcard_mentions_notify: z.boolean().optional(),
				desktop_icon_count_display: z.int().optional(),
				realm_name_in_email_notifications_policy: z.int().optional(),
				automatically_follow_topics_policy: z.int().optional(),
				automatically_unmute_topics_in_muted_streams_policy: z.int().optional(),
				automatically_follow_topics_where_mentioned: z.boolean().optional(),
				resolved_topic_notice_auto_read_policy: z
					.enum(['always', 'except_followed', 'never'])
					.optional(),
				presence_enabled: z.boolean().optional(),
				enter_sends: z.boolean().optional(),
				twenty_four_hour_time: z.boolean().optional(),
				send_private_typing_notifications: z.boolean().optional(),
				send_stream_typing_notifications: z.boolean().optional(),
				send_read_receipts: z.boolean().optional(),
				email_address_visibility: z.int().optional(),
				web_navigate_to_sent_message: z.boolean().optional(),
				web_right_click_opens_message_actions_menu: z.boolean().optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
		}),
		'Update realm-level defaults of user settings',
		'write',
	),
	'users.addAlertWords': operation(
		'users.addAlertWords',
		'POST',
		'/api/v1/users/me/alert_words',
		z.strictObject({
			body: z.strictObject({ alert_words: z.array(z.string()) }),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			alert_words: z.array(z.string()).optional(),
		}),
		'Add alert words',
		'write',
	),
	'users.createUserGroup': operation(
		'users.createUserGroup',
		'POST',
		'/api/v1/user_groups/create',
		z.strictObject({
			body: z.strictObject({
				name: z.string(),
				description: z.string(),
				members: z.array(z.int()),
				subgroups: z.array(z.int()).optional(),
				can_add_members_group: z
					.union([
						z.int(),
						z.strictObject({
							direct_members: z.array(z.int()).optional(),
							direct_subgroups: z.array(z.int()).optional(),
						}),
					])
					.optional(),
				can_join_group: z
					.union([
						z.int(),
						z.strictObject({
							direct_members: z.array(z.int()).optional(),
							direct_subgroups: z.array(z.int()).optional(),
						}),
					])
					.optional(),
				can_leave_group: z
					.union([
						z.int(),
						z.strictObject({
							direct_members: z.array(z.int()).optional(),
							direct_subgroups: z.array(z.int()).optional(),
						}),
					])
					.optional(),
				can_manage_group: z
					.union([
						z.int(),
						z.strictObject({
							direct_members: z.array(z.int()).optional(),
							direct_subgroups: z.array(z.int()).optional(),
						}),
					])
					.optional(),
				can_mention_group: z
					.union([
						z.int(),
						z.strictObject({
							direct_members: z.array(z.int()).optional(),
							direct_subgroups: z.array(z.int()).optional(),
						}),
					])
					.optional(),
				can_remove_members_group: z
					.union([
						z.int(),
						z.strictObject({
							direct_members: z.array(z.int()).optional(),
							direct_subgroups: z.array(z.int()).optional(),
						}),
					])
					.optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			group_id: z.number().refine(Number.isInteger),
		}),
		'Create a user group',
		'destructive',
	),
	'users.deactivateUser': operation(
		'users.deactivateUser',
		'DELETE',
		'/api/v1/users/{user_id}',
		z.strictObject({
			user_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			actions: z.json().optional(),
			body: z.strictObject({
				deactivation_notification_comment: z.string().optional(),
			}),
		}),
		outputJsonSuccess,
		'Deactivate a user',
		'destructive',
	),
	'users.deactivateUserGroup': operation(
		'users.deactivateUserGroup',
		'POST',
		'/api/v1/user_groups/{user_group_id}/deactivate',
		z.strictObject({
			user_group_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Deactivate a user group',
		'destructive',
	),
	'users.deleteAvatar': operation(
		'users.deleteAvatar',
		'DELETE',
		'/api/v1/users/me/avatar',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported:
				outputIgnoredParametersUnsupported.optional(),
			avatar_url: z.string().optional(),
		}),
		'Delete your profile picture',
		'destructive',
	),
	'users.getAlertWords': operation(
		'users.getAlertWords',
		'GET',
		'/api/v1/users/me/alert_words',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			alert_words: z.array(z.string()).optional(),
		}),
		'Get all alert words',
		'read',
	),
	'users.getAttachments': operation(
		'users.getAttachments',
		'GET',
		'/api/v1/attachments',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			attachments: z.array(outputAttachment).optional(),
			upload_space_used: z.number().refine(Number.isInteger).optional(),
		}),
		'Get attachments',
		'read',
	),
	'users.getIsUserGroupMember': operation(
		'users.getIsUserGroupMember',
		'GET',
		'/api/v1/user_groups/{user_group_id}/members/{user_id}',
		z.strictObject({
			user_group_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			user_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			direct_member_only: z.boolean().optional(),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			is_user_group_member: z.boolean().optional(),
		}),
		'Get user group membership status',
		'read',
	),
	'users.getOwnUser': operation(
		'users.getOwnUser',
		'GET',
		'/api/v1/users/me',
		z.strictObject({}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			avatar_url: z.string().optional(),
			avatar_version: z.number().refine(Number.isInteger).optional(),
			email: z.string().optional(),
			full_name: z.string().optional(),
			is_admin: z.boolean().optional(),
			is_owner: z.boolean().optional(),
			role: z.number().refine(Number.isInteger).optional(),
			is_guest: z.boolean().optional(),
			is_bot: z.boolean().optional(),
			is_active: z.boolean().optional(),
			timezone: z.string().optional(),
			date_joined: z.string().optional(),
			max_message_id: z.number().refine(Number.isInteger).optional(),
			user_id: z.number().refine(Number.isInteger).optional(),
			delivery_email: z.string().optional(),
			is_imported_stub: z.boolean().optional(),
			profile_data: outputProfileData.optional(),
		}),
		'Get own user',
		'read',
	),
	'users.getUser': operation(
		'users.getUser',
		'GET',
		'/api/v1/users/{user_id}',
		z.strictObject({
			user_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			client_gravatar: z.boolean().optional(),
			include_custom_profile_fields: z.boolean().optional(),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			user: outputUser.optional(),
		}),
		'Get a user',
		'read',
	),
	'users.getUserByEmail': operation(
		'users.getUserByEmail',
		'GET',
		'/api/v1/users/{email}',
		z.strictObject({
			email: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			client_gravatar: z.boolean().optional(),
			include_custom_profile_fields: z.boolean().optional(),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			user: outputUser.optional(),
		}),
		'Get a user by email',
		'read',
	),
	'users.getUserGroupMembers': operation(
		'users.getUserGroupMembers',
		'GET',
		'/api/v1/user_groups/{user_group_id}/members',
		z.strictObject({
			user_group_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			direct_member_only: z.boolean().optional(),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			members: z.array(z.number().refine(Number.isInteger)).optional(),
		}),
		'Get user group members',
		'read',
	),
	'users.getUserGroupSubgroups': operation(
		'users.getUserGroupSubgroups',
		'GET',
		'/api/v1/user_groups/{user_group_id}/subgroups',
		z.strictObject({
			user_group_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			direct_subgroup_only: z.boolean().optional(),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			subgroups: z.array(z.number().refine(Number.isInteger)).optional(),
		}),
		'Get subgroups of a user group',
		'read',
	),
	'users.getUserGroups': operation(
		'users.getUserGroups',
		'GET',
		'/api/v1/user_groups',
		z.strictObject({
			body: z.strictObject({
				include_deactivated_groups: z.boolean().optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			user_groups: z
				.array(
					z
						.object({
							description: z.string().optional(),
							id: z.number().refine(Number.isInteger).optional(),
							date_created: z
								.number()
								.refine(Number.isInteger)
								.nullable()
								.optional(),
							creator_id: z
								.number()
								.refine(Number.isInteger)
								.nullable()
								.optional(),
							members: z.array(z.number().refine(Number.isInteger)).optional(),
							direct_subgroup_ids: z
								.array(z.number().refine(Number.isInteger))
								.optional(),
							name: z.string().optional(),
							is_system_group: z.boolean().optional(),
							can_add_members_group: z
								.union([
									z.number().refine(Number.isInteger),
									z
										.object({
											direct_members: z
												.array(z.number().refine(Number.isInteger))
												.optional(),
											direct_subgroups: z
												.array(z.number().refine(Number.isInteger))
												.optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										),
								])
								.optional(),
							can_join_group: z
								.union([
									z.number().refine(Number.isInteger),
									z
										.object({
											direct_members: z
												.array(z.number().refine(Number.isInteger))
												.optional(),
											direct_subgroups: z
												.array(z.number().refine(Number.isInteger))
												.optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										),
								])
								.optional(),
							can_leave_group: z
								.union([
									z.number().refine(Number.isInteger),
									z
										.object({
											direct_members: z
												.array(z.number().refine(Number.isInteger))
												.optional(),
											direct_subgroups: z
												.array(z.number().refine(Number.isInteger))
												.optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										),
								])
								.optional(),
							can_manage_group: z
								.union([
									z.number().refine(Number.isInteger),
									z
										.object({
											direct_members: z
												.array(z.number().refine(Number.isInteger))
												.optional(),
											direct_subgroups: z
												.array(z.number().refine(Number.isInteger))
												.optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										),
								])
								.optional(),
							can_mention_group: z
								.union([
									z.number().refine(Number.isInteger),
									z
										.object({
											direct_members: z
												.array(z.number().refine(Number.isInteger))
												.optional(),
											direct_subgroups: z
												.array(z.number().refine(Number.isInteger))
												.optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										),
								])
								.optional(),
							can_remove_members_group: z
								.union([
									z.number().refine(Number.isInteger),
									z
										.object({
											direct_members: z
												.array(z.number().refine(Number.isInteger))
												.optional(),
											direct_subgroups: z
												.array(z.number().refine(Number.isInteger))
												.optional(),
										})
										.refine(
											(value) => Object.keys(value).length > 0,
											'Missing result fields',
										),
								])
								.optional(),
							deactivated: z.boolean().optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				)
				.optional(),
		}),
		'Get user groups',
		'read',
	),
	'users.getUserPresence': operation(
		'users.getUserPresence',
		'GET',
		'/api/v1/users/{user_id_or_email}/presence',
		z.strictObject({
			user_id_or_email: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			server_timestamp: z.number().optional(),
			presence: z
				.object({
					active_timestamp: z.number().refine(Number.isInteger).optional(),
					idle_timestamp: z.number().refine(Number.isInteger).optional(),
					website: z
						.object({
							status: z.enum(['idle', 'active']).optional(),
							timestamp: z.number().refine(Number.isInteger).optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
					aggregated: z
						.object({
							status: z.enum(['idle', 'active', 'offline']).optional(),
							timestamp: z.number().refine(Number.isInteger).optional(),
						})
						.refine(
							(value) => Object.keys(value).length > 0,
							'Missing result fields',
						),
				})
				.optional(),
		}),
		"Get a user's presence",
		'read',
	),
	'users.getUserStatus': operation(
		'users.getUserStatus',
		'GET',
		'/api/v1/users/{user_id}/status',
		z.strictObject({
			user_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			status: z
				.object({
					away: z.boolean().optional(),
					status_text: z.string().optional(),
					emoji_name: z.string().optional(),
					emoji_code: z.string().optional(),
					reaction_type: z
						.enum(['unicode_emoji', 'realm_emoji', 'zulip_extra_emoji'])
						.optional(),
				})
				.refine(
					(value) => Object.keys(value).length > 0,
					'Missing result fields',
				)
				.optional(),
		}),
		"Get a user's status",
		'read',
	),
	'users.getUsers': operation(
		'users.getUsers',
		'GET',
		'/api/v1/users',
		z.strictObject({
			client_gravatar: z.boolean().optional(),
			include_custom_profile_fields: z.boolean().optional(),
			user_ids: z.json().optional(),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			members: z.array(outputUser).optional(),
		}),
		'Get users',
		'read',
	),
	'users.muteUser': operation(
		'users.muteUser',
		'POST',
		'/api/v1/users/me/muted_users/{muted_user_id}',
		z.strictObject({
			muted_user_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Mute a user',
		'write',
	),
	'users.reactivateUser': operation(
		'users.reactivateUser',
		'POST',
		'/api/v1/users/{user_id}/reactivate',
		z.strictObject({
			user_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Reactivate a user',
		'destructive',
	),
	'users.removeAlertWords': operation(
		'users.removeAlertWords',
		'DELETE',
		'/api/v1/users/me/alert_words',
		z.strictObject({
			body: z.strictObject({ alert_words: z.array(z.string()) }),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			alert_words: z.array(z.string()).optional(),
		}),
		'Remove alert words',
		'destructive',
	),
	'users.removeAttachment': operation(
		'users.removeAttachment',
		'DELETE',
		'/api/v1/attachments/{attachment_id}',
		z.strictObject({
			attachment_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Delete an attachment',
		'destructive',
	),
	'users.removeProfileData': operation(
		'users.removeProfileData',
		'DELETE',
		'/api/v1/users/me/profile_data',
		z.strictObject({ body: z.strictObject({ data: z.array(z.int()) }) }),
		outputJsonSuccess,
		'Remove your profile data',
		'destructive',
	),
	'users.setTypingStatus': operation(
		'users.setTypingStatus',
		'POST',
		'/api/v1/typing',
		z.strictObject({
			body: z.strictObject({
				type: z.enum(['direct', 'stream', 'channel']).optional(),
				op: z.enum(['start', 'stop']),
				to: z.array(z.int()).min(1).optional(),
				stream_id: z.int().optional(),
				topic: z.string().optional(),
			}),
		}),
		outputJsonSuccess,
		'Set "typing" status',
		'destructive',
	),
	'users.setTypingStatusForMessageEdit': operation(
		'users.setTypingStatusForMessageEdit',
		'POST',
		'/api/v1/messages/{message_id}/typing',
		z.strictObject({
			message_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({ op: z.enum(['start', 'stop']) }),
		}),
		outputJsonSuccess,
		'Set "typing" status for message editing',
		'destructive',
	),
	'users.unmuteUser': operation(
		'users.unmuteUser',
		'DELETE',
		'/api/v1/users/me/muted_users/{muted_user_id}',
		z.strictObject({
			muted_user_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
		}),
		outputJsonSuccess,
		'Unmute a user',
		'destructive',
	),
	'users.updatePresence': operation(
		'users.updatePresence',
		'POST',
		'/api/v1/users/me/presence',
		z.strictObject({
			body: z.strictObject({
				last_update_id: z.int().optional(),
				history_limit_days: z.int().optional(),
				new_user_input: z.boolean().optional(),
				ping_only: z.boolean().optional(),
				slim_presence: z.boolean().optional(),
				status: z.enum(['idle', 'active']),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
			presence_last_update_id: z.number().refine(Number.isInteger).optional(),
			server_timestamp: z.number().optional(),
			presences: z
				.record(
					z.string(),
					z.union([
						outputModernPresenceFormat,
						z.record(z.string(), outputLegacyPresenceFormat),
					]),
				)
				.optional(),
		}),
		'Update your presence',
		'write',
	),
	'users.updateProfileData': operation(
		'users.updateProfileData',
		'PATCH',
		'/api/v1/users/me/profile_data',
		z.strictObject({
			body: z.strictObject({ data: z.array(inputProfileDataUpdate) }),
		}),
		outputJsonSuccess,
		'Update your profile data',
		'write',
	),
	'users.updateSettings': operation(
		'users.updateSettings',
		'PATCH',
		'/api/v1/settings',
		z.strictObject({
			body: z.strictObject({
				target_users: z
					.strictObject({
						user_ids: z.array(z.int()).optional(),
						group_ids: z.array(z.int()).optional(),
						skip_if_already_edited: z.boolean().optional(),
					})
					.optional(),
				full_name: z.string().optional(),
				email: z.string().optional(),
				twenty_four_hour_time: z.boolean().optional(),
				web_mark_read_on_scroll_policy: z.int().optional(),
				web_channel_default_view: z.int().optional(),
				starred_message_counts: z.boolean().optional(),
				receives_typing_notifications: z.boolean().optional(),
				web_suggest_update_timezone: z.boolean().optional(),
				fluid_layout_width: z.boolean().optional(),
				high_contrast_mode: z.boolean().optional(),
				web_font_size_px: z.int().optional(),
				web_line_height_percent: z.int().optional(),
				color_scheme: z.int().optional(),
				enable_drafts_synchronization: z.boolean().optional(),
				translate_emoticons: z.boolean().optional(),
				display_emoji_reaction_users: z.boolean().optional(),
				default_language: z.string().optional(),
				web_home_view: z.string().optional(),
				web_escape_navigates_to_home_view: z.boolean().optional(),
				left_side_userlist: z.boolean().optional(),
				emojiset: z.string().optional(),
				demote_inactive_streams: z.int().optional(),
				user_list_style: z.int().optional(),
				web_animate_image_previews: z
					.enum(['always', 'on_hover', 'never'])
					.optional(),
				web_stream_unreads_count_display_policy: z.int().optional(),
				hide_ai_features: z.boolean().optional(),
				web_inbox_show_channel_folders: z.boolean().optional(),
				web_left_sidebar_topics_order: z.int().optional(),
				web_left_sidebar_show_channel_folders: z.boolean().optional(),
				web_left_sidebar_unreads_count_summary: z.boolean().optional(),
				timezone: z.string().optional(),
				enable_stream_desktop_notifications: z.boolean().optional(),
				enable_stream_email_notifications: z.boolean().optional(),
				enable_stream_push_notifications: z.boolean().optional(),
				enable_stream_audible_notifications: z.boolean().optional(),
				notification_sound: z.string().optional(),
				enable_desktop_notifications: z.boolean().optional(),
				enable_sounds: z.boolean().optional(),
				email_notifications_batching_period_seconds: z.int().optional(),
				enable_offline_email_notifications: z.boolean().optional(),
				enable_offline_push_notifications: z.boolean().optional(),
				enable_online_push_notifications: z.boolean().optional(),
				enable_followed_topic_desktop_notifications: z.boolean().optional(),
				enable_followed_topic_email_notifications: z.boolean().optional(),
				enable_followed_topic_push_notifications: z.boolean().optional(),
				enable_followed_topic_audible_notifications: z.boolean().optional(),
				enable_digest_emails: z.boolean().optional(),
				enable_marketing_emails: z.boolean().optional(),
				enable_login_emails: z.boolean().optional(),
				message_content_in_email_notifications: z.boolean().optional(),
				pm_content_in_desktop_notifications: z.boolean().optional(),
				wildcard_mentions_notify: z.boolean().optional(),
				enable_followed_topic_wildcard_mentions_notify: z.boolean().optional(),
				desktop_icon_count_display: z.int().optional(),
				realm_name_in_email_notifications_policy: z.int().optional(),
				automatically_follow_topics_policy: z.int().optional(),
				automatically_unmute_topics_in_muted_streams_policy: z.int().optional(),
				automatically_follow_topics_where_mentioned: z.boolean().optional(),
				resolved_topic_notice_auto_read_policy: z
					.enum(['always', 'except_followed', 'never'])
					.optional(),
				presence_enabled: z.boolean().optional(),
				enter_sends: z.boolean().optional(),
				send_private_typing_notifications: z.boolean().optional(),
				send_stream_typing_notifications: z.boolean().optional(),
				send_read_receipts: z.boolean().optional(),
				allow_private_data_export: z.boolean().optional(),
				email_address_visibility: z.int().optional(),
				web_navigate_to_sent_message: z.boolean().optional(),
				web_right_click_opens_message_actions_menu: z.boolean().optional(),
			}),
		}),
		z.object({
			result: z.json(),
			msg: z.json(),
			ignored_parameters_unsupported: z.json().optional(),
		}),
		'Update settings',
		'write',
	),
	'users.updateStatus': operation(
		'users.updateStatus',
		'POST',
		'/api/v1/users/me/status',
		z.strictObject({
			body: z.strictObject({
				status_text: z.string().optional(),
				away: z.boolean().optional(),
				emoji_name: z.string().optional(),
				emoji_code: z.string().optional(),
				reaction_type: z.string().optional(),
			}),
		}),
		outputJsonSuccess,
		'Update your status',
		'write',
	),
	'users.updateStatusForUser': operation(
		'users.updateStatusForUser',
		'POST',
		'/api/v1/users/{user_id}/status',
		z.strictObject({
			user_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				status_text: z.string().optional(),
				emoji_name: z.string().optional(),
				emoji_code: z.string().optional(),
				reaction_type: z.string().optional(),
			}),
		}),
		outputJsonSuccess,
		'Update user status',
		'destructive',
	),
	'users.updateUser': operation(
		'users.updateUser',
		'PATCH',
		'/api/v1/users/{user_id}',
		z.strictObject({
			user_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				full_name: z.string().optional(),
				role: z.int().optional(),
				profile_data: z.array(inputProfileDataUpdate).optional(),
				new_email: z.string().optional(),
			}),
		}),
		outputJsonSuccess,
		'Update a user',
		'write',
	),
	'users.updateUserByEmail': operation(
		'users.updateUserByEmail',
		'PATCH',
		'/api/v1/users/{email}',
		z.strictObject({
			email: z
				.string()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				full_name: z.string().optional(),
				role: z.int().optional(),
				profile_data: z.array(inputProfileDataUpdate).optional(),
				new_email: z.string().optional(),
			}),
		}),
		outputJsonSuccess,
		'Update a user by email',
		'write',
	),
	'users.updateUserGroup': operation(
		'users.updateUserGroup',
		'PATCH',
		'/api/v1/user_groups/{user_group_id}',
		z.strictObject({
			user_group_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				name: z.string().optional(),
				description: z.string().optional(),
				can_add_members_group: z
					.strictObject({
						new: z.union([
							z.int(),
							z.strictObject({
								direct_members: z.array(z.int()).optional(),
								direct_subgroups: z.array(z.int()).optional(),
							}),
						]),
						old: z
							.union([
								z.int(),
								z.strictObject({
									direct_members: z.array(z.int()).optional(),
									direct_subgroups: z.array(z.int()).optional(),
								}),
							])
							.optional(),
					})
					.optional(),
				can_join_group: z
					.strictObject({
						new: z.union([
							z.int(),
							z.strictObject({
								direct_members: z.array(z.int()).optional(),
								direct_subgroups: z.array(z.int()).optional(),
							}),
						]),
						old: z
							.union([
								z.int(),
								z.strictObject({
									direct_members: z.array(z.int()).optional(),
									direct_subgroups: z.array(z.int()).optional(),
								}),
							])
							.optional(),
					})
					.optional(),
				can_leave_group: z
					.strictObject({
						new: z.union([
							z.int(),
							z.strictObject({
								direct_members: z.array(z.int()).optional(),
								direct_subgroups: z.array(z.int()).optional(),
							}),
						]),
						old: z
							.union([
								z.int(),
								z.strictObject({
									direct_members: z.array(z.int()).optional(),
									direct_subgroups: z.array(z.int()).optional(),
								}),
							])
							.optional(),
					})
					.optional(),
				can_manage_group: z
					.strictObject({
						new: z.union([
							z.int(),
							z.strictObject({
								direct_members: z.array(z.int()).optional(),
								direct_subgroups: z.array(z.int()).optional(),
							}),
						]),
						old: z
							.union([
								z.int(),
								z.strictObject({
									direct_members: z.array(z.int()).optional(),
									direct_subgroups: z.array(z.int()).optional(),
								}),
							])
							.optional(),
					})
					.optional(),
				can_mention_group: z
					.strictObject({
						new: z.union([
							z.int(),
							z.strictObject({
								direct_members: z.array(z.int()).optional(),
								direct_subgroups: z.array(z.int()).optional(),
							}),
						]),
						old: z
							.union([
								z.int(),
								z.strictObject({
									direct_members: z.array(z.int()).optional(),
									direct_subgroups: z.array(z.int()).optional(),
								}),
							])
							.optional(),
					})
					.optional(),
				can_remove_members_group: z
					.strictObject({
						new: z.union([
							z.int(),
							z.strictObject({
								direct_members: z.array(z.int()).optional(),
								direct_subgroups: z.array(z.int()).optional(),
							}),
						]),
						old: z
							.union([
								z.int(),
								z.strictObject({
									direct_members: z.array(z.int()).optional(),
									direct_subgroups: z.array(z.int()).optional(),
								}),
							])
							.optional(),
					})
					.optional(),
				deactivated: z.boolean().optional(),
			}),
		}),
		outputJsonSuccess,
		'Update a user group',
		'destructive',
	),
	'users.updateUserGroupMembers': operation(
		'users.updateUserGroupMembers',
		'POST',
		'/api/v1/user_groups/{user_group_id}/members',
		z.strictObject({
			user_group_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				delete: z.array(z.int()).optional(),
				add: z.array(z.int()).optional(),
				delete_subgroups: z.array(z.int()).optional(),
				add_subgroups: z.array(z.int()).optional(),
			}),
		}),
		outputJsonSuccess,
		'Update user group members',
		'destructive',
	),
	'users.updateUserGroupSubgroups': operation(
		'users.updateUserGroupSubgroups',
		'POST',
		'/api/v1/user_groups/{user_group_id}/subgroups',
		z.strictObject({
			user_group_id: z
				.int()
				.refine(
					(v) =>
						String(v).trim().length > 0 &&
						!['.', '..'].includes(String(v).trim()),
					'Use a resource ID',
				),
			body: z.strictObject({
				delete: z.array(z.int()).optional(),
				add: z.array(z.int()).optional(),
			}),
		}),
		outputJsonSuccess,
		'Update subgroups of a user group',
		'destructive',
	),
};
export const zulipEndpoints = {
	bots: {
		getBotStorage: operations['bots.getBotStorage'].endpoint,
		removeBotStorage: operations['bots.removeBotStorage'].endpoint,
		updateBotStorage: operations['bots.updateBotStorage'].endpoint,
	},
	channels: {
		addDefaultStream: operations['channels.addDefaultStream'].endpoint,
		archiveStream: operations['channels.archiveStream'].endpoint,
		createBigBlueButtonVideoCall:
			operations['channels.createBigBlueButtonVideoCall'].endpoint,
		createChannel: operations['channels.createChannel'].endpoint,
		createChannelFolder: operations['channels.createChannelFolder'].endpoint,
		createConstructorGroupsVideoCall:
			operations['channels.createConstructorGroupsVideoCall'].endpoint,
		createGoogleMeetVideoCall:
			operations['channels.createGoogleMeetVideoCall'].endpoint,
		createNextcloudTalkVideoCall:
			operations['channels.createNextcloudTalkVideoCall'].endpoint,
		createWebexVideoCall: operations['channels.createWebexVideoCall'].endpoint,
		deleteTopic: operations['channels.deleteTopic'].endpoint,
		getChannelFolders: operations['channels.getChannelFolders'].endpoint,
		getStreamById: operations['channels.getStreamById'].endpoint,
		getStreamId: operations['channels.getStreamId'].endpoint,
		getStreamTopics: operations['channels.getStreamTopics'].endpoint,
		getStreams: operations['channels.getStreams'].endpoint,
		getSubscribers: operations['channels.getSubscribers'].endpoint,
		getSubscriptionStatus:
			operations['channels.getSubscriptionStatus'].endpoint,
		getSubscriptions: operations['channels.getSubscriptions'].endpoint,
		getUserChannels: operations['channels.getUserChannels'].endpoint,
		muteTopic: operations['channels.muteTopic'].endpoint,
		patchChannelFolders: operations['channels.patchChannelFolders'].endpoint,
		removeDefaultStream: operations['channels.removeDefaultStream'].endpoint,
		subscribe: operations['channels.subscribe'].endpoint,
		unsubscribe: operations['channels.unsubscribe'].endpoint,
		updateChannelFolder: operations['channels.updateChannelFolder'].endpoint,
		updateStream: operations['channels.updateStream'].endpoint,
		updateSubscriptionProperty:
			operations['channels.updateSubscriptionProperty'].endpoint,
		updateSubscriptionSettings:
			operations['channels.updateSubscriptionSettings'].endpoint,
		updateUserTopic: operations['channels.updateUserTopic'].endpoint,
	},
	drafts: {
		createDrafts: operations['drafts.createDrafts'].endpoint,
		createSavedSnippet: operations['drafts.createSavedSnippet'].endpoint,
		deleteDraft: operations['drafts.deleteDraft'].endpoint,
		deleteSavedSnippet: operations['drafts.deleteSavedSnippet'].endpoint,
		editDraft: operations['drafts.editDraft'].endpoint,
		editSavedSnippet: operations['drafts.editSavedSnippet'].endpoint,
		getDrafts: operations['drafts.getDrafts'].endpoint,
		getSavedSnippets: operations['drafts.getSavedSnippets'].endpoint,
	},
	invites: {
		createInviteLink: operations['invites.createInviteLink'].endpoint,
		getInvites: operations['invites.getInvites'].endpoint,
		resendEmailInvite: operations['invites.resendEmailInvite'].endpoint,
		revokeEmailInvite: operations['invites.revokeEmailInvite'].endpoint,
		revokeInviteLink: operations['invites.revokeInviteLink'].endpoint,
		sendInvites: operations['invites.sendInvites'].endpoint,
	},
	messages: {
		addReaction: operations['messages.addReaction'].endpoint,
		checkMessagesMatchNarrow:
			operations['messages.checkMessagesMatchNarrow'].endpoint,
		checkThumbnailStatus: operations['messages.checkThumbnailStatus'].endpoint,
		deleteMessage: operations['messages.deleteMessage'].endpoint,
		getMessage: operations['messages.getMessage'].endpoint,
		getMessageHistory: operations['messages.getMessageHistory'].endpoint,
		getMessages: operations['messages.getMessages'].endpoint,
		getReadReceipts: operations['messages.getReadReceipts'].endpoint,
		markAllAsRead: operations['messages.markAllAsRead'].endpoint,
		markStreamAsRead: operations['messages.markStreamAsRead'].endpoint,
		markTopicAsRead: operations['messages.markTopicAsRead'].endpoint,
		removeReaction: operations['messages.removeReaction'].endpoint,
		renderMessage: operations['messages.renderMessage'].endpoint,
		reportMessage: operations['messages.reportMessage'].endpoint,
		sendMessage: operations['messages.sendMessage'].endpoint,
		updateMessage: operations['messages.updateMessage'].endpoint,
		updateMessageFlags: operations['messages.updateMessageFlags'].endpoint,
		updateMessageFlagsForNarrow:
			operations['messages.updateMessageFlagsForNarrow'].endpoint,
	},
	navigationViews: {
		addNavigationView: operations['navigationViews.addNavigationView'].endpoint,
		editNavigationView:
			operations['navigationViews.editNavigationView'].endpoint,
		getNavigationViews:
			operations['navigationViews.getNavigationViews'].endpoint,
		removeNavigationView:
			operations['navigationViews.removeNavigationView'].endpoint,
	},
	realTimeEvents: {
		deleteQueue: operations['realTimeEvents.deleteQueue'].endpoint,
		getEvents: operations['realTimeEvents.getEvents'].endpoint,
		registerQueue: operations['realTimeEvents.registerQueue'].endpoint,
	},
	reminders: {
		createMessageReminder:
			operations['reminders.createMessageReminder'].endpoint,
		deleteReminder: operations['reminders.deleteReminder'].endpoint,
		getReminders: operations['reminders.getReminders'].endpoint,
	},
	scheduledMessages: {
		createScheduledMessage:
			operations['scheduledMessages.createScheduledMessage'].endpoint,
		deleteScheduledMessage:
			operations['scheduledMessages.deleteScheduledMessage'].endpoint,
		getScheduledMessages:
			operations['scheduledMessages.getScheduledMessages'].endpoint,
		updateScheduledMessage:
			operations['scheduledMessages.updateScheduledMessage'].endpoint,
	},
	serverAndOrganizations: {
		addCodePlayground:
			operations['serverAndOrganizations.addCodePlayground'].endpoint,
		addLinkifier: operations['serverAndOrganizations.addLinkifier'].endpoint,
		addRealmDomain:
			operations['serverAndOrganizations.addRealmDomain'].endpoint,
		createCustomProfileField:
			operations['serverAndOrganizations.createCustomProfileField'].endpoint,
		deactivateCustomEmoji:
			operations['serverAndOrganizations.deactivateCustomEmoji'].endpoint,
		deleteCustomProfileField:
			operations['serverAndOrganizations.deleteCustomProfileField'].endpoint,
		deleteRealmDomain:
			operations['serverAndOrganizations.deleteRealmDomain'].endpoint,
		deleteRealmExport:
			operations['serverAndOrganizations.deleteRealmExport'].endpoint,
		getCustomEmoji:
			operations['serverAndOrganizations.getCustomEmoji'].endpoint,
		getCustomProfileFields:
			operations['serverAndOrganizations.getCustomProfileFields'].endpoint,
		getLinkifiers: operations['serverAndOrganizations.getLinkifiers'].endpoint,
		getPresence: operations['serverAndOrganizations.getPresence'].endpoint,
		getRealmDomains:
			operations['serverAndOrganizations.getRealmDomains'].endpoint,
		getRealmExportConsents:
			operations['serverAndOrganizations.getRealmExportConsents'].endpoint,
		getRealmExports:
			operations['serverAndOrganizations.getRealmExports'].endpoint,
		getServerSettings:
			operations['serverAndOrganizations.getServerSettings'].endpoint,
		patchRealmDomain:
			operations['serverAndOrganizations.patchRealmDomain'].endpoint,
		removeCodePlayground:
			operations['serverAndOrganizations.removeCodePlayground'].endpoint,
		removeLinkifier:
			operations['serverAndOrganizations.removeLinkifier'].endpoint,
		reorderCustomProfileFields:
			operations['serverAndOrganizations.reorderCustomProfileFields'].endpoint,
		reorderLinkifiers:
			operations['serverAndOrganizations.reorderLinkifiers'].endpoint,
		testWelcomeBotCustomMessage:
			operations['serverAndOrganizations.testWelcomeBotCustomMessage'].endpoint,
		updateCustomProfileField:
			operations['serverAndOrganizations.updateCustomProfileField'].endpoint,
		updateLinkifier:
			operations['serverAndOrganizations.updateLinkifier'].endpoint,
		updateRealmUserSettingsDefaults:
			operations['serverAndOrganizations.updateRealmUserSettingsDefaults']
				.endpoint,
	},
	users: {
		addAlertWords: operations['users.addAlertWords'].endpoint,
		createUserGroup: operations['users.createUserGroup'].endpoint,
		deactivateUser: operations['users.deactivateUser'].endpoint,
		deactivateUserGroup: operations['users.deactivateUserGroup'].endpoint,
		deleteAvatar: operations['users.deleteAvatar'].endpoint,
		getAlertWords: operations['users.getAlertWords'].endpoint,
		getAttachments: operations['users.getAttachments'].endpoint,
		getIsUserGroupMember: operations['users.getIsUserGroupMember'].endpoint,
		getOwnUser: operations['users.getOwnUser'].endpoint,
		getUser: operations['users.getUser'].endpoint,
		getUserByEmail: operations['users.getUserByEmail'].endpoint,
		getUserGroupMembers: operations['users.getUserGroupMembers'].endpoint,
		getUserGroupSubgroups: operations['users.getUserGroupSubgroups'].endpoint,
		getUserGroups: operations['users.getUserGroups'].endpoint,
		getUserPresence: operations['users.getUserPresence'].endpoint,
		getUserStatus: operations['users.getUserStatus'].endpoint,
		getUsers: operations['users.getUsers'].endpoint,
		muteUser: operations['users.muteUser'].endpoint,
		reactivateUser: operations['users.reactivateUser'].endpoint,
		removeAlertWords: operations['users.removeAlertWords'].endpoint,
		removeAttachment: operations['users.removeAttachment'].endpoint,
		removeProfileData: operations['users.removeProfileData'].endpoint,
		setTypingStatus: operations['users.setTypingStatus'].endpoint,
		setTypingStatusForMessageEdit:
			operations['users.setTypingStatusForMessageEdit'].endpoint,
		unmuteUser: operations['users.unmuteUser'].endpoint,
		updatePresence: operations['users.updatePresence'].endpoint,
		updateProfileData: operations['users.updateProfileData'].endpoint,
		updateSettings: operations['users.updateSettings'].endpoint,
		updateStatus: operations['users.updateStatus'].endpoint,
		updateStatusForUser: operations['users.updateStatusForUser'].endpoint,
		updateUser: operations['users.updateUser'].endpoint,
		updateUserByEmail: operations['users.updateUserByEmail'].endpoint,
		updateUserGroup: operations['users.updateUserGroup'].endpoint,
		updateUserGroupMembers: operations['users.updateUserGroupMembers'].endpoint,
		updateUserGroupSubgroups:
			operations['users.updateUserGroupSubgroups'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const zulipEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const zulipEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const zulipEndpointInputSchemas = project('input');
export const zulipEndpointOutputSchemas = project('output');
