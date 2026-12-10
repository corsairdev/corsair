import { z } from 'zod';

// ── Shared Discord API Types ───────────────────────────────────────────────────

// ── Zod Schemas for Validation ─────────────────────────────────────────────────

export const DiscordUserSchema = z.object({
	id: z.string(),
	username: z.string(),
	discriminator: z.string(),
	global_name: z.string().nullable(),
	avatar: z.string().nullable(),
	bot: z.boolean().optional(),
	system: z.boolean().optional(),
	email: z.string().nullable().optional(),
	verified: z.boolean().optional(),
	locale: z.string().optional(),
	premium_type: z.number().optional(),
	public_flags: z.number().optional(),
	flags: z.number().optional(),
});
export type DiscordUser = z.infer<typeof DiscordUserSchema>;

export const EmbedSchema = z.object({
	title: z.string().optional(),
	description: z.string().optional(),
	url: z.string().optional(),
	color: z.number().optional(),
	fields: z
		.array(
			z.object({
				name: z.string(),
				value: z.string(),
				inline: z.boolean().optional(),
			}),
		)
		.optional(),
	footer: z
		.object({ text: z.string(), icon_url: z.string().optional() })
		.optional(),
	image: z.object({ url: z.string() }).optional(),
	thumbnail: z.object({ url: z.string() }).optional(),
	author: z
		.object({
			name: z.string(),
			url: z.string().optional(),
			icon_url: z.string().optional(),
		})
		.optional(),
	timestamp: z.string().optional(),
});
export type Embed = z.infer<typeof EmbedSchema>;

export const AttachmentSchema = z.object({
	id: z.string(),
	filename: z.string(),
	description: z.string().optional(),
	content_type: z.string().optional(),
	size: z.number(),
	url: z.string(),
	proxy_url: z.string(),
	height: z.number().nullable().optional(),
	width: z.number().nullable().optional(),
});
export type Attachment = z.infer<typeof AttachmentSchema>;

export const MessageReferenceSchema = z.object({
	message_id: z.string().optional(),
	channel_id: z.string().optional(),
	guild_id: z.string().optional(),
});
export type MessageReference = z.infer<typeof MessageReferenceSchema>;

// https://discord.com/developers/docs/resources/guild#guild-member-object
export const GuildMemberSchema = z.object({
	user: DiscordUserSchema.optional(),
	nick: z.string().nullable().optional(),
	avatar: z.string().nullable().optional(),
	banner: z.string().nullable().optional(),
	roles: z.array(z.string()),
	joined_at: z.string().nullable(),
	premium_since: z.string().nullable().optional(),
	deaf: z.boolean(),
	mute: z.boolean(),
	flags: z.number(),
	pending: z.boolean().optional(),
	communication_disabled_until: z.string().nullable().optional(),
});
export type GuildMember = z.infer<typeof GuildMemberSchema>;

// https://discord.com/developers/docs/resources/channel#thread-member-object
export const ThreadMemberSchema = z.object({
	id: z.string().optional(),
	user_id: z.string().optional(),
	join_timestamp: z.string(),
	flags: z.number(),
	member: GuildMemberSchema.optional(),
});
export type ThreadMember = z.infer<typeof ThreadMemberSchema>;

// https://discord.com/developers/docs/resources/channel#overwrite-object
export const PermissionOverwriteSchema = z.object({
	id: z.string(),
	type: z.union([z.literal(0), z.literal(1)]),
	allow: z.string().nullable().optional(),
	deny: z.string().nullable().optional(),
});
export type PermissionOverwrite = z.infer<typeof PermissionOverwriteSchema>;

// https://discord.com/developers/docs/resources/channel#forum-tag-object
export const ForumTagSchema = z.object({
	id: z.string(),
	name: z.string(),
	moderated: z.boolean(),
	emoji_id: z.string().nullable(),
	emoji_name: z.string().nullable(),
});
export type ForumTag = z.infer<typeof ForumTagSchema>;

export const ChannelSchema = z.object({
	id: z.string(),
	type: z.number(),
	guild_id: z.string().optional(),
	name: z.string().nullable().optional(),
	topic: z.string().nullable().optional(),
	position: z.number().optional(),
	parent_id: z.string().nullable().optional(),
	last_message_id: z.string().nullable().optional(),
	owner_id: z.string().optional(),
	nsfw: z.boolean().optional(),
	rate_limit_per_user: z.number().optional(),
	permission_overwrites: z.array(PermissionOverwriteSchema).optional(),
	flags: z.number().optional(),
	last_pin_timestamp: z.string().nullable().optional(),
	default_auto_archive_duration: z.number().optional(),
	available_tags: z.array(ForumTagSchema).optional(),
	applied_tags: z.array(z.string()).optional(),
	message_count: z.number().optional(),
	member_count: z.number().optional(),
	total_message_sent: z.number().optional(),
	member: ThreadMemberSchema.optional(),
	thread_metadata: z
		.object({
			archived: z.boolean(),
			auto_archive_duration: z.number(),
			archive_timestamp: z.string(),
			locked: z.boolean(),
			invitable: z.boolean().optional(),
			create_timestamp: z.string().nullable().optional(),
		})
		.optional(),
});
export type Channel = z.infer<typeof ChannelSchema>;

// https://discord.com/developers/docs/resources/poll#poll-object
const PollMediaSchema = z.object({
	text: z.string().optional(),
	emoji: z
		.object({
			id: z.string().nullable().optional(),
			name: z.string().nullable().optional(),
		})
		.optional(),
});

export const PollSchema = z.object({
	question: PollMediaSchema,
	answers: z.array(
		z.object({ answer_id: z.number(), poll_media: PollMediaSchema }),
	),
	expiry: z.string().nullable(),
	allow_multiselect: z.boolean(),
	layout_type: z.number(),
	results: z
		.object({
			is_finalized: z.boolean(),
			answer_counts: z.array(
				z.object({ id: z.number(), count: z.number(), me_voted: z.boolean() }),
			),
		})
		.optional(),
});
export type Poll = z.infer<typeof PollSchema>;

// ─────────────────────────────────────────────────────────────────────────────
// Recursive type
//
// Message references itself via referenced_message?: Message | null.
// BaseSchema holds all non-recursive fields; the final schema extends it with
// the circular field via z.lazy(). The exported type is derived from the schema.
// ─────────────────────────────────────────────────────────────────────────────

const MessageBaseSchema = z.object({
	id: z.string(),
	channel_id: z.string(),
	author: DiscordUserSchema,
	content: z.string(),
	timestamp: z.string(),
	edited_timestamp: z.string().nullable(),
	tts: z.boolean(),
	mention_everyone: z.boolean(),
	mentions: z.array(DiscordUserSchema),
	mention_roles: z.array(z.string()),
	attachments: z.array(AttachmentSchema),
	embeds: z.array(EmbedSchema),
	reactions: z
		.array(
			z.object({
				count: z.number(),
				me: z.boolean(),
				emoji: z.object({ id: z.string().nullable(), name: z.string() }),
			}),
		)
		.optional(),
	pinned: z.boolean(),
	type: z.number(),
	flags: z.number().optional(),
	// Discord can return component types this plugin doesn't model, so rows stay loose here.
	components: z.array(z.object({ type: z.number() }).passthrough()).optional(),
	message_reference: MessageReferenceSchema.optional(),
	thread: ChannelSchema.optional(),
	poll: PollSchema.optional(),
	nonce: z.union([z.string(), z.number()]).optional(),
});

