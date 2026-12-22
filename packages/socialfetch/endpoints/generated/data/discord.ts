// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const discordOperations: Record<string, () => unknown> = {
	'discord.getAnnouncement': () => ({
		vendorId: 'discord.announcement.get',
		method: 'GET',
		path: '/v1/discord/announcement-channels/{channelId}/posts/{messageId}',
		fields: [
			['channelId', 'path', 'channelId'],
			['messageId', 'path', 'messageId'],
		],
		input: {
			type: 'object',
			properties: {
				channelId: {
					anyOf: [
						{ type: 'string', pattern: '^[0-9]{1,20}$' },
						{ type: 'integer' },
					],
					description:
						'Channel id, 1 to 20 digits and at most 9223372036854775807, e.g. `267631170882240512`.',
				},
				messageId: {
					anyOf: [
						{ type: 'string', pattern: '^[0-9]{1,20}$' },
						{ type: 'integer' },
					],
					description:
						'Message id, 1 to 20 digits and at most 9223372036854775807, e.g. `267624335836053506`.',
				},
			},
			required: ['channelId', 'messageId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`not_found` when the channel id is not a public announcement channel or the message is not one of its public posts.',
				},
				channelId: { type: 'string' },
				server: { $ref: 'discord.Server', nullable: true },
				channel: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string', nullable: true },
						topic: { type: 'string', nullable: true },
					},
				},
				post: { $ref: 'discord.Post', nullable: true },
			},
		},
	}),
	'discord.getApplication': () => ({
		vendorId: 'discord.application.get',
		method: 'GET',
		path: '/v1/discord/applications/{applicationId}',
		fields: [['applicationId', 'path', 'applicationId']],
		input: {
			type: 'object',
			properties: {
				applicationId: {
					anyOf: [
						{ type: 'string', pattern: '^[0-9]{1,20}$' },
						{ type: 'integer' },
					],
					description:
						'Application id, 1 to 20 digits and at most 9223372036854775807, e.g. `936929561302675456`.',
				},
			},
			required: ['applicationId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
				},
				application: { $ref: 'discord.Application', nullable: true },
				directoryStatus: {
					type: 'string',
					enum: ['included', 'absent', 'not_checked'],
					description:
						'`included` when the app-directory detail was merged; `absent` when the application is not in the directory; `not_checked` when the record says it is not discoverable or lookupStatus is not found.',
				},
			},
		},
	}),
	'discord.getGame': () => ({
		vendorId: 'discord.game.get',
		method: 'GET',
		path: '/v1/discord/games/{applicationId}',
		fields: [['applicationId', 'path', 'applicationId']],
		input: {
			type: 'object',
			properties: {
				applicationId: {
					anyOf: [
						{ type: 'string', pattern: '^[0-9]{1,20}$' },
						{ type: 'integer' },
					],
					description:
						'Application id, 1 to 20 digits and at most 9223372036854775807, e.g. `457300488199733265`. Bots and applications without a game page return `not_found`.',
				},
			},
			required: ['applicationId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`not_found` when no game page exists for the application id.',
				},
				game: {
					type: 'object',
					nullable: true,
					properties: {
						applicationId: { type: 'string' },
						name: { type: 'string' },
						summary: { type: 'string', nullable: true },
						genres: { type: 'array', items: { type: 'string' } },
						platforms: { type: 'array', items: { type: 'string' } },
						publishers: { type: 'array', items: { type: 'string' } },
						developers: { type: 'array', items: { type: 'string' } },
						releaseDate: { type: 'string', nullable: true },
						rank30d: { type: 'integer', nullable: true },
						links: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									type: { type: 'integer', nullable: true },
									label: { type: 'string', nullable: true },
									url: { type: 'string' },
								},
							},
						},
						media: {
							type: 'object',
							properties: {
								coverImageUrl: { type: 'string', nullable: true },
								bannerImageUrl: { type: 'string', nullable: true },
								screenshotUrls: { type: 'array', items: { type: 'string' } },
								artworkUrls: { type: 'array', items: { type: 'string' } },
							},
						},
						trailers: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string', nullable: true },
									contentUrl: { type: 'string', nullable: true },
									thumbnailUrl: { type: 'string', nullable: true },
									width: { type: 'integer', nullable: true },
									height: { type: 'integer', nullable: true },
									mimeType: { type: 'string', nullable: true },
									uploadedAt: { type: 'string', nullable: true },
								},
							},
						},
						reviews: {
							type: 'object',
							nullable: true,
							properties: {
								steam: {
									type: 'object',
									nullable: true,
									properties: {
										rating: { type: 'integer', nullable: true },
										ratingCount: { type: 'integer', nullable: true },
										recentRating: { type: 'integer', nullable: true },
										recentRatingCount: { type: 'integer', nullable: true },
									},
								},
								opencritic: {
									type: 'object',
									nullable: true,
									properties: {
										topCriticRating: { type: 'number', nullable: true },
										topCriticRatingCount: { type: 'integer', nullable: true },
										tier: { type: 'integer', nullable: true },
										url: { type: 'string', nullable: true },
									},
								},
							},
						},
						officialServer: { $ref: 'discord.OfficialServer', nullable: true },
						trending: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string' },
									slug: { type: 'string', nullable: true },
									rank: { type: 'integer' },
									weekTrendingStreak: { type: 'integer', nullable: true },
								},
							},
						},
						announcements: {
							type: 'object',
							nullable: true,
							properties: {
								channel: {
									type: 'object',
									nullable: true,
									properties: {
										id: { type: 'string' },
										name: { type: 'string', nullable: true },
										topic: { type: 'string', nullable: true },
									},
								},
								messages: { type: 'array', items: { $ref: 'discord.Post' } },
							},
						},
					},
				},
			},
		},
	}),
	'discord.getInvite': () => ({
		vendorId: 'discord.invite.get',
		method: 'GET',
		path: '/v1/discord/invites/{code}',
		fields: [['code', 'path', 'code']],
		input: {
			type: 'object',
			properties: {
				code: {
					type: 'string',
					pattern: '^[A-Za-z0-9_-]{2,32}$',
					description:
						'Invite code (a vanity code or a temporary code), 2 to 32 letters, digits, underscores or hyphens. Vanity codes are case-insensitive; temporary codes are case-sensitive.',
				},
			},
			required: ['code'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`not_found` for an unknown, expired or malformed code; `reason` uses the same `unknown_or_expired` value for all of them.',
				},
				reason: {
					type: 'string',
					nullable: true,
					enum: ['unknown_or_expired', 'not_found', null],
				},
				invite: {
					type: 'object',
					nullable: true,
					properties: {
						code: { type: 'string' },
						type: {
							type: 'string',
							enum: ['guild', 'group_dm', 'friend', 'unknown'],
							description:
								'Invite kind: `guild` for a server invite; `group_dm`, `friend` and `unknown` cover the rest.',
						},
						expiresAt: {
							type: 'string',
							nullable: true,
							description:
								'When a temporary invite expires, ISO 8601 UTC; null for a permanent one.',
						},
						channel: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'string' },
								name: { type: 'string', nullable: true },
								type: {
									type: 'string',
									enum: ['text', 'announcement', 'unknown'],
									description:
										'Channel kind: `text`, `announcement`, or `unknown` for any other kind.',
								},
								typeId: { type: 'integer', nullable: true },
							},
						},
					},
				},
				server: { $ref: 'discord.Server2', nullable: true },
			},
		},
	}),
	'discord.getServer': () => ({
		vendorId: 'discord.server.get',
		method: 'GET',
		path: '/v1/discord/servers/{serverId}',
		fields: [
			['serverId', 'path', 'serverId'],
			['include', 'query', 'include', 'repeat'],
			['announcements', 'query', 'announcements'],
		],
		input: {
			type: 'object',
			properties: {
				serverId: {
					anyOf: [
						{ type: 'string', pattern: '^[0-9]{17,20}$' },
						{ type: 'integer' },
					],
					description:
						'Server id, 17 to 20 digits and at most 9223372036854775807, e.g. `267624335836053506`. A server with no public page or subscription store page returns `not_found`.',
				},
				include: {
					type: 'array',
					maxItems: 1,
					description:
						'`widget` adds the public guild widget summary. Default: none.',
					items: { type: 'string', enum: ['widget'] },
				},
				announcements: {
					type: 'boolean',
					description:
						'Include the announcement channels for this server. Default: true.',
				},
			},
			required: ['serverId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`not_found` when the id is not a server in the public directory (the id may still be a server with no directory page).',
				},
				reason: {
					type: 'string',
					nullable: true,
					enum: ['not_listed', null],
					description:
						'`not_listed` when the id has no public directory page; null when found.',
				},
				listed: {
					type: 'boolean',
					description:
						'True for a directory server page; false for a subscription store page.',
				},
				server: { $ref: 'discord.Server2', nullable: true },
				invite: { $ref: 'discord.Invite', nullable: true },
				subscriptions: {
					type: 'object',
					nullable: true,
					description:
						'Paid-tier data when the server has a subscription store page.',
					properties: {
						storeDescription: { type: 'string', nullable: true },
						coverImage: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'string', nullable: true },
								size: { type: 'integer', nullable: true },
								mimeType: { type: 'string', nullable: true },
								width: { type: 'integer', nullable: true },
								height: { type: 'integer', nullable: true },
								applicationId: { type: 'string', nullable: true },
							},
						},
						coverImageUrl: {
							type: 'string',
							nullable: true,
							description:
								'Cover image URL built from the asset id, application id and the store asset path.',
						},
						trailerUrl: { type: 'string', nullable: true },
						primaryColor: { type: 'string', nullable: true },
						purchaseInvite: {
							$ref: 'discord.Invite',
							nullable: true,
							description:
								'A second permanent invite, used for the subscription purchase flow.',
						},
						subscriberCount: { type: 'integer', nullable: true },
						groups: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									name: { type: 'string' },
									description: { type: 'string', nullable: true },
									applicationId: { type: 'string', nullable: true },
									tiers: {
										type: 'array',
										items: {
											type: 'object',
											properties: {
												name: { type: 'string' },
												description: { type: 'string', nullable: true },
												imageUrl: { type: 'string', nullable: true },
												roleId: { type: 'string', nullable: true },
												published: { type: 'boolean', nullable: true },
												archived: { type: 'boolean', nullable: true },
												price: {
													type: 'object',
													nullable: true,
													properties: {
														amount: { type: 'integer', nullable: true },
														currency: { type: 'string', nullable: true },
														interval: { type: 'integer', nullable: true },
														intervalCount: { type: 'integer', nullable: true },
														taxInclusive: { type: 'boolean', nullable: true },
													},
												},
												storePrices: {
													type: 'object',
													nullable: true,
													additionalProperties: true,
												},
												benefits: {
													type: 'array',
													items: {
														type: 'object',
														properties: {
															text: { type: 'string', nullable: true },
															emojiName: { type: 'string', nullable: true },
															emojiId: { type: 'string', nullable: true },
															type: { type: 'integer', nullable: true },
															channelId: { type: 'string', nullable: true },
														},
													},
												},
												trial: { $ref: 'discord.Trial', nullable: true },
											},
										},
									},
								},
							},
						},
						trials: {
							type: 'array',
							description:
								'Free trials the subscription store offers. They apply to the whole store, so they are not attached to one tier.',
							items: { $ref: 'discord.Trial' },
						},
						benefitChannels: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									name: { type: 'string' },
									type: { type: 'integer', nullable: true },
								},
							},
						},
						benefitEmojis: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									name: { type: 'string', nullable: true },
									id: { type: 'string', nullable: true },
									animated: { type: 'boolean', nullable: true },
								},
							},
						},
					},
				},
				announcements: {
					type: 'object',
					nullable: true,
					description:
						'Announcement channels, or null when `announcements=false` or the page is a store page.',
					properties: {
						channels: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									name: { type: 'string', nullable: true },
									topic: { type: 'string', nullable: true },
									messages: { type: 'array', items: { $ref: 'discord.Post' } },
								},
							},
						},
					},
				},
				widget: {
					type: 'object',
					nullable: true,
					properties: {
						enabled: { type: 'boolean' },
						server: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'string' },
								name: { type: 'string', nullable: true },
							},
						},
						online: { type: 'integer', nullable: true },
						invite: { $ref: 'discord.Invite2', nullable: true },
						voiceChannels: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									name: { type: 'string' },
									position: { type: 'integer', nullable: true },
								},
							},
						},
						onlineSampleSize: {
							type: 'integer',
							description:
								'Number of online members in the sample (at most 100). The members themselves are not returned.',
						},
					},
				},
			},
		},
	}),
	'discord.getServerWidget': () => ({
		vendorId: 'discord.server.widget.get',
		method: 'GET',
		path: '/v1/discord/servers/{serverId}/widget',
		fields: [['serverId', 'path', 'serverId']],
		input: {
			type: 'object',
			properties: {
				serverId: {
					anyOf: [
						{ type: 'string', pattern: '^[0-9]{17,20}$' },
						{ type: 'integer' },
					],
					description:
						'Server id, 17 to 20 digits and at most 9223372036854775807, e.g. `267624335836053506`. A server whose owner disabled the widget returns `lookupStatus: restricted`.',
				},
			},
			required: ['serverId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`restricted` when the server exists but its widget is switched off; `not_found` when no server has the id.',
				},
				server: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string', nullable: true },
					},
				},
				online: { type: 'integer', nullable: true },
				invite: { $ref: 'discord.Invite2', nullable: true },
				voiceChannels: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string' },
							position: { type: 'integer', nullable: true },
						},
					},
				},
				onlineSampleSize: {
					type: 'integer',
					description:
						'Number of online members in the sample (at most 100). The members themselves are not returned.',
				},
			},
		},
	}),
	'discord.getTemplate': () => ({
		vendorId: 'discord.template.get',
		method: 'GET',
		path: '/v1/discord/templates/{code}',
		fields: [['code', 'path', 'code']],
		input: {
			type: 'object',
			properties: {
				code: {
					type: 'string',
					minLength: 1,
					maxLength: 64,
					pattern: '^[A-Za-z0-9_-]+$',
					description:
						'Guild template code, 1 to 64 letters, digits, underscores or hyphens.',
				},
			},
			required: ['code'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
				},
				template: {
					type: 'object',
					nullable: true,
					properties: {
						code: { type: 'string' },
						name: { type: 'string' },
						description: { type: 'string', nullable: true },
						usageCount: { type: 'integer', nullable: true },
						creatorId: { type: 'string', nullable: true },
						createdAt: { type: 'string', nullable: true },
						updatedAt: { type: 'string', nullable: true },
						isDirty: { type: 'boolean', nullable: true },
						sourceServerId: { type: 'string', nullable: true },
						serializedSourceServer: {
							type: 'object',
							nullable: true,
							properties: {
								name: { type: 'string', nullable: true },
								description: { type: 'string', nullable: true },
								region: { type: 'string', nullable: true },
								verificationLevel: { type: 'integer', nullable: true },
								defaultMessageNotifications: {
									type: 'integer',
									nullable: true,
								},
								explicitContentFilter: { type: 'integer', nullable: true },
								preferredLocale: { type: 'string', nullable: true },
								afkChannelId: { type: 'integer', nullable: true },
								afkTimeout: { type: 'integer', nullable: true },
								systemChannelId: { type: 'integer', nullable: true },
								systemChannelFlags: { type: 'integer', nullable: true },
								roles: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											id: { type: 'integer', nullable: true },
											name: { type: 'string', nullable: true },
											permissions: { type: 'string', nullable: true },
											color: { type: 'integer', nullable: true },
											colors: {
												type: 'object',
												nullable: true,
												additionalProperties: true,
											},
											hoist: { type: 'boolean', nullable: true },
											mentionable: { type: 'boolean', nullable: true },
											icon: { type: 'string', nullable: true },
											unicodeEmoji: { type: 'string', nullable: true },
										},
									},
								},
								channels: {
									type: 'array',
									items: {
										type: 'object',
										properties: {
											id: { type: 'integer', nullable: true },
											type: { type: 'integer', nullable: true },
											name: { type: 'string', nullable: true },
											position: { type: 'integer', nullable: true },
											topic: { type: 'string', nullable: true },
											nsfw: { type: 'boolean', nullable: true },
											parentId: { type: 'integer', nullable: true },
											bitrate: { type: 'integer', nullable: true },
											userLimit: { type: 'integer', nullable: true },
											rateLimitPerUser: { type: 'integer', nullable: true },
											permissionOverwrites: {
												type: 'array',
												items: { type: 'object', additionalProperties: true },
											},
											availableTags: {
												type: 'array',
												items: { type: 'object', additionalProperties: true },
											},
											defaultAutoArchiveDuration: {
												type: 'integer',
												nullable: true,
											},
											iconEmoji: {
												type: 'object',
												nullable: true,
												additionalProperties: true,
											},
											themeColor: { type: 'integer', nullable: true },
										},
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'discord.listAnnouncementIndex': () => ({
		vendorId: 'discord.announcements.index.list',
		method: 'GET',
		path: '/v1/discord/announcements/index',
		fields: [
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 10,
					description:
						'Page number, 1 to 10. Each page returns up to 500 URLs; omit for the first page and pass `page.nextCursor` to continue.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` when the index exists; `not_found` when Discord has no index.',
				},
				generatedAt: { type: 'string', nullable: true },
				entries: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							type: { type: 'string', enum: ['channel', 'post'] },
							channelId: { type: 'string' },
							messageId: { type: 'string', nullable: true },
							lastModified: { type: 'string', nullable: true },
						},
					},
				},
				totalUrls: { type: 'integer' },
				page: {
					type: 'object',
					description:
						"Pagination state for the current page. A list that reorders between requests can repeat rows on numbered pages; follow `page.nextCursor` to continue from the previous page's position.",
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				limitReached: {
					type: 'boolean',
					description:
						'True when the walk stopped at the page cap while the catalogue still had URLs.',
				},
			},
		},
	}),
	'discord.listAnnouncements': () => ({
		vendorId: 'discord.announcements.list',
		method: 'GET',
		path: '/v1/discord/announcement-channels/{channelId}',
		fields: [['channelId', 'path', 'channelId']],
		input: {
			type: 'object',
			properties: {
				channelId: {
					anyOf: [
						{ type: 'string', pattern: '^[0-9]{1,20}$' },
						{ type: 'integer' },
					],
					description:
						'Channel id, 1 to 20 digits and at most 9223372036854775807, e.g. `267631170882240512`.',
				},
			},
			required: ['channelId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`not_found` when the channel id is not a public announcement channel.',
				},
				channel: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'string' },
						name: { type: 'string', nullable: true },
						topic: { type: 'string', nullable: true },
						server: { $ref: 'discord.Server', nullable: true },
						messages: { type: 'array', items: { $ref: 'discord.Post' } },
						truncated: {
							type: 'boolean',
							description:
								'True when the channel has more posts than this page and no cursor continues past it.',
						},
					},
				},
			},
		},
	}),
	'discord.listApplicationCollections': () => ({
		vendorId: 'discord.applications.collections.list',
		method: 'GET',
		path: '/v1/discord/applications/collections',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
				},
				collections: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							title: { type: 'string' },
							description: { type: 'string', nullable: true },
							position: { type: 'integer', nullable: true },
							items: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										position: { type: 'integer', nullable: true },
										application: { $ref: 'discord.Application' },
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'discord.listApplicationIndex': () => ({
		vendorId: 'discord.applications.index.list',
		method: 'GET',
		path: '/v1/discord/applications/index',
		fields: [
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 50,
					description:
						'Page number, 1 to 50. Each page returns up to 500 application ids; omit for the first page and pass `page.nextCursor` to continue.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` when the index exists; `not_found` when Discord has no index.',
				},
				ids: { type: 'array', items: { type: 'string' } },
				totalIds: { type: 'integer' },
				page: {
					type: 'object',
					description:
						"Pagination state for the current page. A list that reorders between requests can repeat rows on numbered pages; follow `page.nextCursor` to continue from the previous page's position.",
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				limitReached: {
					type: 'boolean',
					description:
						'True when the walk stopped at the page cap while the catalogue still had ids.',
				},
			},
		},
	}),
	'discord.listGameIndex': () => ({
		vendorId: 'discord.games.index.list',
		method: 'GET',
		path: '/v1/discord/games/index',
		fields: [
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 60,
					description:
						'Page number, 1 to 60. Each page returns up to 500 ids and slugs; omit for the first page and pass `page.nextCursor` to continue.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` when the index exists; `not_found` when Discord has no index.',
				},
				generatedAt: { type: 'string', nullable: true },
				ids: { type: 'array', items: { type: 'string' } },
				slugs: {
					type: 'array',
					description:
						'The URL slug of each game, aligned with `ids`; the slug carries the name.',
					items: { type: 'string' },
				},
				totalIds: { type: 'integer' },
				page: {
					type: 'object',
					description:
						"Pagination state for the current page. A list that reorders between requests can repeat rows on numbered pages; follow `page.nextCursor` to continue from the previous page's position.",
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				limitReached: {
					type: 'boolean',
					description:
						'True when the walk stopped at the page cap while the catalogue still had ids.',
				},
			},
		},
	}),
	'discord.listServerIndex': () => ({
		vendorId: 'discord.servers.index.list',
		method: 'GET',
		path: '/v1/discord/servers/index',
		fields: [
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 200,
					description:
						'Page number, 1 to 200. Each page returns up to 500 ids and slugs; omit for the first page and pass `page.nextCursor` to continue.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` when the index exists; `not_found` when Discord has no index.',
				},
				generatedAt: { type: 'string', nullable: true },
				ids: { type: 'array', items: { type: 'string' } },
				slugs: {
					type: 'array',
					description:
						'The URL slug of each server, aligned with `ids`; the slug carries the name.',
					items: { type: 'string' },
				},
				totalIds: { type: 'integer' },
				page: {
					type: 'object',
					description:
						"Pagination state for the current page. A list that reorders between requests can repeat rows on numbered pages; follow `page.nextCursor` to continue from the previous page's position.",
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				limitReached: {
					type: 'boolean',
					description:
						'True when the walk stopped at the page cap while the directory still had ids.',
				},
			},
		},
	}),
	'discord.listServers': () => ({
		vendorId: 'discord.servers.list',
		method: 'GET',
		path: '/v1/discord/servers',
		fields: [
			['category', 'query', 'category'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				category: {
					type: 'string',
					enum: [
						'gaming',
						'music',
						'entertainment',
						'science-tech',
						'education',
					],
					description:
						'Directory category: `gaming`, `music`, `entertainment`, `science-tech` or `education`.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 250,
					description:
						'Page number, 1 to 250. Omit for the first page. The directory reorders between requests, so numbered pages can repeat servers; follow `page.nextCursor` instead.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` for a page of the directory, including an empty page past the last row.',
				},
				category: {
					type: 'string',
					nullable: true,
					enum: [
						'gaming',
						'music',
						'entertainment',
						'science-tech',
						'education',
						null,
					],
					description:
						'The directory category of this page; null for the home page.',
				},
				results: { type: 'array', items: { $ref: 'discord.Result' } },
				page: {
					type: 'object',
					description:
						"Pagination state for the current page. A list that reorders between requests can repeat rows on numbered pages; follow `page.nextCursor` to continue from the previous page's position.",
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				reachableSoFar: {
					type: 'integer',
					description:
						'How many rows this walk has reached, counting this page. It is not the directory total, which is approximate.',
				},
				limitReached: {
					type: 'boolean',
					description:
						"True when the walk stopped at the directory's 3,000-row browse depth rather than at the end of the results.",
				},
			},
		},
	}),
	'discord.listSimilarApplications': () => ({
		vendorId: 'discord.application.similar.list',
		method: 'GET',
		path: '/v1/discord/applications/{applicationId}/similar',
		fields: [
			['applicationId', 'path', 'applicationId'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				applicationId: {
					anyOf: [
						{ type: 'string', pattern: '^[0-9]{1,20}$' },
						{ type: 'integer' },
					],
					description:
						'Application id, 1 to 20 digits and at most 9223372036854775807, e.g. `936929561302675456`.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 25,
					description:
						"Page number, 1 to 25. Omit for the first page; use the previous response's `page.nextCursor` to continue.",
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['applicationId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`not_found` when no public application record exists; an empty list for an existing application is `found`.',
				},
				applicationId: { type: 'string' },
				applications: { type: 'array', items: { $ref: 'discord.Application' } },
				numPages: { type: 'integer' },
				page: {
					type: 'object',
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				limitReached: {
					type: 'boolean',
					description:
						'True when the walk stopped at the 25-page cap while more pages were reported.',
				},
			},
		},
	}),
	'discord.listTrendingGames': () => ({
		vendorId: 'discord.games.trending.list',
		method: 'GET',
		path: '/v1/discord/games/trending',
		fields: [
			['week', 'query', 'week'],
			['category', 'query', 'category'],
			['include', 'query', 'include', 'repeat'],
		],
		input: {
			type: 'object',
			properties: {
				week: {
					type: 'string',
					description:
						'Week date, YYYY-MM-DD (Discord publishes on Thursdays). Omit for the latest week.',
				},
				category: {
					type: 'string',
					enum: [
						'adventure',
						'crafting',
						'fantasy',
						'fps',
						'horror',
						'indie',
						'mmo',
						'open-world',
						'rpg',
						'sandbox',
						'sci-fi',
						'shooter',
						'simulation',
						'sports',
						'story-rich',
						'strategy',
						'survival',
						'tactical',
					],
					description:
						'Trending category, one of the 18 slugs Discord publishes (e.g. `shooter`, `rpg`, `survival`).',
				},
				include: {
					type: 'array',
					maxItems: 1,
					description:
						'`weeks` adds the published week list (overall and per category). Default: none.',
					items: { type: 'string', enum: ['weeks'] },
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
				},
				requestedWeek: {
					type: 'string',
					nullable: true,
					description:
						'The week asked for; null when the latest week was asked for.',
				},
				category: {
					type: 'string',
					nullable: true,
					enum: [
						'adventure',
						'crafting',
						'fantasy',
						'fps',
						'horror',
						'indie',
						'mmo',
						'open-world',
						'rpg',
						'sandbox',
						'sci-fi',
						'shooter',
						'simulation',
						'sports',
						'story-rich',
						'strategy',
						'survival',
						'tactical',
						null,
					],
				},
				week: {
					type: 'object',
					nullable: true,
					properties: {
						date: { type: 'string' },
						prevWeek: { type: 'string', nullable: true },
						nextWeek: { type: 'string', nullable: true },
						publishedAt: { type: 'string', nullable: true },
					},
				},
				weekFallback: {
					type: 'boolean',
					description:
						'True when the requested date is not a published week and Discord returns another (usually the latest) week. The response is still a real week; compare `requestedWeek` with `week.date`.',
				},
				games: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							rank: { type: 'integer' },
							applicationId: { type: 'string' },
							name: { type: 'string' },
							profileSlug: { type: 'string' },
							description: { type: 'string', nullable: true },
							releaseDate: { type: 'string', nullable: true },
							totalPlayersChange: { type: 'number', nullable: true },
							streamingChange7d: { type: 'number', nullable: true },
							weekTrendingStreak: { type: 'integer', nullable: true },
							coverImageUrl: { type: 'string', nullable: true },
							screenshotUrl: { type: 'string', nullable: true },
							serverCount: { type: 'integer', nullable: true },
							categories: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										name: { type: 'string' },
										slug: { type: 'string' },
										rank: { type: 'integer' },
									},
								},
							},
							officialServer: {
								$ref: 'discord.OfficialServer',
								nullable: true,
							},
						},
					},
				},
				siblings: {
					type: 'array',
					description:
						'Leaderboards for the other categories, on a category list. Empty on the overall list.',
					items: {
						type: 'object',
						properties: {
							slug: { type: 'string' },
							imageUrl: { type: 'string', nullable: true },
							games: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										applicationId: { type: 'string' },
										name: { type: 'string' },
									},
								},
							},
						},
					},
				},
				weeks: {
					type: 'array',
					description:
						'Published weeks and category-weeks when `include=weeks` was asked for; otherwise empty.',
					items: {
						type: 'object',
						properties: {
							date: { type: 'string' },
							category: { type: 'string', nullable: true },
							lastModified: { type: 'string', nullable: true },
						},
					},
				},
			},
		},
	}),
	'discord.searchServers': () => ({
		vendorId: 'discord.servers.search',
		method: 'GET',
		path: '/v1/discord/servers/search',
		fields: [
			['query', 'query', 'query'],
			['category', 'query', 'category'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description:
						'Words to search the public server directory for. Case-insensitive; whole-word and prefix matching.',
				},
				category: {
					type: 'string',
					enum: [
						'gaming',
						'music',
						'entertainment',
						'science-tech',
						'education',
					],
					description:
						'Directory category: `gaming`, `music`, `entertainment`, `science-tech` or `education`.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 6,
					description:
						'Page number, 1 to 6. Each page returns up to 12 servers; omit for the first page and pass `page.nextCursor` to continue.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 1024,
					description:
						'Cursor from `page.nextCursor` of the previous response. It only works with the same filters.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` for a page of search results, including an empty page.',
				},
				query: { type: 'string' },
				category: {
					type: 'string',
					nullable: true,
					enum: [
						'gaming',
						'music',
						'entertainment',
						'science-tech',
						'education',
						null,
					],
					description:
						'The category filter; null when searching the whole directory.',
				},
				results: { type: 'array', items: { $ref: 'discord.Result' } },
				page: {
					type: 'object',
					description:
						"Pagination state for the current page. A list that reorders between requests can repeat rows on numbered pages; follow `page.nextCursor` to continue from the previous page's position.",
					properties: {
						page: { type: 'integer' },
						hasMore: { type: 'boolean' },
						nextCursor: { type: 'string', nullable: true },
					},
				},
				reachableSoFar: {
					type: 'integer',
					description:
						'How many rows this walk has reached, counting this page. It is not a reported total.',
				},
				limitReached: {
					type: 'boolean',
					description:
						'True when the walk stopped at the sixth page while Discord reported more results than those pages hold.',
				},
			},
		},
	}),
};
export const discordDefinitions: Record<string, () => unknown> = {
	'discord.Application': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			slug: { type: 'string', nullable: true },
			customInstallUrl: { type: 'string', nullable: true },
			primarySkuId: { type: 'string', nullable: true },
			primarySku: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string' },
					name: { type: 'string', nullable: true },
					slug: { type: 'string', nullable: true },
				},
			},
			description: { type: 'string', nullable: true },
			summary: { type: 'string', nullable: true },
			iconUrl: { type: 'string', nullable: true },
			iconHash: { type: 'string', nullable: true },
			coverImageUrl: { type: 'string', nullable: true },
			coverImageHash: { type: 'string', nullable: true },
			splashUrl: { type: 'string', nullable: true },
			splashHash: { type: 'string', nullable: true },
			type: { type: 'integer', nullable: true },
			tags: { type: 'array', items: { type: 'string' } },
			aliases: { type: 'array', items: { type: 'string' } },
			executables: {
				type: 'array',
				items: { type: 'object', additionalProperties: true },
			},
			linkedGames: {
				type: 'array',
				items: { type: 'object', additionalProperties: true },
			},
			thirdPartySkus: {
				type: 'array',
				items: { type: 'object', additionalProperties: true },
			},
			isVerified: { type: 'boolean', nullable: true },
			isDiscoverable: { type: 'boolean', nullable: true },
			isMonetized: { type: 'boolean', nullable: true },
			botPublic: { type: 'boolean', nullable: true },
			botRequireCodeGrant: { type: 'boolean', nullable: true },
			storefrontAvailable: { type: 'boolean', nullable: true },
			overlay: { type: 'boolean', nullable: true },
			termsUrl: { type: 'string', nullable: true },
			privacyUrl: { type: 'string', nullable: true },
			installParams: {
				type: 'object',
				nullable: true,
				additionalProperties: true,
			},
			installTypes: {
				type: 'object',
				nullable: true,
				additionalProperties: true,
			},
			maxParticipants: { type: 'integer', nullable: true },
			embeddedSurfaces: { type: 'array', items: { type: 'integer' } },
			contentClassification: {
				type: 'object',
				nullable: true,
				additionalProperties: true,
				description:
					'Content classification, including agency ratings and descriptors, passed through.',
			},
			flags: { type: 'integer', nullable: true },
			flagsNew: { type: 'string', nullable: true },
			overlayMethods: { type: 'array', items: { type: 'integer' } },
			bot: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string' },
					username: { type: 'string' },
					avatarUrl: { type: 'string', nullable: true },
					bannerUrl: { type: 'string', nullable: true },
					publicFlags: { type: 'integer', nullable: true },
				},
			},
			serverId: { type: 'string', nullable: true },
			serverCount: { type: 'integer', nullable: true },
			detailedDescription: { type: 'string', nullable: true },
			carouselItems: { type: 'array', items: { $ref: 'discord.CarouselItem' } },
			categories: { type: 'array', items: { $ref: 'discord.Categorie' } },
			server: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string' },
					name: { type: 'string' },
					iconUrl: { type: 'string', nullable: true },
					description: { type: 'string', nullable: true },
					splashUrl: { type: 'string', nullable: true },
					discoverySplashUrl: { type: 'string', nullable: true },
					homeHeaderHash: { type: 'string', nullable: true },
					features: { type: 'array', items: { type: 'string' } },
					members: { type: 'integer', nullable: true },
					online: { type: 'integer', nullable: true },
				},
			},
			directory: {
				type: 'object',
				nullable: true,
				properties: {
					serverCount: { type: 'integer', nullable: true },
					detailedDescription: { type: 'string', nullable: true },
					shortDescription: { type: 'string', nullable: true },
					supportedLocales: { type: 'array', items: { type: 'string' } },
					externalUrls: {
						type: 'array',
						items: { type: 'object', additionalProperties: true },
					},
					carouselItems: {
						type: 'array',
						items: { $ref: 'discord.CarouselItem' },
					},
					popularApplicationCommandIds: {
						type: 'array',
						items: { type: 'string' },
					},
					popularApplicationCommands: {
						type: 'array',
						description:
							"The application's popular slash commands with their names, descriptions and options.",
						items: {
							type: 'object',
							description:
								"A popular slash command in an application's directory entry.",
							properties: {
								id: { type: 'string' },
								applicationId: { type: 'string', nullable: true },
								version: { type: 'string', nullable: true },
								defaultMemberPermissions: { type: 'string', nullable: true },
								type: { type: 'integer', nullable: true },
								nsfw: { type: 'boolean', nullable: true },
								name: { type: 'string' },
								description: { type: 'string', nullable: true },
								dmPermission: { type: 'boolean', nullable: true },
								contexts: {
									type: 'array',
									nullable: true,
									items: { type: 'integer' },
								},
								integrationTypes: {
									type: 'array',
									nullable: true,
									items: { type: 'integer' },
								},
								options: {
									type: 'array',
									nullable: true,
									items: {
										type: 'object',
										properties: {
											type: { type: 'integer', nullable: true },
											name: { type: 'string' },
											description: { type: 'string', nullable: true },
											required: { type: 'boolean', nullable: true },
											autocomplete: { type: 'boolean', nullable: true },
											channelTypes: {
												type: 'array',
												nullable: true,
												items: { type: 'integer' },
											},
											choices: {
												type: 'array',
												nullable: true,
												items: {
													type: 'object',
													properties: {
														name: { type: 'string' },
														value: {
															anyOf: [{ type: 'string' }, { type: 'number' }],
														},
													},
												},
											},
											minValue: { type: 'number', nullable: true },
											maxValue: { type: 'number', nullable: true },
											minLength: { type: 'integer', nullable: true },
											maxLength: { type: 'integer', nullable: true },
											descriptionLocalized: { type: 'string', nullable: true },
											fileTypes: {
												type: 'array',
												nullable: true,
												items: { type: 'integer' },
											},
											options: {
												type: 'array',
												nullable: true,
												items: {
													type: 'object',
													properties: {
														type: { type: 'integer', nullable: true },
														name: { type: 'string' },
														description: { type: 'string', nullable: true },
														required: { type: 'boolean', nullable: true },
														autocomplete: { type: 'boolean', nullable: true },
														channelTypes: {
															type: 'array',
															nullable: true,
															items: { type: 'integer' },
														},
														choices: {
															type: 'array',
															nullable: true,
															items: {
																type: 'object',
																properties: {
																	name: { type: 'string' },
																	value: {
																		anyOf: [
																			{ type: 'string' },
																			{ type: 'number' },
																		],
																	},
																},
															},
														},
														minValue: { type: 'number', nullable: true },
														maxValue: { type: 'number', nullable: true },
														minLength: { type: 'integer', nullable: true },
														maxLength: { type: 'integer', nullable: true },
														descriptionLocalized: {
															type: 'string',
															nullable: true,
														},
														fileTypes: {
															type: 'array',
															nullable: true,
															items: { type: 'integer' },
														},
														options: {
															type: 'array',
															nullable: true,
															items: {
																type: 'object',
																additionalProperties: true,
															},
														},
													},
												},
											},
										},
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'discord.CarouselItem': () => ({
		type: 'object',
		properties: {
			id: { type: 'string', nullable: true },
			type: { type: 'integer', nullable: true },
			url: { type: 'string' },
			mediaUrl: {
				type: 'string',
				nullable: true,
				description:
					"A second URL for the image on Discord's media host, when present.",
			},
		},
	}),
	'discord.Categorie': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string', nullable: true },
			isPrimary: {
				type: 'boolean',
				nullable: true,
				description:
					"True on `primaryCategory`, which is primary by definition. On a list entry, whether it is the server's primary category, or null when the page names no primary.",
			},
			nameLocalizations: {
				type: 'object',
				nullable: true,
				additionalProperties: { type: 'string' },
			},
		},
	}),
	'discord.Invite': () => ({
		type: 'object',
		properties: {
			code: { type: 'string' },
			url: { type: 'string' },
			channel: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'string' },
					name: { type: 'string', nullable: true },
				},
			},
		},
	}),
	'discord.Invite2': () => ({
		type: 'object',
		properties: {
			code: { type: 'string' },
			url: { type: 'string' },
			temporary: {
				type: 'boolean',
				description:
					'The widget invite is temporary; its code expires within hours, not never.',
			},
		},
	}),
	'discord.OfficialServer': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			iconUrl: { type: 'string', nullable: true },
			bannerUrl: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			inviteUrl: { type: 'string', nullable: true },
			members: { type: 'integer', nullable: true },
			online: { type: 'integer', nullable: true },
			hasWebPage: { type: 'boolean', nullable: true },
			webPageSlug: { type: 'string', nullable: true },
			verified: { type: 'boolean', nullable: true },
			partnered: { type: 'boolean', nullable: true },
		},
	}),
	'discord.Post': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			text: { type: 'string' },
			postedAt: { type: 'string', nullable: true },
			editedAt: { type: 'string', nullable: true },
			attachments: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						url: {
							type: 'string',
							description:
								'The attachment URL. Its signed query parameters expire, so the link is time-limited.',
						},
						mediaUrl: {
							type: 'string',
							nullable: true,
							description:
								"A second URL for the attachment on Discord's media host, when present.",
						},
						contentType: { type: 'string', nullable: true },
						width: { type: 'integer', nullable: true },
						height: { type: 'integer', nullable: true },
						description: { type: 'string', nullable: true },
					},
				},
			},
			reactions: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						emojiId: { type: 'string', nullable: true },
						emojiName: { type: 'string', nullable: true },
						animated: { type: 'boolean', nullable: true },
						count: { type: 'integer' },
					},
				},
			},
		},
	}),
	'discord.Result': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			description: { type: 'string', nullable: true },
			iconUrl: { type: 'string', nullable: true },
			splashUrl: { type: 'string', nullable: true },
			discoverySplashUrl: { type: 'string', nullable: true },
			bannerUrl: { type: 'string', nullable: true },
			members: { type: 'integer', nullable: true },
			online: { type: 'integer', nullable: true },
			countsAsOf: { type: 'string', enum: ['live', 'index'] },
			boosts: {
				type: 'object',
				nullable: true,
				properties: { count: { type: 'integer', nullable: true } },
			},
			locale: { type: 'string', nullable: true },
			verificationLevel: {
				type: 'string',
				nullable: true,
				enum: ['none', 'low', 'medium', 'high', 'very_high', 'unknown', null],
			},
			ageRestricted: { type: 'boolean', nullable: true },
			nsfwLevel: { type: 'integer', nullable: true },
			vanityCode: { type: 'string', nullable: true },
			keywords: { type: 'array', items: { type: 'string' } },
			features: { type: 'array', items: { type: 'string' } },
			categories: { type: 'array', items: { $ref: 'discord.Categorie' } },
			primaryCategory: { $ref: 'discord.Categorie', nullable: true },
			verified: {
				type: 'boolean',
				nullable: true,
				description:
					'Verified flag. Search rows carry it directly; browse rows derive it from the `VERIFIED` feature.',
			},
			partnered: {
				type: 'boolean',
				nullable: true,
				description:
					'Partnered flag. Search rows carry it directly; browse rows derive it from the `PARTNERED` feature.',
			},
			autoRemoved: { type: 'boolean', nullable: true },
			isPublished: { type: 'boolean', nullable: true },
			shape: { type: 'string', enum: ['browse', 'search'] },
		},
	}),
	'discord.Server': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			description: { type: 'string', nullable: true },
			iconUrl: { type: 'string', nullable: true },
			splashUrl: { type: 'string', nullable: true },
			bannerUrl: { type: 'string', nullable: true },
			inviteCode: { type: 'string', nullable: true },
			members: { type: 'integer', nullable: true },
			online: { type: 'integer', nullable: true },
		},
	}),
	'discord.Server2': () => ({
		type: 'object',
		properties: {
			id: { type: 'string' },
			name: { type: 'string' },
			description: { type: 'string', nullable: true },
			iconUrl: { type: 'string', nullable: true },
			splashUrl: { type: 'string', nullable: true },
			discoverySplashUrl: { type: 'string', nullable: true },
			bannerUrl: { type: 'string', nullable: true },
			customBannerUrl: {
				type: 'string',
				nullable: true,
				description:
					'Custom invite banner URL, when a working image path is known.',
			},
			customBannerHash: {
				type: 'string',
				nullable: true,
				description:
					'The custom invite banner hash. No image URL is available for it.',
			},
			members: { type: 'integer', nullable: true },
			online: { type: 'integer', nullable: true },
			countsAsOf: {
				type: 'string',
				nullable: true,
				enum: ['live', 'index', null],
			},
			boosts: {
				type: 'object',
				nullable: true,
				properties: {
					count: { type: 'integer', nullable: true },
					tier: { type: 'integer', nullable: true },
				},
			},
			locale: { type: 'string', nullable: true },
			verificationLevel: {
				type: 'string',
				nullable: true,
				enum: ['none', 'low', 'medium', 'high', 'very_high', 'unknown', null],
			},
			ageRestricted: { type: 'boolean', nullable: true },
			nsfwLevel: { type: 'integer', nullable: true },
			vanityCode: { type: 'string', nullable: true },
			tag: { type: 'string', nullable: true },
			tagBadge: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'integer', nullable: true },
					hash: { type: 'string', nullable: true },
					url: { type: 'string', nullable: true },
					colors: {
						type: 'object',
						properties: {
							primary: { type: 'string', nullable: true },
							secondary: { type: 'string', nullable: true },
						},
					},
				},
			},
			brandColor: { type: 'string', nullable: true },
			traits: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						label: { type: 'string' },
						emojiName: { type: 'string', nullable: true },
						emojiId: { type: 'string', nullable: true },
						emojiAnimated: { type: 'boolean', nullable: true },
					},
				},
			},
			games: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						applicationId: { type: 'string' },
						activityLevel: { type: 'integer', nullable: true },
						activityScore: { type: 'number', nullable: true },
					},
				},
			},
			features: { type: 'array', items: { type: 'string' } },
			profileFeatures: {
				type: 'array',
				description:
					"Feature flags from the invite card's profile block, when present.",
				items: { type: 'string' },
			},
			profileVisibility: { type: 'integer', nullable: true },
			flags: { type: 'integer', nullable: true },
			nsfwProperties: {
				type: 'object',
				nullable: true,
				additionalProperties: true,
			},
			keywords: { type: 'array', items: { type: 'string' } },
			categories: { type: 'array', items: { $ref: 'discord.Categorie' } },
			primaryCategory: { $ref: 'discord.Categorie', nullable: true },
			createdAt: { type: 'string', nullable: true },
			reasonsToJoin: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						text: { type: 'string' },
						emojiName: { type: 'string', nullable: true },
						emojiId: { type: 'string', nullable: true },
					},
				},
			},
			socialLinks: { type: 'array', items: { type: 'string' } },
			about: { type: 'string', nullable: true },
			categoryIds: { type: 'array', items: { type: 'integer' } },
		},
	}),
	'discord.Trial': () => ({
		type: 'object',
		properties: {
			days: { type: 'integer', nullable: true },
			maxUsers: { type: 'integer', nullable: true },
			activeUsers: { type: 'integer', nullable: true },
		},
	}),
};
