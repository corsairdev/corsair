// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const telegramOperations: Record<string, () => unknown> = {
	'telegram.getChannel': () => ({
		vendorId: 'telegram.channel.get',
		method: 'GET',
		path: '/v1/telegram/channels/{handle}',
		fields: [['handle', 'path', 'handle']],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Telegram public username (channel or group), with or without leading @.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'Whether the channel or group was found, restricted, or not found.',
				},
				entity: {
					type: 'object',
					nullable: true,
					description:
						'Entity data when lookupStatus is `found`; null when `not_found` or `restricted`.',
					properties: {
						entityType: {
							type: 'string',
							enum: ['channel', 'group', 'user_or_bot', 'unknown'],
						},
						title: { type: 'string', nullable: true },
						description: {
							type: 'string',
							nullable: true,
							description:
								'Bio/description text. Line breaks are preserved when Telegram renders them on the public page.',
						},
						subscriberCount: {
							type: 'integer',
							nullable: true,
							description:
								"Subscriber count for broadcast channels from Telegram's public page at t.me/{handle}. Null for groups and other entity types.",
						},
						memberCount: {
							type: 'integer',
							nullable: true,
							description:
								'Member count for public groups/supergroups. Null for channels and other entity types.',
						},
						onlineCount: {
							type: 'integer',
							nullable: true,
							description:
								'Currently online member count when Telegram shows it on the public group page. Null for channels and other entity types.',
						},
						avatarUrl: { type: 'string', nullable: true },
						isVerified: { type: 'boolean' },
						handle: { type: 'string' },
					},
				},
			},
		},
	}),
	'telegram.getChannelPost': () => ({
		vendorId: 'telegram.channel_post.get',
		method: 'GET',
		path: '/v1/telegram/channels/{handle}/posts/{postId}',
		fields: [
			['handle', 'path', 'handle'],
			['postId', 'path', 'postId'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					description:
						'Telegram public username (channel or group), with or without leading @.',
				},
				postId: {
					anyOf: [
						{ type: 'string', maxLength: 20, pattern: '^\\d+$' },
						{ type: 'integer' },
					],
					description: 'Numeric Telegram channel post ID from the public URL.',
				},
			},
			required: ['handle', 'postId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'Whether the channel post was found, restricted, or not found.',
				},
				post: {
					$ref: 'telegram.Post',
					nullable: true,
					description:
						'The post when lookupStatus is `found`; null when `not_found` or `restricted`.',
				},
			},
		},
	}),
	'telegram.getChannelPosts': () => ({
		vendorId: 'telegram.channel_posts.get',
		method: 'GET',
		path: '/v1/telegram/channels/{handle}/posts',
		fields: [
			['handle', 'path', 'handle'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				handle: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Telegram public username (channel or group), with or without leading @.',
				},
				cursor: {
					type: 'string',
					description:
						'Opaque pagination cursor from a previous response. Omit for the first page.',
				},
			},
			required: ['handle'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
				},
				posts: {
					type: 'array',
					description:
						'Posts in reverse chronological order (newest first) when lookupStatus is `found`. Empty when `not_found` or `restricted`.',
					items: { $ref: 'telegram.Post' },
				},
				page: {
					type: 'object',
					properties: {
						hasMore: { type: 'boolean' },
						nextCursor: {
							type: 'string',
							nullable: true,
							description:
								'Cursor to pass in the next request when more pages exist; null on the last page.',
						},
					},
				},
			},
		},
	}),
};
export const telegramDefinitions: Record<string, () => unknown> = {
	'telegram.Post': () => ({
		type: 'object',
		properties: {
			postId: { type: 'string' },
			text: {
				type: 'string',
				nullable: true,
				description:
					'Post text as simplified HTML (<br> line breaks, <a href> links, custom tg-emoji expanded to unicode, common HTML entities decoded so arrows and quotes read naturally in JSON). Null if the post contains only media.',
			},
			date: { type: 'string', nullable: true },
			views: {
				type: 'integer',
				nullable: true,
				description:
					'View count from the public feed. Telegram may abbreviate large values (e.g. 1.13M → 1130000). Null for very recent posts.',
			},
			forwardedFrom: { type: 'string', nullable: true },
			replyTo: {
				type: 'object',
				nullable: true,
				description:
					'Reply/quote preview when this post replies to another channel message; null otherwise.',
				properties: {
					postId: {
						type: 'string',
						description:
							'Numeric post ID of the message being replied to, from the public t.me link in the reply preview.',
					},
					authorName: { type: 'string', nullable: true },
					text: {
						type: 'string',
						nullable: true,
						description:
							'Preview snippet of the replied-to message as shown in the embed (often truncated). May be a short media label such as Photo when Telegram does not show body text.',
					},
				},
			},
			photoUrls: {
				type: 'array',
				description:
					'Photo URLs from Telegram CDN. May expire over time; download promptly if needed.',
				items: { type: 'string' },
			},
			videoUrl: {
				type: 'string',
				nullable: true,
				description:
					'Video URL if the post contains a video. May expire over time; download promptly if needed.',
			},
			reactions: {
				type: 'array',
				description:
					'Reaction counts shown on the public preview page. Empty when Telegram omits them for a post.',
				items: {
					type: 'object',
					properties: {
						emoji: {
							type: 'string',
							nullable: true,
							description:
								'Unicode reaction emoji when Telegram exposes it in the public HTML (including Stars as ⭐). Null for premium/custom animated reactions — use customEmojiId and emojiImageUrl.',
						},
						customEmojiId: {
							type: 'string',
							nullable: true,
							description:
								'Telegram custom emoji document id when the reaction uses a premium/custom emoji.',
						},
						emojiImageUrl: {
							type: 'string',
							nullable: true,
							description:
								"Preview image URL for custom emoji reactions (from Telegram's public emoji metadata). Null for standard unicode reactions.",
						},
						isPaid: { type: 'boolean' },
						count: { type: 'integer' },
					},
				},
			},
		},
	}),
};