type MessageShape = z.infer<typeof MessageBaseSchema> & {
	referenced_message?: MessageShape | null;
};

export const MessageSchema: z.ZodType<MessageShape> = MessageBaseSchema.extend({
	referenced_message: z.lazy(() => MessageSchema.nullable().optional()),
});

export type Message = z.infer<typeof MessageSchema>;

// https://discord.com/developers/docs/topics/permissions#role-object
const RoleColorsSchema = z.object({
	primary_color: z.number(),
	secondary_color: z.number().nullable().optional(),
	tertiary_color: z.number().nullable().optional(),
});

export const RoleSchema = z.object({
	id: z.string(),
	name: z.string(),
	permissions: z.string(),
	position: z.number(),
	/** Deprecated by Discord in favour of `colors`, still returned. */
	color: z.number(),
	colors: RoleColorsSchema.optional(),
	hoist: z.boolean(),
	icon: z.string().nullable().optional(),
	unicode_emoji: z.string().nullable().optional(),
	managed: z.boolean(),
	mentionable: z.boolean(),
	tags: z
		.object({
			bot_id: z.string().optional(),
			integration_id: z.string().optional(),
			subscription_listing_id: z.string().optional(),
		})
		.passthrough()
		.optional(),
	flags: z.number().optional(),
});
export type Role = z.infer<typeof RoleSchema>;

export const GuildSchema = z.object({
	id: z.string(),
	name: z.string(),
	icon: z.string().nullable(),
	splash: z.string().nullable(),
	owner_id: z.string(),
	afk_timeout: z.number(),
	verification_level: z.number(),
	default_message_notifications: z.number(),
	explicit_content_filter: z.number(),
	roles: z.array(RoleSchema),
	features: z.array(z.string()),
	mfa_level: z.number(),
	description: z.string().nullable(),
	premium_tier: z.number(),
	premium_subscription_count: z.number().optional(),
	preferred_locale: z.string(),
	approximate_member_count: z.number().optional(),
	approximate_presence_count: z.number().optional(),
});
export type Guild = z.infer<typeof GuildSchema>;

export const PartialGuildSchema = z.object({
	id: z.string(),
	name: z.string(),
	icon: z.string().nullable(),
	owner: z.boolean(),
	permissions: z.string(),
	features: z.array(z.string()),
	approximate_member_count: z.number().optional(),
	approximate_presence_count: z.number().optional(),
});
export type PartialGuild = z.infer<typeof PartialGuildSchema>;

// ── Message Components ─────────────────────────────────────────────────────────
// https://discord.com/developers/docs/components/reference
// Buttons and select menus, sent inside action rows. The schemas check the rules
// Discord enforces with a 400, so a bad payload fails validation instead.

const ComponentEmojiSchema = z.object({
	id: z.string().optional(),
	name: z.string().optional(),
	animated: z.boolean().optional(),
});

export const ButtonStyle = {
	Primary: 1,
	Secondary: 2,
	Success: 3,
	Danger: 4,
	Link: 5,
	Premium: 6,
} as const;

const customId = z.string().min(1).max(100);

export const ButtonComponentSchema = z
	.object({
		type: z.literal(2),
		style: z.number().int().min(1).max(6),
		label: z.string().min(1).max(80).optional(),
		emoji: ComponentEmojiSchema.optional(),
		custom_id: customId.optional(),
		url: z.string().min(1).max(512).optional(),
		sku_id: z.string().min(1).optional(),
		disabled: z.boolean().optional(),
	})
	.superRefine((button, ctx) => {
		const fail = (message: string) => ctx.addIssue({ code: 'custom', message });
		if (button.style === ButtonStyle.Link) {
			if (!button.url) fail('Link buttons need a url');
			if (button.custom_id) fail('Link buttons cannot have a custom_id');
			if (button.sku_id) fail('Link buttons cannot have a sku_id');
		} else if (button.style === ButtonStyle.Premium) {
			if (!button.sku_id) fail('Premium buttons need a sku_id');
			if (button.custom_id || button.label || button.emoji || button.url) {
				fail(
					'Premium buttons take only a sku_id (no custom_id, label, emoji or url)',
				);
			}
		} else {
			if (!button.custom_id)
				fail('Buttons other than link and premium need a custom_id');
			if (button.url) fail('Only link buttons can have a url');
			if (button.sku_id) fail('Only premium buttons can have a sku_id');
		}
	});
export type ButtonComponent = z.infer<typeof ButtonComponentSchema>;

function checkValueCounts(
	select: { min_values?: number; max_values?: number },
	ctx: z.RefinementCtx,
	optionCount?: number,
) {
	// Discord defaults both to 1, so an omitted max_values still caps min_values.
	if ((select.min_values ?? 1) > (select.max_values ?? 1)) {
		ctx.addIssue({
			code: 'custom',
			message: 'min_values cannot be greater than max_values',
		});
	}
	if (optionCount !== undefined) {
		if (select.max_values !== undefined && select.max_values > optionCount) {
			ctx.addIssue({
				code: 'custom',
				message: 'max_values cannot be greater than the number of options',
			});
		}
		if (select.min_values !== undefined && select.min_values > optionCount) {
			ctx.addIssue({
				code: 'custom',
				message: 'min_values cannot be greater than the number of options',
			});
		}
	}
}

export const StringSelectComponentSchema = z
	.object({
		type: z.literal(3),
		custom_id: customId,
		options: z
			.array(
				z.object({
					label: z.string().min(1).max(100),
					value: z.string().min(1).max(100),
					description: z.string().max(100).optional(),
					emoji: ComponentEmojiSchema.optional(),
					default: z.boolean().optional(),
				}),
			)
			.min(1)
			.max(25),
		placeholder: z.string().min(1).max(150).optional(),
		min_values: z.number().int().min(0).max(25).optional(),
		max_values: z.number().int().min(1).max(25).optional(),
		disabled: z.boolean().optional(),
	})
	.superRefine((select, ctx) =>
		checkValueCounts(select, ctx, select.options.length),
	);
export type StringSelectComponent = z.infer<typeof StringSelectComponentSchema>;

