// Generated from https://www.socialfetch.dev/openapi.json. Edit the generator, not this file.
// Built on first use, one entry at a time. `unknown`: TypeScript widens literals this
// large and then rejects them, so manifest.ts gives them their type and a test checks each.
export const vimeoOperations: Record<string, () => unknown> = {
	'vimeo.browseVideos': () => ({
		vendorId: 'vimeo.videos.browse',
		method: 'GET',
		path: '/v1/vimeo/videos/browse',
		fields: [
			['tag', 'query', 'tag'],
			['user', 'query', 'user'],
			['sort', 'query', 'sort'],
			['page', 'query', 'page'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				tag: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'Browse videos carrying this tag.',
				},
				user: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						"Browse a user's videos (handle, numeric id or `user<id>`).",
				},
				sort: {
					type: 'string',
					enum: ['date', 'alphabetical', 'duration', 'plays', 'likes'],
					description: 'Order of the list. Default: date.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description: 'Page number, 1-based. Default: 1.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				videos: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							title: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							thumbnail: { type: 'string', nullable: true },
							uploadedAt: { type: 'string', nullable: true },
						},
					},
				},
				page: {
					type: 'object',
					properties: {
						page: { type: 'integer' },
						hasMore: {
							type: 'boolean',
							description:
								'Whether another page is available. A page can be short when a row is unavailable.',
						},
						nextCursor: { type: 'string', nullable: true },
					},
				},
			},
		},
	}),
	'vimeo.getChannel': () => ({
		vendorId: 'vimeo.channel.get',
		method: 'GET',
		path: '/v1/vimeo/channels/{channel}',
		fields: [['channel', 'path', 'channel']],
		input: {
			type: 'object',
			properties: {
				channel: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Vimeo channel slug or numeric id, e.g. `staffpicks` or `927`.',
				},
			},
			required: ['channel'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				channel: { $ref: 'vimeo.Channel', nullable: true },
			},
		},
	}),
	'vimeo.getGroup': () => ({
		vendorId: 'vimeo.group.get',
		method: 'GET',
		path: '/v1/vimeo/groups/{group}',
		fields: [['group', 'path', 'group']],
		input: {
			type: 'object',
			properties: {
				group: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Vimeo group slug or numeric id, e.g. `creativeapps` or `18850`.',
				},
			},
			required: ['group'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				group: { $ref: 'vimeo.Group', nullable: true },
			},
		},
	}),
	'vimeo.getOnDemand': () => ({
		vendorId: 'vimeo.ondemand.get',
		method: 'GET',
		path: '/v1/vimeo/ondemand/{slug}',
		fields: [['slug', 'path', 'slug']],
		input: {
			type: 'object',
			properties: {
				slug: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description: 'Vimeo On Demand slug or numeric id, e.g. `pariah`.',
				},
			},
			required: ['slug'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				onDemand: {
					type: 'object',
					nullable: true,
					properties: {
						id: { type: 'integer', nullable: true },
						name: { type: 'string', nullable: true },
						description: { type: 'string', nullable: true },
						type: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						domainUrl: { type: 'string', nullable: true },
						contentRating: { type: 'array', items: { type: 'string' } },
						theme: { type: 'string', nullable: true },
						colors: {
							type: 'object',
							properties: {
								primary: { type: 'string', nullable: true },
								secondary: { type: 'string', nullable: true },
							},
						},
						publish: {
							type: 'object',
							properties: {
								active: { type: 'boolean', nullable: true },
								at: { type: 'string', nullable: true },
							},
						},
						preorder: {
							type: 'object',
							properties: {
								active: { type: 'boolean', nullable: true },
								at: { type: 'string', nullable: true },
								cancelAt: { type: 'string', nullable: true },
								publishAt: { type: 'string', nullable: true },
							},
						},
						rating: { type: 'string', nullable: true },
						poster: { $ref: 'vimeo.Poster' },
						thumbnail: { $ref: 'vimeo.Poster' },
						background: { $ref: 'vimeo.Poster', nullable: true },
						genres: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									id: { type: 'string' },
									name: { type: 'string', nullable: true },
									canonical: { type: 'string', nullable: true },
									url: { type: 'string', nullable: true },
								},
							},
						},
						rent: { $ref: 'vimeo.Rent' },
						buy: { $ref: 'vimeo.Rent' },
						subscription: { $ref: 'vimeo.Rent' },
						episodes: {
							type: 'object',
							properties: {
								rent: { $ref: 'vimeo.Rent' },
								buy: { $ref: 'vimeo.Rent' },
							},
						},
						owner: {
							$ref: 'vimeo.Owner',
							nullable: true,
							description:
								'A Vimeo user. List rows carry only the fields that list provides; the rest are null.',
						},
						film: { $ref: 'vimeo.Film', nullable: true },
						trailer: { $ref: 'vimeo.Film', nullable: true },
						counts: {
							type: 'object',
							nullable: true,
							properties: {
								videos: { type: 'integer', nullable: true },
								genres: { type: 'integer', nullable: true },
								likes: { type: 'integer', nullable: true },
								comments: { type: 'integer', nullable: true },
								seasons: { type: 'integer', nullable: true },
							},
						},
					},
				},
			},
		},
	}),
	'vimeo.getShowcase': () => ({
		vendorId: 'vimeo.showcase.get',
		method: 'GET',
		path: '/v1/vimeo/showcases/{showcaseId}',
		fields: [['showcaseId', 'path', 'showcaseId']],
		input: {
			type: 'object',
			properties: {
				showcaseId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,18}$' },
						{ type: 'integer' },
					],
					description: 'Vimeo showcase (album) id, e.g. `11959649`.',
				},
			},
			required: ['showcaseId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				showcase: { $ref: 'vimeo.Showcase', nullable: true },
			},
		},
	}),
	'vimeo.getUser': () => ({
		vendorId: 'vimeo.user.get',
		method: 'GET',
		path: '/v1/vimeo/users/{user}',
		fields: [['user', 'path', 'user']],
		input: {
			type: 'object',
			properties: {
				user: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Vimeo user: a vanity handle (`staff`), a numeric id (`152184`), or `user<id>` (`user185091330`).',
				},
			},
			required: ['user'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				user: { $ref: 'vimeo.Owner', nullable: true },
			},
		},
	}),
	'vimeo.getVideo': () => ({
		vendorId: 'vimeo.video.get',
		method: 'GET',
		path: '/v1/vimeo/videos/{videoId}',
		fields: [['videoId', 'path', 'videoId']],
		input: {
			type: 'object',
			properties: {
				videoId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,18}$' },
						{ type: 'integer' },
					],
					description: 'Vimeo video id, e.g. `76979871`.',
				},
			},
			required: ['videoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				video: { $ref: 'vimeo.Video', nullable: true },
			},
		},
	}),
	'vimeo.getVideoCaptions': () => ({
		vendorId: 'vimeo.video.captions.get',
		method: 'GET',
		path: '/v1/vimeo/videos/{videoId}/captions',
		fields: [
			['videoId', 'path', 'videoId'],
			['language', 'query', 'language'],
		],
		input: {
			type: 'object',
			properties: {
				videoId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,18}$' },
						{ type: 'integer' },
					],
					description: 'Vimeo video id, e.g. `76979871`.',
				},
				language: {
					type: 'string',
					minLength: 1,
					maxLength: 40,
					description:
						'Only return tracks in this language, e.g. `en` or `en-x-autogen`. Matching is case-insensitive, and `en` also matches `en-x-autogen`.',
				},
			},
			required: ['videoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				videoId: { type: 'integer' },
				captions: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer', nullable: true },
							language: { type: 'string', nullable: true },
							displayLanguage: { type: 'string', nullable: true },
							kind: { type: 'string', nullable: true },
							label: { type: 'string', nullable: true },
							source: { type: 'string', nullable: true },
							default: {
								type: 'boolean',
								description:
									'Whether it is the default track. Always false when `player` is null, because the default is then unknown.',
							},
							cuesAvailable: { type: 'boolean' },
							cues: {
								type: 'array',
								nullable: true,
								items: {
									type: 'object',
									properties: {
										startSeconds: { type: 'number' },
										endSeconds: { type: 'number' },
										text: { type: 'string' },
									},
								},
							},
						},
					},
				},
				captionsComplete: { type: 'boolean' },
				player: {
					type: 'object',
					nullable: true,
					description:
						'Public player metadata. Null when the player withholds it for this video; the captions are still returned.',
					properties: {
						videoId: { type: 'integer', nullable: true },
						title: { type: 'string', nullable: true },
						width: { type: 'integer', nullable: true },
						height: { type: 'integer', nullable: true },
						durationSeconds: { type: 'integer', nullable: true },
						fps: { type: 'number', nullable: true },
						audioChannels: { type: 'string', nullable: true },
						privacy: { type: 'string', nullable: true },
						contentRatingId: { type: 'integer', nullable: true },
						isSpatial: { type: 'boolean', nullable: true },
						owner: {
							type: 'object',
							nullable: true,
							properties: {
								id: { type: 'integer', nullable: true },
								name: { type: 'string', nullable: true },
								accountType: { type: 'string', nullable: true },
								url: { type: 'string', nullable: true },
							},
						},
						storyboard: {
							type: 'object',
							nullable: true,
							properties: {
								spriteUrl: { type: 'string', nullable: true },
								frameWidth: { type: 'integer', nullable: true },
								frameHeight: { type: 'integer', nullable: true },
								columns: { type: 'integer', nullable: true },
								frames: { type: 'integer', nullable: true },
							},
						},
						qualities: {
							type: 'array',
							items: {
								type: 'object',
								properties: {
									label: { type: 'string', nullable: true },
									fps: { type: 'number', nullable: true },
								},
							},
						},
						onDemand: {
							type: 'object',
							nullable: true,
							properties: {
								buttonText: { type: 'string', nullable: true },
								feature: { type: 'string', nullable: true },
								purchaseOptions: {
									type: 'array',
									items: { type: 'object', additionalProperties: true },
								},
							},
						},
					},
				},
			},
		},
	}),
	'vimeo.getVideoEmbed': () => ({
		vendorId: 'vimeo.video.embed.get',
		method: 'GET',
		path: '/v1/vimeo/videos/{videoId}/embed',
		fields: [
			['videoId', 'path', 'videoId'],
			['maxWidth', 'query', 'maxWidth'],
			['maxHeight', 'query', 'maxHeight'],
			['width', 'query', 'width'],
			['hash', 'query', 'hash'],
			['responsive', 'query', 'responsive'],
			['autoplay', 'query', 'autoplay'],
			['dnt', 'query', 'dnt'],
			['byline', 'query', 'byline'],
			['portrait', 'query', 'portrait'],
			['title', 'query', 'title'],
			['color', 'query', 'color'],
		],
		input: {
			type: 'object',
			properties: {
				videoId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,18}$' },
						{ type: 'integer' },
					],
					description: 'Vimeo video id, e.g. `76979871`.',
				},
				maxWidth: {
					type: 'integer',
					minimum: 1,
					maximum: 4096,
					description: 'Maximum width of the embed, in pixels.',
				},
				maxHeight: {
					type: 'integer',
					minimum: 1,
					maximum: 4096,
					description: 'Maximum height of the embed, in pixels.',
				},
				width: {
					type: 'integer',
					minimum: 1,
					maximum: 4096,
					description: 'Fixed width of the embed, in pixels.',
				},
				hash: {
					type: 'string',
					pattern: '^[A-Za-z0-9]{4,64}$',
					description:
						'Unlisted-video hash, when the video was shared with one.',
				},
				responsive: {
					type: 'boolean',
					description: 'Ask for responsive iframe markup.',
				},
				autoplay: { type: 'boolean', description: 'Ask for autoplay.' },
				dnt: {
					type: 'boolean',
					description: 'Do-not-track, as the embed parameter spells it.',
				},
				byline: {
					type: 'boolean',
					description: 'Show the uploader byline in the player.',
				},
				portrait: {
					type: 'boolean',
					description: 'Show the uploader portrait in the player.',
				},
				title: {
					type: 'boolean',
					description: 'Show the title in the player.',
				},
				color: {
					type: 'string',
					pattern: '^[0-9a-fA-F]{6}$',
					description: 'Player colour as six hex digits, e.g. `00adef`.',
				},
			},
			required: ['videoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found', 'restricted'],
					description:
						'`found` when an embed is available; `restricted` when the owner has embedding switched off; `not_found` when the video is gone.',
				},
				videoId: { type: 'integer' },
				embed: {
					type: 'object',
					nullable: true,
					properties: {
						html: { type: 'string', nullable: true },
						width: { type: 'integer', nullable: true },
						height: { type: 'integer', nullable: true },
						thumbnail: { type: 'string', nullable: true },
						thumbnailWithPlayButton: { type: 'string', nullable: true },
						domainStatusCode: { type: 'integer', nullable: true },
					},
				},
				owner: {
					type: 'object',
					nullable: true,
					properties: {
						name: { type: 'string', nullable: true },
						url: { type: 'string', nullable: true },
						accountType: { type: 'string', nullable: true },
					},
				},
				title: { type: 'string', nullable: true },
				description: { type: 'string', nullable: true },
				uploadedAt: { type: 'string', nullable: true },
			},
		},
	}),
	'vimeo.listCategories': () => ({
		vendorId: 'vimeo.categories.list',
		method: 'GET',
		path: '/v1/vimeo/categories',
		fields: [],
		input: { type: 'object', properties: {}, required: [] },
		output: {
			type: 'object',
			properties: {
				categories: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'string' },
							name: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							topLevel: { type: 'boolean', nullable: true },
							deprecated: { type: 'boolean', nullable: true },
							thumbnail: { type: 'string', nullable: true },
							lastVideoFeaturedAt: { type: 'string', nullable: true },
							parent: {
								type: 'object',
								nullable: true,
								properties: {
									id: { type: 'string' },
									name: { type: 'string', nullable: true },
								},
							},
							counts: {
								type: 'object',
								nullable: true,
								description:
									'How many videos, channels, groups and users the category has.',
								properties: {
									videos: { type: 'integer', nullable: true },
									channels: { type: 'integer', nullable: true },
									groups: { type: 'integer', nullable: true },
									users: { type: 'integer', nullable: true },
								},
							},
							subcategories: {
								type: 'array',
								items: {
									type: 'object',
									properties: {
										id: { type: 'string' },
										name: { type: 'string', nullable: true },
										url: { type: 'string', nullable: true },
									},
								},
							},
						},
					},
				},
			},
		},
	}),
	'vimeo.listChannelSubscribers': () => ({
		vendorId: 'vimeo.channel.subscribers.list',
		method: 'GET',
		path: '/v1/vimeo/channels/{channel}/subscribers',
		fields: [
			['channel', 'path', 'channel'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				channel: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Vimeo channel slug or numeric id, e.g. `staffpicks` or `927`.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description:
						'Page number, 1-20000. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: ['channel'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				channel: { type: 'string' },
				users: {
					type: 'array',
					items: {
						$ref: 'vimeo.Owner',
						description:
							'A Vimeo user. List rows carry only the fields that list provides; the rest are null.',
					},
				},
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
			},
		},
	}),
	'vimeo.listChannelVideos': () => ({
		vendorId: 'vimeo.channel.videos.list',
		method: 'GET',
		path: '/v1/vimeo/channels/{channel}/videos',
		fields: [
			['channel', 'path', 'channel'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				channel: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Vimeo channel slug or numeric id, e.g. `staffpicks` or `927`.',
				},
				sort: {
					type: 'string',
					enum: [
						'added',
						'date',
						'plays',
						'likes',
						'comments',
						'duration',
						'alphabetical',
						'manual',
					],
					description:
						'Order of the videos. One of: added, date, plays, likes, comments, duration, alphabetical, manual.',
				},
				direction: {
					type: 'string',
					enum: ['desc', 'asc'],
					description:
						'Direction of the sort: `desc` or `asc`. Default: `asc` for `sort=alphabetical`, otherwise `desc`; also applied when `sort` is omitted.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description:
						'Page number, 1-20000. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: ['channel'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				channel: { type: 'string' },
				videos: {
					type: 'array',
					items: {
						$ref: 'vimeo.Video',
						description:
							'A Vimeo video. Fields a list does not include are null on that list.',
					},
				},
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
			},
		},
	}),
	'vimeo.listGroupMembers': () => ({
		vendorId: 'vimeo.group.members.list',
		method: 'GET',
		path: '/v1/vimeo/groups/{group}/members',
		fields: [
			['group', 'path', 'group'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				group: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Vimeo group slug or numeric id, e.g. `creativeapps` or `18850`.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description:
						'Page number, 1-20000. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: ['group'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				group: { type: 'string' },
				users: {
					type: 'array',
					items: {
						$ref: 'vimeo.Owner',
						description:
							'A Vimeo user. List rows carry only the fields that list provides; the rest are null.',
					},
				},
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
			},
		},
	}),
	'vimeo.listGroupVideos': () => ({
		vendorId: 'vimeo.group.videos.list',
		method: 'GET',
		path: '/v1/vimeo/groups/{group}/videos',
		fields: [
			['group', 'path', 'group'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				group: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Vimeo group slug or numeric id, e.g. `creativeapps` or `18850`.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description:
						'Page number, 1-20000. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: ['group'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				group: { type: 'string' },
				videos: {
					type: 'array',
					items: {
						$ref: 'vimeo.Video',
						description:
							'A Vimeo video. Fields a list does not include are null on that list.',
					},
				},
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
			},
		},
	}),
	'vimeo.listShowcaseVideos': () => ({
		vendorId: 'vimeo.showcase.videos.list',
		method: 'GET',
		path: '/v1/vimeo/showcases/{showcaseId}/videos',
		fields: [
			['showcaseId', 'path', 'showcaseId'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				showcaseId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,18}$' },
						{ type: 'integer' },
					],
					description: 'Vimeo showcase (album) id, e.g. `11959649`.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description:
						'Page number, 1-20000. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: ['showcaseId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				showcase: { type: 'string' },
				videos: {
					type: 'array',
					items: {
						$ref: 'vimeo.Video',
						description:
							'A Vimeo video. Fields a list does not include are null on that list.',
					},
				},
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
				playsAvailable: {
					type: 'boolean',
					description:
						'Whether every video row carries its play count. False means some counts are unavailable; the videos are still complete.',
				},
			},
		},
	}),
	'vimeo.listTagVideos': () => ({
		vendorId: 'vimeo.tag.videos.list',
		method: 'GET',
		path: '/v1/vimeo/tags/{tag}/videos',
		fields: [
			['tag', 'path', 'tag'],
			['sort', 'query', 'sort'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				tag: {
					type: 'string',
					minLength: 1,
					maxLength: 100,
					description: 'Vimeo tag, in any script, e.g. `cats` or `猫`.',
				},
				sort: {
					type: 'string',
					enum: ['plays'],
					description: 'Order of the videos. One of: plays.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description:
						'Page number, 1-20000. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: ['tag'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				tag: { type: 'string' },
				videos: {
					type: 'array',
					items: {
						$ref: 'vimeo.Video',
						description:
							'A Vimeo video. Fields a list does not include are null on that list.',
					},
				},
				total: { type: 'integer', nullable: true },
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
			},
		},
	}),
	'vimeo.listUserAppearances': () => ({
		vendorId: 'vimeo.user.appearances.list',
		method: 'GET',
		path: '/v1/vimeo/users/{user}/appearances',
		fields: [
			['user', 'path', 'user'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				user: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Vimeo user: a vanity handle (`staff`), a numeric id (`152184`), or `user<id>` (`user185091330`).',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description:
						'Page number, 1-20000. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: ['user'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				user: { type: 'string' },
				videos: {
					type: 'array',
					items: {
						$ref: 'vimeo.Video',
						description:
							'A Vimeo video. Fields a list does not include are null on that list.',
					},
				},
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
			},
		},
	}),
	'vimeo.listUserChannels': () => ({
		vendorId: 'vimeo.user.channels.list',
		method: 'GET',
		path: '/v1/vimeo/users/{user}/channels',
		fields: [
			['user', 'path', 'user'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				user: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Vimeo user: a vanity handle (`staff`), a numeric id (`152184`), or `user<id>` (`user185091330`).',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description:
						'Page number, 1-20000. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: ['user'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				user: { type: 'string' },
				channels: { type: 'array', items: { $ref: 'vimeo.Channel' } },
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
			},
		},
	}),
	'vimeo.listUserFollowers': () => ({
		vendorId: 'vimeo.user.followers.list',
		method: 'GET',
		path: '/v1/vimeo/users/{user}/followers',
		fields: [
			['user', 'path', 'user'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				user: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Vimeo user: a vanity handle (`staff`), a numeric id (`152184`), or `user<id>` (`user185091330`).',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 400,
					description:
						'Page number, 1-400. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: ['user'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				user: { type: 'string' },
				users: {
					type: 'array',
					items: {
						$ref: 'vimeo.Owner',
						description:
							'A Vimeo user. List rows carry only the fields that list provides; the rest are null.',
					},
				},
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
				capped: {
					type: 'boolean',
					description:
						'True when the page is at or beyond the 10,000-row list cap. `total` is then the cap or null, not the follower count from the user record.',
				},
			},
		},
	}),
	'vimeo.listUserFollowing': () => ({
		vendorId: 'vimeo.user.following.list',
		method: 'GET',
		path: '/v1/vimeo/users/{user}/following',
		fields: [
			['user', 'path', 'user'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				user: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Vimeo user: a vanity handle (`staff`), a numeric id (`152184`), or `user<id>` (`user185091330`).',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description:
						'Page number, 1-20000. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: ['user'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				user: { type: 'string' },
				users: {
					type: 'array',
					items: {
						$ref: 'vimeo.Owner',
						description:
							'A Vimeo user. List rows carry only the fields that list provides; the rest are null.',
					},
				},
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
			},
		},
	}),
	'vimeo.listUserGroups': () => ({
		vendorId: 'vimeo.user.groups.list',
		method: 'GET',
		path: '/v1/vimeo/users/{user}/groups',
		fields: [
			['user', 'path', 'user'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				user: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Vimeo user: a vanity handle (`staff`), a numeric id (`152184`), or `user<id>` (`user185091330`).',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description:
						'Page number, 1-20000. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: ['user'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				user: { type: 'string' },
				groups: { type: 'array', items: { $ref: 'vimeo.Group' } },
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
			},
		},
	}),
	'vimeo.listUserLikes': () => ({
		vendorId: 'vimeo.user.likes.list',
		method: 'GET',
		path: '/v1/vimeo/users/{user}/likes',
		fields: [
			['user', 'path', 'user'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				user: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Vimeo user: a vanity handle (`staff`), a numeric id (`152184`), or `user<id>` (`user185091330`).',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description:
						'Page number, 1-20000. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: ['user'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				user: { type: 'string' },
				videos: {
					type: 'array',
					items: {
						$ref: 'vimeo.Video',
						description:
							'A Vimeo video. Fields a list does not include are null on that list.',
					},
				},
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
			},
		},
	}),
	'vimeo.listUserShowcases': () => ({
		vendorId: 'vimeo.user.showcases.list',
		method: 'GET',
		path: '/v1/vimeo/users/{user}/showcases',
		fields: [
			['user', 'path', 'user'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				user: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Vimeo user: a vanity handle (`staff`), a numeric id (`152184`), or `user<id>` (`user185091330`).',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description:
						'Page number, 1-20000. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: ['user'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				user: { type: 'string' },
				showcases: { type: 'array', items: { $ref: 'vimeo.Showcase' } },
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
			},
		},
	}),
	'vimeo.listUserVideos': () => ({
		vendorId: 'vimeo.user.videos.list',
		method: 'GET',
		path: '/v1/vimeo/users/{user}/videos',
		fields: [
			['user', 'path', 'user'],
			['sort', 'query', 'sort'],
			['direction', 'query', 'direction'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				user: {
					type: 'string',
					pattern: '^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$',
					description:
						'Vimeo user: a vanity handle (`staff`), a numeric id (`152184`), or `user<id>` (`user185091330`).',
				},
				sort: {
					type: 'string',
					enum: [
						'date',
						'alphabetical',
						'plays',
						'likes',
						'duration',
						'modified_time',
					],
					description:
						'Order of the videos. One of: date, alphabetical, plays, likes, duration, modified_time.',
				},
				direction: {
					type: 'string',
					enum: ['desc', 'asc'],
					description:
						'Direction of the sort: `desc` or `asc`. Default: `asc` for `sort=alphabetical`, otherwise `desc`; also applied when `sort` is omitted.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description:
						'Page number, 1-20000. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: ['user'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				user: { type: 'string' },
				videos: {
					type: 'array',
					items: {
						$ref: 'vimeo.Video',
						description:
							'A Vimeo video. Fields a list does not include are null on that list.',
					},
				},
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
			},
		},
	}),
	'vimeo.listVideoComments': () => ({
		vendorId: 'vimeo.video.comments.list',
		method: 'GET',
		path: '/v1/vimeo/videos/{videoId}/comments',
		fields: [
			['videoId', 'path', 'videoId'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
			['labels', 'query', 'labels'],
		],
		input: {
			type: 'object',
			properties: {
				videoId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,18}$' },
						{ type: 'integer' },
					],
					description: 'Vimeo video id, e.g. `76979871`.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description:
						'Page number, 1-20000. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
				labels: {
					type: 'boolean',
					description:
						'Free AI labels on each row of the list, on by default. Each row gets `labels`: `question`, `complaint`, `purchaseIntent` and `sponsored` (true or false) and `sentiment` (`positive`, `neutral` or `negative`). Labels are model estimates and are never charged. Labels already made come back at once; the answer waits up to 0.7 seconds for new ones, and a row not labelled by then has `labels: null` and is labelled for your next call. Pass `true` to wait up to 2.5 seconds, or `false` to leave them out.',
				},
			},
			required: ['videoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				videoId: { type: 'integer' },
				comments: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer' },
							text: { type: 'string', nullable: true },
							createdAt: { type: 'string', nullable: true },
							editedAt: { type: 'string', nullable: true },
							url: { type: 'string', nullable: true },
							author: { $ref: 'vimeo.Owner2', nullable: true },
							replyCount: { type: 'integer', nullable: true },
							labels: {
								type: 'object',
								nullable: true,
								description:
									"Free AI labels for this row, estimated by a model. `null` when the row couldn't be labelled in time (it's usually labelled by your next call); absent when labels are off.",
								properties: {
									question: { type: 'boolean' },
									complaint: {
										type: 'boolean',
										description:
											'The author complains about a product, service, company, price or the content.',
									},
									purchaseIntent: {
										type: 'boolean',
										description:
											'The author wants or plans to buy, is choosing what to buy, or asks where or how to buy.',
									},
									sponsored: {
										type: 'boolean',
										description:
											'The text promotes or sells something: an ad, a paid partnership, an affiliate or shop link, a discount code or promotional spam.',
									},
									sentiment: {
										type: 'string',
										enum: ['positive', 'neutral', 'negative'],
									},
								},
							},
						},
					},
				},
				total: { type: 'integer', nullable: true },
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
			},
		},
	}),
	'vimeo.listVideoCredits': () => ({
		vendorId: 'vimeo.video.credits.list',
		method: 'GET',
		path: '/v1/vimeo/videos/{videoId}/credits',
		fields: [['videoId', 'path', 'videoId']],
		input: {
			type: 'object',
			properties: {
				videoId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,18}$' },
						{ type: 'integer' },
					],
					description: 'Vimeo video id, e.g. `76979871`.',
				},
			},
			required: ['videoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				videoId: { type: 'integer' },
				credits: {
					type: 'array',
					items: {
						type: 'object',
						properties: {
							id: { type: 'integer', nullable: true },
							name: { type: 'string', nullable: true },
							role: { type: 'string', nullable: true },
							user: { $ref: 'vimeo.Owner2', nullable: true },
						},
					},
				},
				total: { type: 'integer', nullable: true },
				creditsComplete: { type: 'boolean' },
			},
		},
	}),
	'vimeo.listVideoLikes': () => ({
		vendorId: 'vimeo.video.likes.list',
		method: 'GET',
		path: '/v1/vimeo/videos/{videoId}/likes',
		fields: [
			['videoId', 'path', 'videoId'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				videoId: {
					anyOf: [
						{ type: 'string', pattern: '^[1-9]\\d{0,18}$' },
						{ type: 'integer' },
					],
					description: 'Vimeo video id, e.g. `76979871`.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description:
						'Page number, 1-20000. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: ['videoId'],
		},
		output: {
			type: 'object',
			properties: {
				lookupStatus: {
					type: 'string',
					enum: ['found', 'not_found'],
					description:
						'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
				},
				videoId: { type: 'integer' },
				users: {
					type: 'array',
					items: {
						$ref: 'vimeo.Owner',
						description:
							'A Vimeo user. List rows carry only the fields that list provides; the rest are null.',
					},
				},
				total: { type: 'integer', nullable: true },
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
			},
		},
	}),
	'vimeo.searchChannels': () => ({
		vendorId: 'vimeo.channels.search',
		method: 'GET',
		path: '/v1/vimeo/channels/search',
		fields: [
			['query', 'query', 'query'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Search term, e.g. `cats`.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description:
						'Page number, 1-20000. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				channels: { type: 'array', items: { $ref: 'vimeo.Channel' } },
				total: { type: 'integer', nullable: true },
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
			},
		},
	}),
	'vimeo.searchGroups': () => ({
		vendorId: 'vimeo.groups.search',
		method: 'GET',
		path: '/v1/vimeo/groups/search',
		fields: [
			['query', 'query', 'query'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Search term, e.g. `cats`.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 20000,
					description:
						'Page number, 1-20000. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				groups: { type: 'array', items: { $ref: 'vimeo.Group' } },
				total: { type: 'integer', nullable: true },
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
			},
		},
	}),
	'vimeo.searchUsers': () => ({
		vendorId: 'vimeo.users.search',
		method: 'GET',
		path: '/v1/vimeo/users/search',
		fields: [
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
			['cursor', 'query', 'cursor'],
		],
		input: {
			type: 'object',
			properties: {
				query: {
					type: 'string',
					minLength: 1,
					maxLength: 200,
					description: 'Search term, e.g. `cats`.',
				},
				sort: {
					type: 'string',
					enum: ['followers'],
					description: 'Order of the users. One of: followers.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 400,
					description:
						'Page number, 1-400. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: ['query'],
		},
		output: {
			type: 'object',
			properties: {
				users: {
					type: 'array',
					items: {
						$ref: 'vimeo.Owner',
						description:
							'A Vimeo user. List rows carry only the fields that list provides; the rest are null.',
					},
				},
				total: { type: 'integer', nullable: true },
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
			},
		},
	}),
	'vimeo.searchVideos': () => ({
		vendorId: 'vimeo.videos.search',
		method: 'GET',
		path: '/v1/vimeo/videos/search',
		fields: [
			['query', 'query', 'query'],
			['sort', 'query', 'sort'],
			['license', 'query', 'license'],
			['trending', 'query', 'trending'],
			['page', 'query', 'page'],
			['limit', 'query', 'limit'],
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
						'Search term, e.g. `cats`. Required unless `trending=true`; ignored with `trending=true`.',
				},
				sort: {
					type: 'string',
					enum: [
						'relevant',
						'date',
						'alphabetical',
						'plays',
						'likes',
						'comments',
						'duration',
					],
					description:
						'Order of the results. Ignored with `trending=true`. One of: relevant, date, alphabetical, plays, likes, comments, duration.',
				},
				license: {
					type: 'string',
					enum: ['CC', 'CC-BY'],
					description: 'Creative Commons filter: `CC` (any) or `CC-BY`.',
				},
				trending: {
					type: 'boolean',
					description:
						'Return the trending videos instead of a query match. `query` and `sort` are ignored. Cannot be combined with `license`.',
				},
				page: {
					type: 'integer',
					minimum: 1,
					maximum: 400,
					description:
						'Page number, 1-400. Default: 1. Use `page.nextCursor` to continue; a page past the last is an empty page.',
				},
				limit: {
					type: 'integer',
					minimum: 1,
					maximum: 100,
					description: 'Rows per page, 1-100. Default: 25.',
				},
				cursor: {
					type: 'string',
					minLength: 1,
					maxLength: 512,
					description:
						'Opaque cursor, 1 to 512 characters. Pass `page.nextCursor` from the previous response to get the next page; omit it to start at the first page. It is tied to the other filters.',
				},
			},
			required: [],
		},
		output: {
			type: 'object',
			properties: {
				videos: {
					type: 'array',
					items: {
						$ref: 'vimeo.Video',
						description:
							'A Vimeo video. Fields a list does not include are null on that list.',
					},
				},
				total: { type: 'integer', nullable: true },
				page: {
					$ref: 'vimeo.Page',
					description:
						'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
				},
			},
		},
	}),
};
export const vimeoDefinitions: Record<string, () => unknown> = {
	'vimeo.Avatar': () => ({
		type: 'object',
		properties: {
			small: { type: 'string', nullable: true },
			medium: { type: 'string', nullable: true },
			large: { type: 'string', nullable: true },
			huge: { type: 'string', nullable: true },
			base: { type: 'string', nullable: true },
			portrait360: { type: 'string', nullable: true },
		},
	}),
	'vimeo.Channel': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			logo: { type: 'string', nullable: true },
			badge: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			creator: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'integer', nullable: true },
					name: { type: 'string', nullable: true },
					url: { type: 'string', nullable: true },
				},
			},
			counts: {
				type: 'object',
				properties: {
					videos: { type: 'integer', nullable: true },
					subscribers: { type: 'integer', nullable: true },
				},
			},
			tags: { type: 'array', items: { type: 'string' } },
			categories: { type: 'array', items: { type: 'string' } },
		},
	}),
	'vimeo.Data': () => ({
		type: 'object',
		properties: {
			lookupStatus: {
				type: 'string',
				enum: ['found', 'not_found'],
				description:
					'Whether the entity was found. A removed, private, password-protected or never-existing item is `not_found`; Vimeo does not distinguish them.',
			},
			user: { type: 'string' },
			videos: {
				type: 'array',
				items: {
					$ref: 'vimeo.Video',
					description:
						'A Vimeo video. Fields a list does not include are null on that list.',
				},
			},
			page: {
				$ref: 'vimeo.Page',
				description:
					'Pagination state for the current page. A short page is not the end: hasMore says whether another page exists.',
			},
		},
	}),
	'vimeo.Film': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer', nullable: true },
			name: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			durationSeconds: { type: 'integer', nullable: true },
			width: { type: 'integer', nullable: true },
			height: { type: 'integer', nullable: true },
			language: { type: 'string', nullable: true },
		},
	}),
	'vimeo.Group': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			logo: { type: 'string', nullable: true },
			thumbnail: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			creator: {
				type: 'object',
				nullable: true,
				properties: {
					id: { type: 'integer', nullable: true },
					name: { type: 'string', nullable: true },
					url: { type: 'string', nullable: true },
				},
			},
			counts: {
				type: 'object',
				properties: {
					members: { type: 'integer', nullable: true },
					videos: { type: 'integer', nullable: true },
				},
			},
			tags: { type: 'array', items: { type: 'string' } },
			categories: { type: 'array', items: { type: 'string' } },
		},
	}),
	'vimeo.Owner': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			name: { type: 'string', nullable: true },
			handle: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			bio: { type: 'string', nullable: true },
			shortBio: {
				type: 'string',
				nullable: true,
				description:
					'Short biography; null when the list row does not include it.',
			},
			location: {
				type: 'string',
				nullable: true,
				description:
					'Location the user set; null when the list row does not include it.',
			},
			website: {
				type: 'string',
				nullable: true,
				description:
					'Website the user lists; null when the list row does not include it.',
			},
			links: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						name: { type: 'string', nullable: true },
						url: { type: 'string' },
						type: { type: 'string', nullable: true },
					},
				},
			},
			verified: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the user is verified; null when the list row does not include it.',
			},
			hasPublicVideos: {
				type: 'boolean',
				nullable: true,
				description:
					'Whether the profile says the user has public videos; null on list rows that do not include it.',
			},
			createdAt: { type: 'string', nullable: true },
			account: {
				type: 'object',
				properties: {
					plus: {
						type: 'boolean',
						nullable: true,
						description:
							'Whether the account is Plus; null on list rows that do not include account flags.',
					},
					pro: {
						type: 'boolean',
						nullable: true,
						description:
							'Whether the account is Pro; null on list rows that do not include account flags.',
					},
					type: { type: 'string', nullable: true },
				},
			},
			counts: {
				type: 'object',
				properties: {
					videos: { type: 'integer', nullable: true },
					videosOnProfile: {
						type: 'integer',
						nullable: true,
						description:
							'Videos the profile lists; it can differ from `videos`, and is null on list rows that do not include it.',
					},
					appearances: { type: 'integer', nullable: true },
					likes: { type: 'integer', nullable: true },
					contacts: { type: 'integer', nullable: true },
					showcases: { type: 'integer', nullable: true },
					channels: { type: 'integer', nullable: true },
					groups: { type: 'integer', nullable: true },
					followers: { type: 'integer', nullable: true },
					following: { type: 'integer', nullable: true },
					portfolios: { type: 'integer', nullable: true },
				},
			},
			avatar: { $ref: 'vimeo.Avatar' },
			profile: {
				type: 'object',
				description:
					'Optional public profile fields. `available` is null when they are not included and false when they are unavailable. List rows that do not carry profile data leave these fields null.',
				properties: {
					available: {
						type: 'boolean',
						nullable: true,
						description:
							'Whether the optional profile fields were available; null when they are not included, as on list rows.',
					},
					isPrivate: { type: 'boolean', nullable: true },
					updatedAt: { type: 'string', nullable: true },
					socialLinks: { type: 'array', items: { type: 'string' } },
					portraitLarge: { type: 'string', nullable: true },
				},
			},
		},
	}),
	'vimeo.Owner2': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer', nullable: true },
			name: { type: 'string', nullable: true },
			handle: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			avatar: {
				$ref: 'vimeo.Avatar',
				nullable: true,
				description:
					'Avatars when the row carries them; null when the list row does not.',
			},
		},
	}),
	'vimeo.Page': () => ({
		type: 'object',
		properties: {
			page: { type: 'integer' },
			perPage: { type: 'integer', nullable: true },
			total: {
				type: 'integer',
				nullable: true,
				description:
					"How many rows match; null when no total is available. Vimeo's totals drift between pages.",
			},
			hasMore: {
				type: 'boolean',
				description:
					'Whether another page is available. A page can be shorter than `perPage` when a row is unavailable.',
			},
			nextCursor: {
				type: 'string',
				nullable: true,
				description:
					'Opaque cursor for the next request; null on the last page or an empty page.',
			},
			truncated: {
				type: 'boolean',
				description:
					'True when Vimeo stops this list before its end, so more rows exist beyond the last page.',
			},
		},
	}),
	'vimeo.Poster': () => ({
		type: 'object',
		properties: {
			url: { type: 'string', nullable: true },
			sizes: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						width: { type: 'integer' },
						height: { type: 'integer' },
						url: { type: 'string' },
					},
				},
			},
		},
	}),
	'vimeo.Rent': () => ({
		type: 'object',
		properties: {
			active: { type: 'boolean', nullable: true },
			prices: {
				type: 'array',
				items: {
					type: 'object',
					properties: {
						currency: { type: 'string' },
						amount: { type: 'number', nullable: true },
					},
				},
			},
			url: { type: 'string', nullable: true },
			period: { type: 'string', nullable: true },
		},
	}),
	'vimeo.Showcase': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			title: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			url: { type: 'string', nullable: true },
			createdAt: { type: 'string', nullable: true },
			updatedAt: { type: 'string', nullable: true },
			thumbnails: { $ref: 'vimeo.Thumbnail' },
			counts: {
				type: 'object',
				properties: { videos: { type: 'integer', nullable: true } },
			},
			owner: { $ref: 'vimeo.Owner2', nullable: true },
		},
	}),
	'vimeo.Thumbnail': () => ({
		type: 'object',
		properties: {
			small: { type: 'string', nullable: true },
			medium: { type: 'string', nullable: true },
			large: { type: 'string', nullable: true },
			base: { type: 'string', nullable: true },
		},
	}),
	'vimeo.Video': () => ({
		type: 'object',
		properties: {
			id: { type: 'integer' },
			url: { type: 'string', nullable: true },
			title: { type: 'string', nullable: true },
			description: { type: 'string', nullable: true },
			descriptionHtml: {
				type: 'string',
				nullable: true,
				description:
					'Description as Vimeo formats it, line breaks included; null when it is empty.',
			},
			uploadedAt: {
				type: 'string',
				nullable: true,
				description:
					"When the video was uploaded, converted to UTC from Vimeo's US Eastern time.",
			},
			modifiedAt: { type: 'string', nullable: true },
			releasedAt: { type: 'string', nullable: true },
			durationSeconds: { type: 'integer', nullable: true },
			width: { type: 'integer', nullable: true },
			height: { type: 'integer', nullable: true },
			orientation: {
				type: 'string',
				nullable: true,
				enum: ['landscape', 'portrait', 'square', null],
			},
			tags: { type: 'array', items: { type: 'string' } },
			categories: { type: 'array', items: { type: 'string' } },
			language: { type: 'string', nullable: true },
			license: { type: 'string', nullable: true },
			contentRating: {
				type: 'array',
				nullable: true,
				items: { type: 'string' },
			},
			privacy: {
				type: 'object',
				nullable: true,
				properties: {
					view: { type: 'string', nullable: true },
					embed: { type: 'string', nullable: true },
					comments: { type: 'string', nullable: true },
				},
			},
			embedPermission: {
				type: 'string',
				nullable: true,
				enum: ['anywhere', 'approved', 'nowhere', null],
			},
			thumbnails: { $ref: 'vimeo.Thumbnail' },
			owner: { $ref: 'vimeo.Owner2', nullable: true },
			stats: {
				type: 'object',
				properties: {
					plays: { type: 'integer', nullable: true },
					likes: { type: 'integer', nullable: true },
					comments: { type: 'integer', nullable: true },
				},
			},
		},
	}),
};