// User (5), role (6), mentionable (7) and channel (8) selects: Discord fills the options.
export const AutoSelectComponentSchema = z
	.object({
		type: z.union([z.literal(5), z.literal(6), z.literal(7), z.literal(8)]),
		custom_id: customId,
		placeholder: z.string().min(1).max(150).optional(),
		min_values: z.number().int().min(0).max(25).optional(),
		max_values: z.number().int().min(1).max(25).optional(),
		// Channel selects (type 8) only.
		channel_types: z.array(z.number().int()).optional(),
		disabled: z.boolean().optional(),
	})
	.superRefine((select, ctx) => {
		if (select.channel_types && select.type !== 8) {
			ctx.addIssue({
				code: 'custom',
				message: 'channel_types is only allowed on channel selects (type 8)',
			});
		}
		checkValueCounts(select, ctx);
	});
export type AutoSelectComponent = z.infer<typeof AutoSelectComponentSchema>;

export const ActionRowSchema = z
	.object({
		type: z.literal(1),
		components: z
			.array(
				z.union([
					ButtonComponentSchema,
					StringSelectComponentSchema,
					AutoSelectComponentSchema,
				]),
			)
			.min(1)
			.max(5),
	})
	.superRefine((row, ctx) => {
		const hasSelect = row.components.some((c) => c.type !== 2);
		if (hasSelect && row.components.length > 1) {
			ctx.addIssue({
				code: 'custom',
				message: 'An action row holds up to 5 buttons or exactly 1 select menu',
			});
		}
	});
export type ActionRow = z.infer<typeof ActionRowSchema>;

export const MessageComponentsSchema = z
	.array(ActionRowSchema)
	.max(5)
	.superRefine((rows, ctx) => {
		const seen = new Set<string>();
		for (const component of rows.flatMap((row) => row.components)) {
			const id = 'custom_id' in component ? component.custom_id : undefined;
			if (!id) continue;
			if (seen.has(id)) {
				ctx.addIssue({
					code: 'custom',
					message: `custom_id "${id}" is used more than once in this message`,
				});
			}
			seen.add(id);
		}
	});

// ── Allowed Mentions ───────────────────────────────────────────────────────────
// Controls who a message actually pings. `{ parse: [] }` pings nobody even if
// the content contains <@id>, @everyone or <@&role>.

export const AllowedMentionsSchema = z
	.object({
		parse: z.array(z.enum(['roles', 'users', 'everyone'])).optional(),
		roles: z.array(z.string()).max(100).optional(),
		users: z.array(z.string()).max(100).optional(),
		replied_user: z.boolean().optional(),
	})
	.superRefine((mentions, ctx) => {
		// Discord rejects a parse type together with an explicit list of the same type.
		if (mentions.parse?.includes('users') && mentions.users) {
			ctx.addIssue({
				code: 'custom',
				message: 'Use parse: ["users"] or a users list, not both',
			});
		}
		if (mentions.parse?.includes('roles') && mentions.roles) {
			ctx.addIssue({
				code: 'custom',
				message: 'Use parse: ["roles"] or a roles list, not both',
			});
		}
	});
export type AllowedMentions = z.infer<typeof AllowedMentionsSchema>;

// ── Endpoint Input Schemas ─────────────────────────────────────────────────────

/** Discord's limit for message text. Longer text is refused, not split. */
export const DISCORD_MESSAGE_MAX_LENGTH = 2000;

const MessageContentSchema = z
	.string()
	.max(
		DISCORD_MESSAGE_MAX_LENGTH,
		'Discord messages are limited to 2000 characters; send the text as several messages or put it in an embed description',
	)
	.describe(
		'Message text, up to 2000 characters. Mentions in it ping nobody unless allowed_mentions says so.',
	);

const AllowedMentionsInputSchema = AllowedMentionsSchema.describe(
	'Who the message may ping. Defaults to { parse: [] } (nobody, not even <@id> or @everyone in the text); pass e.g. { users: ["<id>"] } to ping someone.',
);

/** SUPPRESS_EMBEDS (1 << 2) and SUPPRESS_NOTIFICATIONS (1 << 12) are the useful ones. */
const MessageFlagsSchema = z
	.number()
	.int()
	.describe(
		'Message flags bitfield: 4 hides link embeds, 4096 sends silently (no push notification)',
	);

export const MessagesSendInputSchema = z.object({
	channel_id: z.string(),
	content: MessageContentSchema.optional(),
	embeds: z.array(EmbedSchema).max(10).optional(),
	components: MessageComponentsSchema.optional(),
	allowed_mentions: AllowedMentionsInputSchema.optional(),
	tts: z.boolean().optional(),
	nonce: z.union([z.string(), z.number()]).optional(),
	flags: MessageFlagsSchema.optional(),
});
export type MessagesSendInput = z.infer<typeof MessagesSendInputSchema>;

export const MessagesReplyInputSchema = z.object({
	channel_id: z.string(),
	message_id: z.string(),
	content: MessageContentSchema.optional(),
	embeds: z.array(EmbedSchema).max(10).optional(),
	components: MessageComponentsSchema.optional(),
	allowed_mentions: AllowedMentionsSchema.describe(
		'Who the reply may ping. Defaults to { parse: [], replied_user: true }: only the author of the message replied to.',
	).optional(),
	fail_if_not_exists: z.boolean().optional(),
	flags: MessageFlagsSchema.optional(),
});
export type MessagesReplyInput = z.infer<typeof MessagesReplyInputSchema>;

export const MessagesGetInputSchema = z.object({
	channel_id: z.string(),
	message_id: z.string(),
});
export type MessagesGetInput = z.infer<typeof MessagesGetInputSchema>;

export const MessagesListInputSchema = z.object({
	channel_id: z.string(),
	limit: z.number().int().min(1).max(100).optional(),
	before: z.string().optional(),
	after: z.string().optional(),
	around: z.string().optional(),
});
export type MessagesListInput = z.infer<typeof MessagesListInputSchema>;

export const MessagesEditInputSchema = z.object({
	channel_id: z.string(),
	message_id: z.string(),
	content: MessageContentSchema.optional(),
	embeds: z.array(EmbedSchema).max(10).optional(),
	components: MessageComponentsSchema.optional(),
	allowed_mentions: AllowedMentionsInputSchema.optional(),
});
export type MessagesEditInput = z.infer<typeof MessagesEditInputSchema>;

export const MessagesDeleteInputSchema = z.object({
	channel_id: z.string(),
	message_id: z.string(),
});
export type MessagesDeleteInput = z.infer<typeof MessagesDeleteInputSchema>;

// ── Interactions ───────────────────────────────────────────────────────────────
// Answering a slash command, button, select or modal after the first reply.
// The interaction's token (from the interaction event) authorizes these for
// 15 minutes; no bot token is sent.

const InteractionRefFields = {
	application_id: z
		.string()
		.min(1)
		.describe("The interaction's application_id, from the interaction event"),
	token: z
		.string()
		.min(1)
		.describe(
			"The interaction's token, from the interaction event. It works for 15 minutes after the interaction",
		),
};

export const InteractionsEditOriginalInputSchema = z.object({
	...InteractionRefFields,
	content: MessageContentSchema.optional(),
	embeds: z.array(EmbedSchema).max(10).optional(),
	components: MessageComponentsSchema.optional(),
	allowed_mentions: AllowedMentionsInputSchema.optional(),
});
export type InteractionsEditOriginalInput = z.infer<
	typeof InteractionsEditOriginalInputSchema
>;

export const InteractionsFollowUpInputSchema = z.object({
	...InteractionRefFields,
	content: MessageContentSchema.optional(),
	embeds: z.array(EmbedSchema).max(10).optional(),
	components: MessageComponentsSchema.optional(),
	allowed_mentions: AllowedMentionsInputSchema.optional(),
	tts: z.boolean().optional(),
	flags: z
		.number()
		.int()
		.describe(
			'Message flags bitfield: 64 shows the message only to the person who used the command, 4 hides link embeds, 4096 sends silently',
		)
		.optional(),
});
export type InteractionsFollowUpInput = z.infer<
	typeof InteractionsFollowUpInputSchema
>;

const AutoArchiveDurationSchema = z.union([
	z.literal(60),
	z.literal(1440),
	z.literal(4320),
	z.literal(10080),
]);

export const ThreadsCreateInputSchema = z.object({
	channel_id: z.string(),
	name: z.string(),
	auto_archive_duration: AutoArchiveDurationSchema.optional(),
	type: z.number().optional(),
	invitable: z.boolean().optional(),
});
export type ThreadsCreateInput = z.infer<typeof ThreadsCreateInputSchema>;

export const ThreadsCreateFromMessageInputSchema = z.object({
	channel_id: z.string(),
	message_id: z.string(),
	name: z.string(),
	auto_archive_duration: AutoArchiveDurationSchema.optional(),
});
export type ThreadsCreateFromMessageInput = z.infer<
	typeof ThreadsCreateFromMessageInputSchema
>;

export const ReactionsAddInputSchema = z.object({
	channel_id: z.string(),
	message_id: z.string(),
	emoji: z.string(),
});
export type ReactionsAddInput = z.infer<typeof ReactionsAddInputSchema>;

export const ReactionsRemoveInputSchema = z.object({
	channel_id: z.string(),
	message_id: z.string(),
	emoji: z.string(),
});
export type ReactionsRemoveInput = z.infer<typeof ReactionsRemoveInputSchema>;

export const ReactionsListInputSchema = z.object({
	channel_id: z.string(),
	message_id: z.string(),
	emoji: z.string(),
	limit: z.number().optional(),
	after: z.string().optional(),
});
export type ReactionsListInput = z.infer<typeof ReactionsListInputSchema>;

export const GuildsListInputSchema = z.object({
	before: z.string().optional(),
	after: z.string().optional(),
	limit: z.number().optional(),
	with_counts: z.boolean().optional(),
});
export type GuildsListInput = z.infer<typeof GuildsListInputSchema>;

export const GuildsGetInputSchema = z.object({
	guild_id: z.string(),
	with_counts: z.boolean().optional(),
});
export type GuildsGetInput = z.infer<typeof GuildsGetInputSchema>;

export const ChannelsListInputSchema = z.object({
	guild_id: z.string(),
});
export type ChannelsListInput = z.infer<typeof ChannelsListInputSchema>;

export const MembersListInputSchema = z.object({
	guild_id: z.string(),
	limit: z.number().optional(),
	after: z.string().optional(),
});
export type MembersListInput = z.infer<typeof MembersListInputSchema>;

export const MembersGetInputSchema = z.object({
	guild_id: z.string(),
	user_id: z.string(),
});
export type MembersGetInput = z.infer<typeof MembersGetInputSchema>;

// ── Messages: bulk delete, crosspost, search, pins ────────────────────────────

export const MessagesBulkDeleteInputSchema = z.object({
	channel_id: z.string(),
	messages: z
		.array(z.string())
		.min(2)
		.max(100)
		.refine((ids) => new Set(ids).size === ids.length, {
			message: 'Message ids must not repeat',
		})
		.describe('2-100 message ids, none older than 2 weeks'),
});
export type MessagesBulkDeleteInput = z.infer<
	typeof MessagesBulkDeleteInputSchema
>;

export const MessagesCrosspostInputSchema = z.object({
	channel_id: z.string().describe('The announcement channel'),
	message_id: z.string(),
});
export type MessagesCrosspostInput = z.infer<
	typeof MessagesCrosspostInputSchema
>;

const negatable = <T extends string>(values: readonly T[]) =>
	z.enum([...values, ...values.map((v) => `-${v}` as `-${T}`)] as [
		string,
		...string[],
	]);

export const MessagesSearchInputSchema = z.object({
	guild_id: z.string(),
	content: z.string().max(1024).optional(),
	channel_id: z
		.array(z.string())
		.max(500)
		.optional()
		.describe('Only messages in these channels'),
	author_id: z.array(z.string()).max(100).optional(),
	author_type: z
		.array(negatable(['user', 'bot', 'webhook'] as const))
		.optional()
		.describe('user, bot or webhook; prefix with - to exclude'),
	mentions: z
		.array(z.string())
		.max(100)
		.optional()
		.describe('Only messages that mention these user ids'),
	has: z
		.array(
			negatable([
				'image',
				'sound',
				'video',
				'file',
				'sticker',
				'embed',
				'link',
				'poll',
				'snapshot',
			] as const),
		)
		.optional()
		.describe('Only messages that have these things; prefix with - to exclude'),
	pinned: z.boolean().optional(),
	min_id: z.string().optional().describe('Only messages after this message id'),
	max_id: z
		.string()
		.optional()
		.describe('Only messages before this message id'),
	limit: z.number().int().min(1).max(25).optional(),
	offset: z.number().int().min(0).max(9975).optional(),
	sort_by: z.enum(['timestamp', 'relevance']).optional(),
	sort_order: z.enum(['asc', 'desc']).optional(),
	include_nsfw: z.boolean().optional(),
});
export type MessagesSearchInput = z.infer<typeof MessagesSearchInputSchema>;

export const MessagesListPinsInputSchema = z.object({
	channel_id: z.string(),
	before: z
		.string()
		.optional()
		.describe(
			'ISO8601 timestamp: pins made before it. For the next page pass the last item pinned_at.',
		),
	limit: z.number().int().min(1).max(50).optional(),
});
export type MessagesListPinsInput = z.infer<typeof MessagesListPinsInputSchema>;

export const MessagesPinInputSchema = z.object({
	channel_id: z.string(),
	message_id: z.string(),
});
export type MessagesPinInput = z.infer<typeof MessagesPinInputSchema>;
export type MessagesUnpinInput = MessagesPinInput;

// ── Polls ──────────────────────────────────────────────────────────────────────
// https://discord.com/developers/docs/resources/poll#poll-create-request-object

export const PollCreateRequestSchema = z.object({
	question: z.object({ text: z.string().min(1).max(300) }),
	answers: z
		.array(
			z.object({
				poll_media: z.object({
					text: z.string().min(1).max(55),
					emoji: z
						.object({ id: z.string().optional(), name: z.string().optional() })
						.optional()
						.describe(
							'{ name: "🍕" } for a standard emoji, { id } for a custom one',
						),
				}),
			}),
		)
		.min(1)
		.max(10),
	duration: z
		.number()
		.int()
		.min(1)
		.max(768)
		.optional()
		.describe('Hours the poll stays open, up to 768 (32 days). Defaults to 24'),
	allow_multiselect: z.boolean().optional(),
	layout_type: z.literal(1).optional(),
});
export type PollCreateRequest = z.infer<typeof PollCreateRequestSchema>;

export const PollsSendInputSchema = z.object({
	channel_id: z.string(),
	poll: PollCreateRequestSchema,
	content: MessageContentSchema.optional(),
	allowed_mentions: AllowedMentionsInputSchema.optional(),
});
export type PollsSendInput = z.infer<typeof PollsSendInputSchema>;

export const PollsEndInputSchema = z.object({
	channel_id: z.string(),
	message_id: z.string().describe('The message that holds the poll'),
});
export type PollsEndInput = z.infer<typeof PollsEndInputSchema>;

export const PollsListVotersInputSchema = z.object({
	channel_id: z.string(),
	message_id: z.string(),
	answer_id: z.number().int().min(1),
	after: z.string().optional().describe('User id: voters after this one'),
	limit: z.number().int().min(1).max(100).optional(),
});
export type PollsListVotersInput = z.infer<typeof PollsListVotersInputSchema>;

// ── Channels ───────────────────────────────────────────────────────────────────

export const ChannelsGetInputSchema = z.object({ channel_id: z.string() });
export type ChannelsGetInput = z.infer<typeof ChannelsGetInputSchema>;

const ForumTagInputSchema = z.object({
	name: z.string().max(20),
	moderated: z.boolean().optional(),
	emoji_id: z.string().nullable().optional(),
	emoji_name: z.string().nullable().optional(),
});

/**
 * On modify, `available_tags` replaces the whole list. A tag sent with its
 * `id` (from channels.get) is updated in place, so posts keep it; one sent
 * without an id is created as a new tag, and any tag left out is removed.
 */
const ForumTagModifySchema = ForumTagInputSchema.extend({
	id: z
		.string()
		.optional()
		.describe(
			'Id of an existing tag to keep or rename; leave out for a new tag',
		),
});

export const ChannelsCreateInputSchema = z.object({
	guild_id: z.string(),
	name: z.string().min(1).max(100),
	type: z
		.number()
		.int()
		.optional()
		.describe(
			'0 text (default), 2 voice, 4 category, 5 announcement, 13 stage, 15 forum, 16 media',
		),
	topic: z.string().max(1024).optional(),
	parent_id: z.string().optional().describe('Category to put the channel in'),
	position: z.number().int().optional(),
	nsfw: z.boolean().optional(),
	rate_limit_per_user: z.number().int().min(0).max(21600).optional(),
	permission_overwrites: z.array(PermissionOverwriteSchema).optional(),
	default_auto_archive_duration: z.number().int().optional(),
	available_tags: z.array(ForumTagInputSchema).max(20).optional(),
	bitrate: z.number().int().min(8000).optional(),
	user_limit: z.number().int().min(0).optional(),
});
export type ChannelsCreateInput = z.infer<typeof ChannelsCreateInputSchema>;

export const ChannelsModifyInputSchema = z.object({
	channel_id: z.string(),
	name: z.string().min(1).max(100).optional(),
	topic: z.string().max(4096).nullable().optional(),
	position: z.number().int().nullable().optional(),
	nsfw: z.boolean().nullable().optional(),
	rate_limit_per_user: z.number().int().min(0).max(21600).nullable().optional(),
	parent_id: z.string().nullable().optional(),
	permission_overwrites: z
		.array(PermissionOverwriteSchema)
		.nullable()
		.optional(),
	default_auto_archive_duration: z.number().int().nullable().optional(),
	available_tags: z
		.array(ForumTagModifySchema)
		.max(20)
		.optional()
		.describe(
			'Replaces the whole tag list: send every tag to keep, with its id; tags left out are removed',
		),
	flags: z.number().int().optional(),
});
export type ChannelsModifyInput = z.infer<typeof ChannelsModifyInputSchema>;

export const ChannelsDeleteInputSchema = z.object({ channel_id: z.string() });
export type ChannelsDeleteInput = z.infer<typeof ChannelsDeleteInputSchema>;

// ── Threads ────────────────────────────────────────────────────────────────────

export const ThreadsCreateForumPostInputSchema = z.object({
	channel_id: z.string().describe('The forum or media channel'),
	name: z.string().min(1).max(100),
	message: z
		.object({
			content: MessageContentSchema.optional(),
			embeds: z.array(EmbedSchema).max(10).optional(),
			components: MessageComponentsSchema.optional(),
			allowed_mentions: AllowedMentionsInputSchema.optional(),
			sticker_ids: z.array(z.string()).max(3).optional(),
			flags: MessageFlagsSchema.optional(),
		})
		.describe('The first message of the post'),
	applied_tags: z
		.array(z.string())
		.max(5)
		.optional()
		.describe('Tag ids from the channel available_tags (channels.get)'),
	auto_archive_duration: AutoArchiveDurationSchema.optional(),
	rate_limit_per_user: z.number().int().min(0).max(21600).nullable().optional(),
});
export type ThreadsCreateForumPostInput = z.infer<
	typeof ThreadsCreateForumPostInputSchema
>;

export const ThreadsJoinInputSchema = z.object({ channel_id: z.string() });
export type ThreadsJoinInput = z.infer<typeof ThreadsJoinInputSchema>;
export type ThreadsLeaveInput = ThreadsJoinInput;

export const ThreadsMemberInputSchema = z.object({
	channel_id: z.string().describe('The thread'),
	user_id: z.string(),
});
export type ThreadsAddMemberInput = z.infer<typeof ThreadsMemberInputSchema>;
export type ThreadsRemoveMemberInput = ThreadsAddMemberInput;

export const ThreadsListMembersInputSchema = z.object({
	channel_id: z.string(),
	with_member: z
		.boolean()
		.optional()
		.describe(
			'Include each guild member; also turns on paging with after/limit',
		),
	after: z.string().optional().describe('User id: members after this one'),
	limit: z.number().int().min(1).max(100).optional(),
});
export type ThreadsListMembersInput = z.infer<
	typeof ThreadsListMembersInputSchema
>;

export const ThreadsModifyInputSchema = z.object({
	channel_id: z.string().describe('The thread'),
	name: z.string().min(1).max(100).optional(),
	archived: z.boolean().optional(),
	locked: z.boolean().optional(),
	auto_archive_duration: AutoArchiveDurationSchema.optional(),
	invitable: z.boolean().optional(),
	rate_limit_per_user: z.number().int().min(0).max(21600).nullable().optional(),
	applied_tags: z.array(z.string()).max(5).optional(),
	flags: z.number().int().optional(),
});
export type ThreadsModifyInput = z.infer<typeof ThreadsModifyInputSchema>;

export const ThreadsListActiveInputSchema = z.object({ guild_id: z.string() });
export type ThreadsListActiveInput = z.infer<
	typeof ThreadsListActiveInputSchema
>;

export const ThreadsListArchivedInputSchema = z.object({
	channel_id: z.string().describe('The parent channel'),
	before: z
		.string()
		.optional()
		.describe(
			'ISO8601 timestamp: threads archived before it. For the next page pass the last thread thread_metadata.archive_timestamp.',
		),
	limit: z.number().int().min(1).optional(),
});
export type ThreadsListArchivedInput = z.infer<
	typeof ThreadsListArchivedInputSchema
>;

// ── Members ────────────────────────────────────────────────────────────────────

export const MembersSearchInputSchema = z.object({
	guild_id: z.string(),
	query: z.string().min(1).describe('Start of a username or nickname'),
	limit: z.number().int().min(1).max(1000).optional(),
});
export type MembersSearchInput = z.infer<typeof MembersSearchInputSchema>;

export const MembersRoleInputSchema = z.object({
	guild_id: z.string(),
	user_id: z.string(),
	role_id: z.string(),
});
export type MembersAddRoleInput = z.infer<typeof MembersRoleInputSchema>;
export type MembersRemoveRoleInput = MembersAddRoleInput;

/** Discord refuses a timeout more than 28 days ahead. */
export const MAX_TIMEOUT_MS = 28 * 24 * 60 * 60 * 1000;

export const MembersTimeoutInputSchema = z.object({
	guild_id: z.string(),
	user_id: z.string(),
	communication_disabled_until: z
		.string()
		.nullable()
		.describe(
			'ISO8601 time the timeout ends, at most 28 days ahead; null lifts a timeout',
		),
});
export type MembersTimeoutInput = z.infer<typeof MembersTimeoutInputSchema>;

export const MembersKickInputSchema = z.object({
	guild_id: z.string(),
	user_id: z.string(),
});
export type MembersKickInput = z.infer<typeof MembersKickInputSchema>;

export const MembersBanInputSchema = z.object({
	guild_id: z.string(),
	user_id: z.string(),
	delete_message_seconds: z
		.number()
		.int()
		.min(0)
		.max(604800)
		.optional()
		.describe(
			"Also delete the user's messages from this many seconds back (up to 7 days)",
		),
});
export type MembersBanInput = z.infer<typeof MembersBanInputSchema>;

// ── Roles ──────────────────────────────────────────────────────────────────────

export const RolesListInputSchema = z.object({ guild_id: z.string() });
export type RolesListInput = z.infer<typeof RolesListInputSchema>;

const RoleFieldsSchema = {
	name: z.string().max(100).optional(),
	permissions: z
		.string()
		.optional()
		.describe('Permission bitfield as a decimal string'),
	colors: RoleColorsSchema.optional(),
	hoist: z.boolean().optional(),
	mentionable: z.boolean().optional(),
	unicode_emoji: z.string().nullable().optional(),
};

export const RolesCreateInputSchema = z.object({
	guild_id: z.string(),
	...RoleFieldsSchema,
});
export type RolesCreateInput = z.infer<typeof RolesCreateInputSchema>;

export const RolesModifyInputSchema = z.object({
	guild_id: z.string(),
	role_id: z.string(),
	...RoleFieldsSchema,
});
export type RolesModifyInput = z.infer<typeof RolesModifyInputSchema>;

// ── Scheduled events ───────────────────────────────────────────────────────────
// https://discord.com/developers/docs/resources/guild-scheduled-event

export const ScheduledEventSchema = z.object({
	id: z.string(),
	guild_id: z.string(),
	channel_id: z.string().nullable(),
	creator_id: z.string().nullable().optional(),
	name: z.string(),
	description: z.string().nullable().optional(),
	scheduled_start_time: z.string(),
	scheduled_end_time: z.string().nullable(),
	privacy_level: z.number(),
	status: z.number(),
	entity_type: z.number(),
	entity_id: z.string().nullable(),
	entity_metadata: z
		.object({ location: z.string().optional() })
		.nullable()
		.optional(),
	creator: DiscordUserSchema.optional(),
	user_count: z.number().optional(),
	image: z.string().nullable().optional(),
	recurrence_rule: z.record(z.string(), z.unknown()).nullable().optional(),
});
export type ScheduledEvent = z.infer<typeof ScheduledEventSchema>;

const EntityTypeSchema = z
	.union([z.literal(1), z.literal(2), z.literal(3)])
	.describe(
		'1 stage channel, 2 voice channel, 3 external (somewhere else; needs entity_metadata.location and scheduled_end_time)',
	);

export const ScheduledEventsListInputSchema = z.object({
	guild_id: z.string(),
	with_user_count: z.boolean().optional(),
});
export type ScheduledEventsListInput = z.infer<
	typeof ScheduledEventsListInputSchema
>;

export const ScheduledEventsGetInputSchema = z.object({
	guild_id: z.string(),
	event_id: z.string(),
	with_user_count: z.boolean().optional(),
});
export type ScheduledEventsGetInput = z.infer<
	typeof ScheduledEventsGetInputSchema
>;

export const ScheduledEventsCreateInputSchema = z.object({
	guild_id: z.string(),
	name: z.string().min(1).max(100),
	entity_type: EntityTypeSchema,
	scheduled_start_time: z.string().describe('ISO8601'),
	scheduled_end_time: z
		.string()
		.optional()
		.describe('ISO8601; required for external events'),
	channel_id: z
		.string()
		.optional()
		.describe('Stage or voice channel; leave out for external events'),
	entity_metadata: z
		.object({ location: z.string().min(1).max(100) })
		.optional()
		.describe('Where an external event happens'),
	description: z.string().max(1000).optional(),
	privacy_level: z
		.literal(2)
		.optional()
		.describe('2 (guild only) is the only level; sent for you'),
});
export type ScheduledEventsCreateInput = z.infer<
	typeof ScheduledEventsCreateInputSchema
>;

export const ScheduledEventsModifyInputSchema = z.object({
	guild_id: z.string(),
	event_id: z.string(),
	name: z.string().min(1).max(100).optional(),
	description: z.string().max(1000).nullable().optional(),
	scheduled_start_time: z.string().optional(),
	scheduled_end_time: z.string().optional(),
	entity_type: EntityTypeSchema.optional(),
	channel_id: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Stage or voice channel. To turn the event into an external one (entity_type 3), send channel_id: null together with entity_metadata.location and scheduled_end_time',
		),
	entity_metadata: z
		.object({ location: z.string().min(1).max(100) })
		.nullable()
		.optional()
		.describe('Where an external event happens'),
	status: z
		.literal(2)
		.optional()
		.describe(
			'2 starts a scheduled event now. To end or cancel an event use scheduledEvents.end or scheduledEvents.cancel',
		),
});
export type ScheduledEventsModifyInput = z.infer<
	typeof ScheduledEventsModifyInputSchema
>;

/** Ends an active event (status 3) or cancels a scheduled one (status 4). */
export const ScheduledEventsFinishInputSchema = z.object({
	guild_id: z.string(),
	event_id: z.string(),
});
export type ScheduledEventsEndInput = z.infer<
	typeof ScheduledEventsFinishInputSchema
>;
export type ScheduledEventsCancelInput = ScheduledEventsEndInput;

export const ScheduledEventsDeleteInputSchema = z.object({
	guild_id: z.string(),
	event_id: z.string(),
});
export type ScheduledEventsDeleteInput = z.infer<
	typeof ScheduledEventsDeleteInputSchema
>;

// ── Invites ────────────────────────────────────────────────────────────────────
// https://discord.com/developers/docs/resources/invite#invite-object

export const InviteSchema = z.object({
	type: z.number(),
	code: z.string(),
	guild: z
		.object({ id: z.string(), name: z.string().optional() })
		.passthrough()
		.optional(),
	channel: z
		.object({
			id: z.string(),
			name: z.string().nullable().optional(),
			type: z.number(),
		})
		.passthrough()
		.nullable(),
	inviter: DiscordUserSchema.optional(),
	target_type: z.number().optional(),
	expires_at: z.string().nullable().optional(),
	flags: z.number().optional(),
	uses: z.number().optional(),
	max_uses: z.number().optional(),
	max_age: z.number().optional(),
	temporary: z.boolean().optional(),
	created_at: z.string().optional(),
});
export type Invite = z.infer<typeof InviteSchema>;

export const InvitesCreateInputSchema = z.object({
	channel_id: z.string(),
	max_age: z
		.number()
		.int()
		.min(0)
		.max(604800)
		.optional()
		.describe(
			'Seconds until it expires, 0 for never. Defaults to 86400 (24 hours)',
		),
	max_uses: z.number().int().min(0).max(100).optional(),
	temporary: z.boolean().optional(),
	unique: z.boolean().optional(),
});
export type InvitesCreateInput = z.infer<typeof InvitesCreateInputSchema>;

export const InvitesListInputSchema = z.object({ guild_id: z.string() });
export type InvitesListInput = z.infer<typeof InvitesListInputSchema>;

// ── Emojis, stickers, audit log ────────────────────────────────────────────────

export const EmojiSchema = z.object({
	id: z.string().nullable(),
	name: z.string().nullable(),
	roles: z.array(z.string()).optional(),
	user: DiscordUserSchema.optional(),
	require_colons: z.boolean().optional(),
	managed: z.boolean().optional(),
	animated: z.boolean().optional(),
	available: z.boolean().optional(),
});
export type Emoji = z.infer<typeof EmojiSchema>;

export const StickerSchema = z.object({
	id: z.string(),
	pack_id: z.string().optional(),
	name: z.string(),
	description: z.string().nullable(),
	tags: z.string(),
	type: z.number(),
	format_type: z.number(),
	available: z.boolean().optional(),
	guild_id: z.string().optional(),
	user: DiscordUserSchema.optional(),
	sort_value: z.number().optional(),
});
export type Sticker = z.infer<typeof StickerSchema>;

export const GuildAssetsListInputSchema = z.object({ guild_id: z.string() });
export type EmojisListInput = z.infer<typeof GuildAssetsListInputSchema>;
export type StickersListInput = EmojisListInput;

export const AuditLogEntrySchema = z.object({
	id: z.string(),
	target_id: z.string().nullable(),
	user_id: z.string().nullable(),
	action_type: z.number(),
	changes: z
		.array(
			z.object({
				key: z.string(),
				new_value: z.unknown().optional(),
				old_value: z.unknown().optional(),
			}),
		)
		.optional(),
	options: z.record(z.string(), z.unknown()).optional(),
	reason: z.string().optional(),
});
export type AuditLogEntry = z.infer<typeof AuditLogEntrySchema>;

const LooseObjectSchema = z.record(z.string(), z.unknown());

export const AuditLogSchema = z.object({
	audit_log_entries: z.array(AuditLogEntrySchema),
	users: z.array(DiscordUserSchema),
	threads: z.array(ChannelSchema),
	guild_scheduled_events: z.array(ScheduledEventSchema),
	application_commands: z.array(LooseObjectSchema),
	auto_moderation_rules: z.array(LooseObjectSchema),
	integrations: z.array(LooseObjectSchema),
	webhooks: z.array(LooseObjectSchema),
});
export type AuditLog = z.infer<typeof AuditLogSchema>;

export const AuditLogListInputSchema = z.object({
	guild_id: z.string(),
	user_id: z.string().optional().describe('Entries by this user'),
	action_type: z
		.number()
		.int()
		.optional()
		.describe('Audit log event type, e.g. 72 message delete, 22 ban add'),
	before: z
		.string()
		.optional()
		.describe(
			'Entry id: entries older than this, newest first (also the order with no cursor)',
		),
	after: z
		.string()
		.optional()
		.describe('Entry id: entries newer than this, oldest first'),
	limit: z.number().int().min(1).max(100).optional(),
});
export type AuditLogListInput = z.infer<typeof AuditLogListInputSchema>;

// ── List responses ─────────────────────────────────────────────────────────────

export const MessagePinSchema = z.object({
	pinned_at: z.string(),
	message: MessageSchema,
});
export const PinsListSchema = z.object({
	items: z.array(MessagePinSchema),
	has_more: z.boolean(),
});
export type PinsList = z.infer<typeof PinsListSchema>;

export const MessageSearchResultSchema = z.object({
	doing_deep_historical_index: z.boolean(),
	documents_indexed: z.number().optional(),
	total_results: z.number(),
	messages: z
		.array(z.array(MessageSchema))
		.describe(
			'One inner array per hit (Discord no longer sends context messages)',
		),
	threads: z.array(ChannelSchema).optional(),
	members: z.array(ThreadMemberSchema).optional(),
});
export type MessageSearchResult = z.infer<typeof MessageSearchResultSchema>;

export const ThreadListSchema = z.object({
	threads: z.array(ChannelSchema),
	members: z.array(ThreadMemberSchema),
	has_more: z.boolean().optional(),
});
export type ThreadList = z.infer<typeof ThreadListSchema>;

export const ForumPostSchema = ChannelSchema.extend({
	message: MessageSchema.optional(),
});
export type ForumPost = z.infer<typeof ForumPostSchema>;

// ── Shared response schemas ────────────────────────────────────────────────────

export const SuccessResponseSchema = z.object({ success: z.literal(true) });
export type SuccessResponse = z.infer<typeof SuccessResponseSchema>;

// ── Endpoint Input/Output Schema Maps ─────────────────────────────────────────

export const DiscordEndpointInputSchemas = {
	messagesSend: MessagesSendInputSchema,
	messagesReply: MessagesReplyInputSchema,
	messagesGet: MessagesGetInputSchema,
	messagesList: MessagesListInputSchema,
	messagesEdit: MessagesEditInputSchema,
	messagesDelete: MessagesDeleteInputSchema,
	threadsCreate: ThreadsCreateInputSchema,
	threadsCreateFromMessage: ThreadsCreateFromMessageInputSchema,
	reactionsAdd: ReactionsAddInputSchema,
	reactionsRemove: ReactionsRemoveInputSchema,
	reactionsList: ReactionsListInputSchema,
	guildsList: GuildsListInputSchema,
	guildsGet: GuildsGetInputSchema,
	channelsList: ChannelsListInputSchema,
	membersList: MembersListInputSchema,
	membersGet: MembersGetInputSchema,
	messagesBulkDelete: MessagesBulkDeleteInputSchema,
	messagesCrosspost: MessagesCrosspostInputSchema,
	messagesSearch: MessagesSearchInputSchema,
	messagesListPins: MessagesListPinsInputSchema,
	messagesPin: MessagesPinInputSchema,
	messagesUnpin: MessagesPinInputSchema,
	pollsSend: PollsSendInputSchema,
	pollsEnd: PollsEndInputSchema,
	pollsListVoters: PollsListVotersInputSchema,
	channelsGet: ChannelsGetInputSchema,
	channelsCreate: ChannelsCreateInputSchema,
	channelsModify: ChannelsModifyInputSchema,
	channelsDelete: ChannelsDeleteInputSchema,
	threadsCreateForumPost: ThreadsCreateForumPostInputSchema,
	threadsJoin: ThreadsJoinInputSchema,
	threadsLeave: ThreadsJoinInputSchema,
	threadsAddMember: ThreadsMemberInputSchema,
	threadsRemoveMember: ThreadsMemberInputSchema,
	threadsListMembers: ThreadsListMembersInputSchema,
	threadsModify: ThreadsModifyInputSchema,
	threadsListActive: ThreadsListActiveInputSchema,
	threadsListPublicArchived: ThreadsListArchivedInputSchema,
	threadsListPrivateArchived: ThreadsListArchivedInputSchema,
	membersSearch: MembersSearchInputSchema,
	membersAddRole: MembersRoleInputSchema,
	membersRemoveRole: MembersRoleInputSchema,
	membersTimeout: MembersTimeoutInputSchema,
	membersKick: MembersKickInputSchema,
	membersBan: MembersBanInputSchema,
	rolesList: RolesListInputSchema,
	rolesCreate: RolesCreateInputSchema,
	rolesModify: RolesModifyInputSchema,
	scheduledEventsList: ScheduledEventsListInputSchema,
	scheduledEventsGet: ScheduledEventsGetInputSchema,
	scheduledEventsCreate: ScheduledEventsCreateInputSchema,
	scheduledEventsModify: ScheduledEventsModifyInputSchema,
	scheduledEventsDelete: ScheduledEventsDeleteInputSchema,
	scheduledEventsEnd: ScheduledEventsFinishInputSchema,
	scheduledEventsCancel: ScheduledEventsFinishInputSchema,
	invitesCreate: InvitesCreateInputSchema,
	invitesList: InvitesListInputSchema,
	emojisList: GuildAssetsListInputSchema,
	stickersList: GuildAssetsListInputSchema,
	auditLogList: AuditLogListInputSchema,
	interactionsEditOriginal: InteractionsEditOriginalInputSchema,
	interactionsFollowUp: InteractionsFollowUpInputSchema,
} as const;

export type DiscordEndpointInputs = {
	[K in keyof typeof DiscordEndpointInputSchemas]: z.infer<
		(typeof DiscordEndpointInputSchemas)[K]
	>;
};

export const DiscordEndpointOutputSchemas = {
	messagesSend: MessageSchema,
	messagesReply: MessageSchema,
	messagesGet: MessageSchema,
	messagesList: z.array(MessageSchema),
	messagesEdit: MessageSchema,
	messagesDelete: SuccessResponseSchema,
	threadsCreate: ChannelSchema,
	threadsCreateFromMessage: ChannelSchema,
	reactionsAdd: SuccessResponseSchema,
	reactionsRemove: SuccessResponseSchema,
	reactionsList: z.array(DiscordUserSchema),
	guildsList: z.array(PartialGuildSchema),
	guildsGet: GuildSchema,
	channelsList: z.array(ChannelSchema),
	membersList: z.array(GuildMemberSchema),
	membersGet: GuildMemberSchema,
	messagesBulkDelete: SuccessResponseSchema,
	messagesCrosspost: MessageSchema,
	messagesSearch: MessageSearchResultSchema,
	messagesListPins: PinsListSchema,
	messagesPin: SuccessResponseSchema,
	messagesUnpin: SuccessResponseSchema,
	pollsSend: MessageSchema,
	pollsEnd: MessageSchema,
	pollsListVoters: z.object({ users: z.array(DiscordUserSchema) }),
	channelsGet: ChannelSchema,
	channelsCreate: ChannelSchema,
	channelsModify: ChannelSchema,
	channelsDelete: ChannelSchema,
	threadsCreateForumPost: ForumPostSchema,
	threadsJoin: SuccessResponseSchema,
	threadsLeave: SuccessResponseSchema,
	threadsAddMember: SuccessResponseSchema,
	threadsRemoveMember: SuccessResponseSchema,
	threadsListMembers: z.array(ThreadMemberSchema),
	threadsModify: ChannelSchema,
	threadsListActive: ThreadListSchema,
	threadsListPublicArchived: ThreadListSchema,
	threadsListPrivateArchived: ThreadListSchema,
	membersSearch: z.array(GuildMemberSchema),
	membersAddRole: SuccessResponseSchema,
	membersRemoveRole: SuccessResponseSchema,
	membersTimeout: GuildMemberSchema,
	membersKick: SuccessResponseSchema,
	membersBan: SuccessResponseSchema,
	rolesList: z.array(RoleSchema),
	rolesCreate: RoleSchema,
	rolesModify: RoleSchema,
	scheduledEventsList: z.array(ScheduledEventSchema),
	scheduledEventsGet: ScheduledEventSchema,
	scheduledEventsCreate: ScheduledEventSchema,
	scheduledEventsModify: ScheduledEventSchema,
	scheduledEventsDelete: SuccessResponseSchema,
	scheduledEventsEnd: ScheduledEventSchema,
	scheduledEventsCancel: ScheduledEventSchema,
	invitesCreate: InviteSchema,
	invitesList: z.array(InviteSchema),
	emojisList: z.array(EmojiSchema),
	stickersList: z.array(StickerSchema),
	auditLogList: AuditLogSchema,
	interactionsEditOriginal: MessageSchema,
	interactionsFollowUp: MessageSchema,
} as const;

export type DiscordEndpointOutputs = {
	[K in keyof typeof DiscordEndpointOutputSchemas]: z.infer<
		(typeof DiscordEndpointOutputSchemas)[K]
	>;
};
